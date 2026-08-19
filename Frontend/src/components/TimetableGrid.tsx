// src/components/TimetableGrid.tsx
import React, { useState, useEffect } from 'react';
import { Clock, User, MapPin, CalendarDays, Sparkles } from 'lucide-react';
import { getTimetable, TimetableEntry } from '../services/api';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TimetableGrid: React.FC = () => {
    const [selectedDay, setSelectedDay] = useState(() => {
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        return DAYS.includes(today) ? today : 'Monday';
    });
    const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getTimetable(selectedDay).then(data => {
            setTimetable(data);
            setLoading(false);
        });
    }, [selectedDay]);

    const isCurrentPeriod = (timeSlot: string) => {
        const now = new Date();
        const today = now.toLocaleDateString('en-US', { weekday: 'long' });
        if (today !== selectedDay) return false;

        const match = timeSlot.match(/(\d{1,2}):(\d{2})\s*(AM|PM)\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i);
        if (!match) return false;

        const to24 = (h: number, m: number, p: string) => {
            let hr = h;
            if (p.toUpperCase() === 'PM' && h !== 12) hr += 12;
            if (p.toUpperCase() === 'AM' && h === 12) hr = 0;
            return hr * 60 + m;
        };

        const startMin = to24(parseInt(match[1]), parseInt(match[2]), match[3]);
        const endMin = to24(parseInt(match[4]), parseInt(match[5]), match[6]);
        const nowMin = now.getHours() * 60 + now.getMinutes();

        return nowMin >= startMin && nowMin < endMin;
    };

    return (
        <div className="max-w-4xl mx-auto animate-fade-up">
            {/* Header */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2.5">
                        <CalendarDays className="text-teal-400" size={28} />
                        Class Timetable
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                        GM University · Faculty of Engineering & Technology (FET) · ISE 6th Sem
                    </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400">
                    <Clock size={13} className="text-teal-400" />
                    <span>Real-time period tracker active</span>
                </div>
            </div>

            {/* Day Selector Tabs */}
            <div className="flex gap-1.5 mb-6 overflow-x-auto pb-2 custom-scrollbar">
                {DAYS.map(day => {
                    const isToday = new Date().toLocaleDateString('en-US', { weekday: 'long' }) === day;
                    const isSelected = selectedDay === day;
                    return (
                        <button
                            key={day}
                            onClick={() => setSelectedDay(day)}
                            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                                isSelected
                                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-bold shadow-lg shadow-teal-500/25 scale-[1.02]'
                                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800'
                            }`}
                        >
                            {day}
                            {isToday && (
                                <span className={`ml-1.5 px-1.5 py-0.2 rounded-full text-[9px] font-extrabold ${isSelected ? 'bg-slate-950 text-teal-300' : 'bg-teal-500/20 text-teal-300'}`}>
                                    TODAY
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Timetable Table / Skeleton */}
            {loading ? (
                <div className="bg-slate-900/60 rounded-2xl border border-slate-800/80 p-6 backdrop-blur-xl space-y-3">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="h-12 rounded-xl bg-slate-800/50 animate-pulse flex items-center px-4 justify-between">
                            <div className="w-24 h-4 bg-slate-700/60 rounded"></div>
                            <div className="w-48 h-4 bg-slate-700/60 rounded"></div>
                            <div className="w-32 h-4 bg-slate-700/60 rounded"></div>
                        </div>
                    ))}
                </div>
            ) : timetable.length === 0 ? (
                <div className="text-center py-16 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl">
                    <Clock size={48} className="mx-auto mb-3 text-slate-600" />
                    <p className="text-lg font-bold text-slate-300 font-display">No classes scheduled for {selectedDay}</p>
                    <p className="text-xs text-slate-500 mt-1">Enjoy your campus activities or project study time! 🎉</p>
                </div>
            ) : (
                <div className="bg-slate-900/70 rounded-2xl shadow-xl shadow-slate-950/60 border border-slate-800/80 backdrop-blur-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                                    <th className="px-4 py-3.5 w-12">#</th>
                                    <th className="px-4 py-3.5"><div className="flex items-center gap-1.5"><Clock size={13} /> Time Slot</div></th>
                                    <th className="px-4 py-3.5">Subject</th>
                                    <th className="px-4 py-3.5"><div className="flex items-center gap-1.5"><User size={13} /> Faculty</div></th>
                                    <th className="px-4 py-3.5"><div className="flex items-center gap-1.5"><MapPin size={13} /> Room</div></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60 text-xs sm:text-sm">
                                {timetable.map((entry, idx) => {
                                    const current = isCurrentPeriod(entry.time_slot);
                                    const isLab = entry.subject.toLowerCase().includes('lab') ||
                                                  entry.subject.toLowerCase().includes('bootcamp') ||
                                                  entry.subject.toLowerCase().includes('project') ||
                                                  entry.subject.toLowerCase().includes('seminar');
                                    return (
                                        <tr
                                            key={entry.id || idx}
                                            className={`transition-all ${
                                                current
                                                    ? 'bg-teal-950/40 border-l-4 border-l-teal-400 shadow-inner'
                                                    : 'hover:bg-slate-800/40'
                                            }`}
                                        >
                                            <td className="px-4 py-3.5 text-slate-500 font-mono font-bold text-xs">{entry.period_num}</td>
                                            <td className="px-4 py-3.5 font-semibold text-slate-200 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span>{entry.time_slot}</span>
                                                    {current && (
                                                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-400/20 text-emerald-300 border border-emerald-400/40 animate-pulse">
                                                            NOW
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-2">
                                                    <span className={`font-bold ${current ? 'text-teal-300' : 'text-slate-100'}`}>
                                                        {entry.subject}
                                                    </span>
                                                    {isLab && (
                                                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                                                            LAB
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-slate-300">{entry.faculty}</td>
                                            <td className="px-4 py-3.5 text-slate-400 font-medium">{entry.room}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Legend Footer */}
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-400 px-2">
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-teal-400"></div>
                    <span>Active Period</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">LAB</span>
                    <span>Lab / Project / Practical Session</span>
                </div>
            </div>
        </div>
    );
};

export default TimetableGrid;
