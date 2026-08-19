// src/components/ComplaintTable.tsx
import React, { useState, useEffect } from 'react';
import { RefreshCw, AlertCircle, Shield, Sparkles, Filter, CheckCircle2, Clock } from 'lucide-react';
import { getComplaints, Complaint } from '../services/api';

const ComplaintTable: React.FC = () => {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
    const [filterCategory, setFilterCategory] = useState<string>('All');

    const fetchComplaints = async () => {
        const data = await getComplaints();
        setComplaints(data);
        setLastRefresh(new Date());
        setLoading(false);
    };

    useEffect(() => {
        fetchComplaints();
        // Auto-refresh every 10 seconds
        const interval = setInterval(fetchComplaints, 10000);
        return () => clearInterval(interval);
    }, []);

    const urgencyBadge = (urgency: string) => {
        switch (urgency) {
            case 'High':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                        High
                    </span>
                );
            case 'Medium':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                        Medium
                    </span>
                );
            case 'Low':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Low
                    </span>
                );
            default:
                return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-slate-800 text-slate-400">{urgency}</span>;
        }
    };

    const statusBadge = (status: string) => {
        switch (status) {
            case 'Open':
                return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">Open</span>;
            case 'In Progress':
                return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">In Progress</span>;
            case 'Resolved':
                return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Resolved</span>;
            default:
                return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-400">{status}</span>;
        }
    };

    const formatDate = (ts: string) => {
        try {
            const d = new Date(ts);
            return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) + ' ' +
                   d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        } catch { return ts; }
    };

    const filtered = filterCategory === 'All'
        ? complaints
        : complaints.filter(c => c.ai_category === filterCategory);

    return (
        <div className="max-w-5xl mx-auto animate-fade-up">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2.5">
                        <Shield className="text-indigo-400" size={28} />
                        Admin Complaint Tracker
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                        GM University centralized facility resolution dashboard · Auto-refreshing every 10s
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        Updated {lastRefresh.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                    <button
                        onClick={fetchComplaints}
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl text-xs font-semibold text-slate-200 transition-all shadow-sm"
                    >
                        <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* Stats Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[
                    { label: 'Total Tickets', count: complaints.length, color: 'bg-slate-900/80 border-slate-800 text-white' },
                    { label: 'High Urgency', count: complaints.filter(c => c.ai_urgency === 'High').length, color: 'bg-rose-950/40 border-rose-500/30 text-rose-300' },
                    { label: 'Open Issues', count: complaints.filter(c => c.status === 'Open').length, color: 'bg-sky-950/40 border-sky-500/30 text-sky-300' },
                    { label: 'Resolved', count: complaints.filter(c => c.status === 'Resolved').length, color: 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300' },
                ].map((stat, i) => (
                    <div key={i} className={`rounded-2xl p-4 border backdrop-blur-xl ${stat.color} shadow-lg shadow-slate-950/40`}>
                        <div className="text-2xl sm:text-3xl font-extrabold font-display">{stat.count}</div>
                        <div className="text-xs font-semibold mt-1 opacity-80">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Table / Loading State */}
            {loading ? (
                <div className="bg-slate-900/60 rounded-2xl border border-slate-800/80 p-8 text-center backdrop-blur-xl">
                    <RefreshCw size={24} className="mx-auto mb-2 text-teal-400 animate-spin" />
                    <p className="text-sm font-semibold text-slate-300">Fetching latest campus tickets...</p>
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800/80 backdrop-blur-xl">
                    <AlertCircle size={48} className="mx-auto mb-3 text-slate-600" />
                    <p className="text-base font-bold text-slate-300 font-display">No complaints found</p>
                    <p className="text-xs text-slate-500 mt-1">All campus systems operating normally.</p>
                </div>
            ) : (
                <div className="bg-slate-900/70 rounded-2xl shadow-xl shadow-slate-950/60 border border-slate-800/80 backdrop-blur-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                                    <th className="px-4 py-3.5">Ticket ID</th>
                                    <th className="px-4 py-3.5">Facility</th>
                                    <th className="px-4 py-3.5">Issue Description</th>
                                    <th className="px-4 py-3.5">Category</th>
                                    <th className="px-4 py-3.5">Priority</th>
                                    <th className="px-4 py-3.5">Status</th>
                                    <th className="px-4 py-3.5">Logged At</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60 text-xs sm:text-sm">
                                {filtered.map(c => (
                                    <tr key={c.ticket_id} className="hover:bg-slate-800/40 transition-colors">
                                        <td className="px-4 py-3.5 font-mono font-bold text-teal-400 whitespace-nowrap">{c.ticket_id}</td>
                                        <td className="px-4 py-3.5 font-medium text-slate-300 whitespace-nowrap">{c.facility_type}</td>
                                        <td className="px-4 py-3.5 text-slate-300 max-w-xs truncate font-normal" title={c.description}>
                                            {c.description}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                                                {c.ai_category}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">{urgencyBadge(c.ai_urgency)}</td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">{statusBadge(c.status)}</td>
                                        <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap font-mono">{formatDate(c.created_at)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ComplaintTable;
