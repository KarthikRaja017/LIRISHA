"""
Lightweight thread-safe and cross-worker-synchronized in-memory TTL cache.
Reduces repeated PostgreSQL / Supabase round-trips while keeping admin edits
immediately visible across all Gunicorn worker processes via shared epoch files.
"""
import os
import tempfile
import threading
import time
from typing import Any, Optional

_lock = threading.RLock()
_store: dict[str, tuple[float, float, Any]] = {}
_EPOCH_DIR = os.path.join(tempfile.gettempdir(), "lirisha_cache_epochs")


def _prefix_for_key(key: str) -> str:
    return key.split(":", 1)[0] if ":" in key else key


def _epoch_file(prefix: str) -> str:
    safe = "".join(ch if ch.isalnum() or ch in ("-", "_") else "_" for ch in prefix.rstrip(":"))
    return os.path.join(_EPOCH_DIR, f"{safe}.epoch")


def _read_epoch(prefix: str) -> float:
    path = _epoch_file(prefix)
    try:
        with open(path, "r", encoding="utf-8") as fh:
            return float(fh.read().strip() or "0")
    except OSError:
        return 0.0
    except ValueError:
        return 0.0


def _bump_epoch(prefix: str) -> float:
    now_ns = float(time.time_ns())
    try:
        os.makedirs(_EPOCH_DIR, exist_ok=True)
        path = _epoch_file(prefix)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(f"{now_ns:.0f}")
    except OSError:
        pass
    return now_ns


def cache_get(key: str) -> Optional[Any]:
    """Returns cached value if present, not expired, and not invalidated across workers."""
    now = time.monotonic()
    prefix = _prefix_for_key(key)
    current_epoch = _read_epoch(prefix)

    with _lock:
        entry = _store.get(key)
        if not entry:
            return None
        expires_at, cached_epoch, value = entry
        if expires_at <= now or cached_epoch < current_epoch:
            _store.pop(key, None)
            return None
        return value


def cache_set(key: str, value: Any, ttl_seconds: float = 120.0) -> None:
    """Stores a value in cache with a TTL in seconds and current cross-worker epoch."""
    prefix = _prefix_for_key(key)
    current_epoch = _read_epoch(prefix)
    expires_at = time.monotonic() + ttl_seconds
    with _lock:
        _store[key] = (expires_at, current_epoch, value)


def cache_invalidate_prefix(prefix: str) -> None:
    """Removes matching cached keys locally and bumps shared epoch for all workers."""
    _bump_epoch(_prefix_for_key(prefix))
    with _lock:
        keys = [k for k in _store if k.startswith(prefix)]
        for k in keys:
            _store.pop(k, None)


def cache_clear() -> None:
    """Clears all cached entries."""
    with _lock:
        _store.clear()
