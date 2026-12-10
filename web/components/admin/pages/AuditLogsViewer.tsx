"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AuditLogItem } from "@/types/content";
import { getAuditLogs } from "@/lib/api/content";
import { BrandLoader } from "@/components/ui/BrandLoader";

interface DiffEntry {
  path: string;
  before: any;
  after: any;
}

function flattenDiff(bdata: any, adata: any, prefix = ""): DiffEntry[] {
  if (bdata === adata) return [];
  const diffs: DiffEntry[] = [];

  if (
    bdata === null ||
    adata === null ||
    typeof bdata !== "object" ||
    typeof adata !== "object" ||
    Array.isArray(bdata) !== Array.isArray(adata)
  ) {
    if (JSON.stringify(bdata) !== JSON.stringify(adata)) {
      diffs.push({ path: prefix || "(root)", before: bdata, after: adata });
    }
    return diffs;
  }

  if (Array.isArray(bdata) && Array.isArray(adata)) {
    const maxLen = Math.max(bdata.length, adata.length);
    for (let i = 0; i < maxLen; i++) {
      diffs.push(...flattenDiff(bdata[i], adata[i], `${prefix}[${i}]`));
    }
    return diffs;
  }

  const keys = Array.from(new Set([...Object.keys(bdata), ...Object.keys(adata)]));
  for (const key of keys) {
    if (key === "updatedAt" || key === "updated_at") continue;
    const nextPath = prefix ? `${prefix}.${key}` : key;
    diffs.push(...flattenDiff(bdata[key], adata[key], nextPath));
  }
  return diffs;
}

function summarizeUserAgent(ua: string): string {
  if (!ua) return "Unknown client";
  let browser = "Browser";
  if (ua.includes("Edg/")) browser = "Edge";
  else if (ua.includes("Chrome/")) browser = "Chrome";
  else if (ua.includes("Firefox/")) browser = "Firefox";
  else if (ua.includes("Safari/")) browser = "Safari";
  else if (ua.includes("curl") || ua.includes("python")) browser = "API Client";

  let os = "";
  if (ua.includes("Windows")) os = "Windows";
  else if (ua.includes("Mac OS")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";

  return os ? `${browser} on ${os}` : browser;
}

function formatVal(val: any): string {
  if (val === undefined) return "â€” (not set)";
  if (val === null) return "null";
  if (typeof val === "string") return val;
  return JSON.stringify(val);
}

const ACTION_BADGES: Record<string, string> = {
  CREATE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  UPDATE: "bg-[#FAF5FB] text-[#331638] border-[#E5D4E8]",
  BULK_UPDATE: "bg-[#FAF5FB] text-[#331638] border-[#E5D4E8]",
  DELETE: "bg-rose-50 text-rose-700 border-rose-200",
  UPLOAD: "bg-purple-50 text-purple-700 border-purple-200",
};

interface AuditLogsViewerProps {
  showToast: (message: string, type?: "success" | "error") => void;
}

export const AuditLogsViewer: React.FC<AuditLogsViewerProps> = ({ showToast }) => {
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [entityTypeFilter, setEntityTypeFilter] = useState("");
  const [actionFilter, setActionFilter] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null);
  const [modalTab, setModalTab] = useState<"diff" | "bdata" | "adata">("diff");

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAuditLogs({
        entity_type: entityTypeFilter || undefined,
        action: actionFilter || undefined,
        search: searchQuery || undefined,
        page,
        page_size: 25,
      });
      setLogs(res.items || []);
      setTotal(res.total || 0);
      setTotalPages(res.totalPages || 1);
    } catch (err: any) {
      showToast(err.message || "Failed to load audit logs", "error");
    } finally {
      setLoading(false);
    }
  }, [entityTypeFilter, actionFilter, searchQuery, page, showToast]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(searchInput.trim());
  };

  const copyJson = (label: string, data: any) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      showToast(`${label} copied to clipboard!`);
    }
  };

  const diffEntries = selectedLog ? flattenDiff(selectedLog.bdata, selectedLog.adata) : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#1B0B1E] to-[#331638] text-white flex items-center justify-center text-xl shadow-md shrink-0 aspect-square">
            <i className="fa-solid fa-clock-rotate-left"></i>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg sm:text-xl font-black text-gray-900 sm:whitespace-nowrap">
                Audit &amp; Activity Logs
              </h2>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#FAF5FB] text-[#331638] font-bold whitespace-nowrap shrink-0">
                {total} Recorded Changes
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 truncate sm:whitespace-normal">
              Complete PostgreSQL change trail with Before Data (bdata), After Data (adata), acting user, and system IP address.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchLogs}
          disabled={loading}
          className="px-4 py-2.5 rounded-xl bg-[#331638] hover:bg-[#4A2052] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all disabled:opacity-50 self-start md:self-auto"
        >
          <i className={`fa-solid fa-arrows-rotate ${loading ? "fa-spin" : ""}`}></i>
          <span>Refresh Logs</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between text-xs">
        <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-slate-400"></i>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by target ID, user email, name, IP address, or summary..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 focus:bg-white border border-slate-300 rounded-xl font-medium text-slate-900 outline-none focus:border-[#331638]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors shrink-0"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          <select
            value={entityTypeFilter}
            onChange={(e) => {
              setPage(1);
              setEntityTypeFilter(e.target.value);
            }}
            className="px-3 py-2 bg-white border border-slate-300 rounded-xl font-bold text-slate-700 outline-none cursor-pointer"
          >
            <option value="">All Content Types</option>
            <option value="page">Pages</option>
            <option value="service">Services</option>
            <option value="gallery_tab">Portfolio / Gallery</option>
            <option value="resource">Resources &amp; Blog</option>
            <option value="testimonial">Testimonials</option>
            <option value="setting">Site Settings &amp; Branding</option>
            <option value="user">Admin Users</option>
            <option value="dropbox">Dropbox Media</option>
          </select>

          <select
            value={actionFilter}
            onChange={(e) => {
              setPage(1);
              setActionFilter(e.target.value);
            }}
            className="px-3 py-2 bg-white border border-slate-300 rounded-xl font-bold text-slate-700 outline-none cursor-pointer"
          >
            <option value="">All Actions</option>
            <option value="CREATE">CREATE</option>
            <option value="UPDATE">UPDATE</option>
            <option value="BULK_UPDATE">BULK_UPDATE</option>
            <option value="DELETE">DELETE</option>
            <option value="UPLOAD">UPLOAD</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center">
            <BrandLoader size="md" message="Loading Audit Trail..." subMessage="Querying audit_logs table" />
          </div>
        ) : logs.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">
            <i className="fa-solid fa-clipboard-list text-3xl text-slate-300 mb-3 block"></i>
            <p className="font-bold text-slate-700">No audit log records match your filter</p>
            <p className="text-xs text-slate-400 mt-1">Any edit made across Admin Mode will automatically appear here with bdata, adata, user, and IP.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                  <th className="py-3.5 px-4">Date &amp; Time</th>
                  <th className="py-3.5 px-4">Action</th>
                  <th className="py-3.5 px-4">Content Changed</th>
                  <th className="py-3.5 px-4">Changed By</th>
                  <th className="py-3.5 px-4">System IP &amp; Client</th>
                  <th className="py-3.5 px-4 text-right">bdata / adata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((item) => {
                  const badgeCls = ACTION_BADGES[item.action] || "bg-slate-100 text-slate-700 border-slate-200";
                  const dateObj = item.createdAt ? new Date(item.createdAt) : null;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 whitespace-nowrap text-slate-700">
                        <div className="font-bold text-slate-900">
                          {dateObj ? dateObj.toLocaleDateString() : item.createdAt}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          {dateObj ? dateObj.toLocaleTimeString() : ""}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold border ${badgeCls}`}>
                          {item.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10.5px] font-bold">
                            {item.entityType}
                          </span>
                          <span className="font-bold text-slate-900 truncate max-w-[180px]" title={item.entityId}>
                            {item.entityId}
                          </span>
                        </div>
                        {item.summary && (
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1" title={item.summary}>
                            {item.summary}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-bold text-slate-900">
                          {item.changedByName || "Unknown"}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {item.changedByEmail || "anonymous"}
                          {item.changedByRole ? ` (${item.changedByRole})` : ""}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-mono font-bold text-[#331638] flex items-center gap-1.5">
                          <i className="fa-solid fa-network-wired text-[10px]"></i>
                          <span>{item.ipAddress || "unknown"}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[200px]" title={item.userAgent}>
                          {summarizeUserAgent(item.userAgent)}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedLog(item);
                            setModalTab("diff");
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#FAF5FB] hover:bg-[#331638] text-[#331638] hover:text-white border border-[#E5D4E8] hover:border-[#331638] font-bold text-xs transition-all inline-flex items-center gap-1.5"
                        >
                          <i className="fa-solid fa-code-compare"></i>
                          <span>Inspect Data</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 bg-slate-50/50">
            <span>
              Page <strong>{page}</strong> of <strong>{totalPages}</strong> ({total} total logs)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-bold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-bold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* bdata / adata Inspector Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold border ${ACTION_BADGES[selectedLog.action] || "bg-slate-100 text-slate-700"}`}>
                    {selectedLog.action}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-600">
                    {selectedLog.entityType} / {selectedLog.entityId}
                  </span>
                  <span className="text-[11px] text-slate-400">#{selectedLog.id}</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 mt-1">
                  {selectedLog.summary || "Change Snapshot Details"}
                </h3>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 mt-2">
                  <span>
                    <strong className="text-slate-800">User:</strong> {selectedLog.changedByName} ({selectedLog.changedByEmail || "anonymous"})
                  </span>
                  <span>
                    <strong className="text-slate-800">System IP:</strong>{" "}
                    <code className="font-mono text-[#331638] font-bold">{selectedLog.ipAddress}</code>
                    {selectedLog.forwardedFor ? ` (X-Forwarded-For: ${selectedLog.forwardedFor})` : ""}
                  </span>
                  <span>
                    <strong className="text-slate-800">Endpoint:</strong>{" "}
                    <code className="font-mono text-slate-700">{selectedLog.requestMethod} {selectedLog.requestPath}</code>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center shrink-0"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* Tabs */}
            <div className="px-6 pt-3 border-b border-slate-200 flex items-center gap-2 text-xs font-bold bg-white">
              {[
                { id: "diff", label: `Field Changes (${diffEntries.length})` },
                { id: "bdata", label: "bdata (Before Snapshot)" },
                { id: "adata", label: "adata (After Snapshot)" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setModalTab(t.id as any)}
                  className={`px-4 py-2.5 border-b-2 transition-colors ${
                    modalTab === t.id
                      ? "border-[#331638] text-[#331638]"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 bg-white">
              {modalTab === "diff" && (
                <>
                  {diffEntries.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 text-xs bg-slate-50 rounded-2xl border border-slate-200">
                      No field-level delta detected between <code>bdata</code> and <code>adata</code> (payload matched previous state or metadata timestamp only updated).
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {diffEntries.slice(0, 120).map((d, idx) => (
                        <div key={idx} className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2 text-xs">
                          <div className="font-mono font-bold text-slate-800 break-all">{d.path}</div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-900 break-words">
                              <span className="text-[10px] font-black uppercase tracking-wider text-rose-600 block mb-1">
                                bdata (Before)
                              </span>
                              <span className="font-mono text-[11px]">{formatVal(d.before)}</span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 break-words">
                              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 block mb-1">
                                adata (After)
                              </span>
                              <span className="font-mono text-[11px]">{formatVal(d.after)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                      {diffEntries.length > 120 && (
                        <p className="text-xs text-slate-500 text-center">
                          Showing first 120 changed fields. Open full <code>bdata</code> / <code>adata</code> tabs to inspect all data.
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}

              {modalTab === "bdata" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Raw Before Snapshot (bdata)</span>
                    <button
                      type="button"
                      onClick={() => copyJson("bdata", selectedLog.bdata)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      <i className="fa-regular fa-copy mr-1"></i> Copy JSON
                    </button>
                  </div>
                  <pre className="p-4 rounded-2xl bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto max-h-[50vh] leading-relaxed">
                    {JSON.stringify(selectedLog.bdata, null, 2) || "null"}
                  </pre>
                </div>
              )}

              {modalTab === "adata" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Raw After Snapshot (adata)</span>
                    <button
                      type="button"
                      onClick={() => copyJson("adata", selectedLog.adata)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      <i className="fa-regular fa-copy mr-1"></i> Copy JSON
                    </button>
                  </div>
                  <pre className="p-4 rounded-2xl bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto max-h-[50vh] leading-relaxed">
                    {JSON.stringify(selectedLog.adata, null, 2) || "null"}
                  </pre>
                </div>
              )}

              <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-100">
                <strong className="text-slate-700">Client User-Agent:</strong> {selectedLog.userAgent || "N/A"}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
