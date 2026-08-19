// src/components/ComplaintForm.tsx
import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Send, Loader, Sparkles, ShieldAlert } from 'lucide-react';
import { createComplaint, ComplaintCreateResponse } from '../services/api';

const FACILITY_TYPES = ['Hostel', 'Library', 'Classroom', 'Sports', 'IT', 'Transport', 'Other'];

const ComplaintForm: React.FC = () => {
    const [facilityType, setFacilityType] = useState('');
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState<ComplaintCreateResponse | null>(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!facilityType || !description.trim()) {
            setError('Please select a facility type and provide a description.');
            return;
        }
        setSubmitting(true);
        setError('');
        setResult(null);

        try {
            const res = await createComplaint(facilityType, description.trim());
            setResult(res);
            setFacilityType('');
            setDescription('');
        } catch (err: any) {
            setError(err.message || 'Failed to submit complaint. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const urgencyBadge = (u: string) => {
        switch (u) {
            case 'High':
                return 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-glow-amber animate-pulse-glow';
            case 'Medium':
                return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
            case 'Low':
                return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
            default:
                return 'bg-slate-700 text-slate-300 border-slate-600';
        }
    };

    return (
        <div className="max-w-2xl mx-auto animate-fade-up">
            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                        <ShieldAlert size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">Report Campus Issue</h2>
                        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                            Submit a facility or maintenance issue. AI automatically triages urgency and assigns a tracking ticket.
                        </p>
                    </div>
                </div>
            </div>

            {/* Success Result Notification */}
            {result && (
                <div className="mb-6 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-5 backdrop-blur-xl shadow-lg shadow-emerald-950/50 animate-fade-in">
                    <div className="flex items-start gap-3.5">
                        <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 mt-0.5">
                            <CheckCircle size={22} />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <h3 className="font-bold text-emerald-300 text-base font-display">
                                    Ticket {result.ticket_id} Generated
                                </h3>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                                    Recorded in DB
                                </span>
                            </div>
                            <p className="text-slate-300 text-xs sm:text-sm mt-1">{result.message}</p>
                            <div className="flex flex-wrap gap-2 mt-3.5">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                                    📁 Category: {result.ai_category}
                                </span>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${urgencyBadge(result.ai_urgency)}`}>
                                    🔥 {result.ai_urgency} Urgency
                                </span>
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                                    📋 Status: Open
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-slate-900/70 rounded-2xl shadow-xl shadow-slate-950/60 border border-slate-800/90 p-6 backdrop-blur-xl space-y-5">
                {/* Facility Selector */}
                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                        1. Select Facility Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {FACILITY_TYPES.map(type => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => setFacilityType(type)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                                    facilityType === type
                                        ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-bold border-teal-400 shadow-md shadow-teal-500/20 scale-[1.02]'
                                        : 'bg-slate-950/60 text-slate-300 border-slate-800 hover:border-teal-500/40 hover:text-white'
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                        2. Describe the Issue
                    </label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="e.g. The water heater in Boys Hostel Block B 2nd floor is not heating water since morning..."
                        rows={4}
                        className="w-full px-4 py-3 text-xs sm:text-sm bg-slate-950/80 text-white placeholder-slate-500 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                    />
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1.5">
                        <span>Include room numbers, floor, or specific equipment</span>
                        <span>AI Triage Active</span>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="p-3.5 bg-rose-950/40 text-rose-300 text-xs rounded-xl border border-rose-500/40">
                        {error}
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                    {submitting ? (
                        <>
                            <Loader className="animate-spin" size={16} />
                            <span>AI Triaging & Dispatching Ticket...</span>
                        </>
                    ) : (
                        <>
                            <Send size={16} />
                            <span>Submit Complaint</span>
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default ComplaintForm;
