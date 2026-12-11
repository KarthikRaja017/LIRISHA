"""
Lightweight thread-safe in-memory TTL cache for public read endpoints.
Reduces repeated PostgreSQL / Supabase round-trips while keeping admin edits
immediately visible via prefix invalidation on writes.
"""
import threading
import time
from typing import Any, Optional

_lock = threading.RLock()
_store: dict[str, tuple[float, Any]] = {}


def cache_get(key: str) -> Optional[Any]:
    """Returns cached value if present and not expired, else None."""
    now = time.monotonic()
    with _lock:
        entry = _store.get(key)
        if not entry:
            return None
        expires_at, value = entry
        if expires_at <= now:
            _store.pop(key, None)
            return None
        return value


def cache_set(key: str, value: Any, ttl_seconds: float = 120.0) -> None:
    """Stores a value in cache with a TTL in seconds."""
    expires_at = time.monotonic() + ttl_seconds
    with _lock:
        _store[key] = (expires_at, value)


def cache_invalidate_prefix(prefix: str) -> None:
    """Removes all cached keys starting with the given prefix."""
    with _lock:
        keys = [k for k in _store if k.startswith(prefix)]
        for k in keys:
            _store.pop(k, None)


def cache_clear() -> None:
    """Clears all cached entries."""
    with _lock:
        _store.clear()
