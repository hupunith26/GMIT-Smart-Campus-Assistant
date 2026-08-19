// src/components/PreviewPages.tsx
// Phase 8 — UI-only preview shells. NONE of these have real backend logic.
import React from 'react';
import PreviewBadge from './PreviewBadge';
import { BookOpen, Bell, Calendar, Search, TrendingUp, Home, Bus, User, Clock, AlertTriangle, Star, CheckCircle, ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';

// ============================================================
// 1. Student Dashboard Preview
// ============================================================
export const StudentDashboardPreview: React.FC = () => (
    <div className="max-w-4xl mx-auto animate-fade-up">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">📊 Student Dashboard</h2>
            <PreviewBadge />
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Personalized student portal showing academic performance, live attendance tracking, and internal exam deadlines at GM University.
        </p>

        <div className="bg-slate-900/70 rounded-3xl border border-slate-800/90 shadow-2xl backdrop-blur-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-teal-900/80 via-slate-900 to-slate-900 p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <p className="text-teal-300 text-xs font-semibold">Logged in Student Profile</p>
                    <h3 className="text-2xl font-bold text-white font-display mt-0.5">Ananya Sharma</h3>
                    <p className="text-slate-400 text-xs mt-0.5">GM University · FET (GMIT) · ISE 6th Sem · USN: GMU23IS045</p>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold text-center">
                    Active Semester
                </div>
            </div>

            <div className="p-2.5 bg-amber-950/40 border-b border-amber-500/20 text-center">
                <p className="text-xs font-bold text-amber-300">⚠️ Sample Data — Illustrative preview; not connected to live student auth</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-6">
                {[
                    { label: 'Classes Today', val: '3', color: 'text-sky-400 bg-sky-950/40 border-sky-500/30' },
                    { label: 'Attendance', val: '82%', color: 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30' },
                    { label: 'Current CGPA', val: '7.8', color: 'text-purple-400 bg-purple-950/40 border-purple-500/30' },
                    { label: 'Days to DBMS IA', val: '12', color: 'text-amber-400 bg-amber-950/40 border-amber-500/30' },
                ].map((stat, i) => (
                    <div key={i} className={`p-4 rounded-2xl border ${stat.color} text-center backdrop-blur-md`}>
                        <div className="text-2xl sm:text-3xl font-extrabold font-display">{stat.val}</div>
                        <div className="text-xs text-slate-300 mt-1 font-medium">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="px-6 pb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Upcoming Submissions & Deadlines</h4>
                <div className="space-y-2">
                    {[
                        { subject: 'DBMS Lab Assignment 5', due: 'Aug 22', priority: 'High', color: 'border-rose-500/30 bg-rose-950/30 text-rose-300' },
                        { subject: 'Machine Learning Mini Project Phase 2', due: 'Aug 28', priority: 'Medium', color: 'border-amber-500/30 bg-amber-950/30 text-amber-300' },
                        { subject: 'Software Engineering Internal Assessment 2', due: 'Sep 03', priority: 'Normal', color: 'border-sky-500/30 bg-sky-950/30 text-sky-300' },
                    ].map((item, i) => (
                        <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${item.color}`}>
                            <span className="text-xs sm:text-sm font-semibold text-slate-200">{item.subject}</span>
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-900/80 border border-slate-800">{item.due}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

// ============================================================
// 2. Smart Notice Board Preview
// ============================================================
export const NoticeboardPreview: React.FC = () => (
    <div className="max-w-4xl mx-auto animate-fade-up">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">📋 Smart Notice Board</h2>
            <PreviewBadge />
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
            AI-categorized campus announcements from GM University, filtered by faculty and priority tags.
        </p>

        <div className="p-2.5 bg-amber-950/40 border border-amber-500/20 rounded-2xl mb-4 text-center">
            <p className="text-xs font-bold text-amber-300">⚠️ Sample Data — Illustrative noticeboard stream</p>
        </div>

        <div className="space-y-3">
            {[
                { category: 'Admissions', title: 'GMUSET 2026 Merit Scholarship & Entrance Schedule', date: 'Aug 18, 2026', priority: 'High', desc: 'Phase 2 examination registrations open for B.Tech, BCA, MBA, and Pharmacy programs via gmu.ac.in.', border: 'border-l-teal-400' },
                { category: 'Examinations', title: 'Semester End Examination (SEE) Timetable Released', date: 'Aug 15, 2026', priority: 'High', desc: 'End semester examinations commence September 8. Download hall tickets from the GMU student portal.', border: 'border-l-rose-400' },
                { category: 'Placement', title: 'Infosys Campus Connect & SLK Recruitment Drives', date: 'Aug 14, 2026', priority: 'Medium', desc: 'Eligible: Final year students across FET & FCIT with 60%+ aggregate. Register via T&P portal.', border: 'border-l-sky-400' },
                { category: 'Research', title: 'IIIT Dharwad Research Park Deep-Tech Hackathon', date: 'Aug 11, 2026', priority: 'Low', desc: 'Joint innovation challenge on AI, IoT, and embedded systems under GMU-IIIT Dharwad MoU.', border: 'border-l-purple-400' },
            ].map((notice, i) => (
                <div key={i} className={`bg-slate-900/70 rounded-2xl border border-slate-800/80 p-5 border-l-4 ${notice.border} backdrop-blur-xl shadow-lg shadow-slate-950/40`}>
                    <div className="flex items-center justify-between mb-1.5">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-teal-300 border border-slate-700">{notice.category}</span>
                        <span className="text-xs text-slate-500 font-mono">{notice.date}</span>
                    </div>
                    <h3 className="font-bold text-white text-sm font-display">{notice.title}</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{notice.desc}</p>
                </div>
            ))}
        </div>
    </div>
);

// ============================================================
// 3. Event Management Preview
// ============================================================
export const EventManagementPreview: React.FC = () => (
    <div className="max-w-4xl mx-auto animate-fade-up">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">🎭 Event Management</h2>
            <PreviewBadge />
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Discover and register for GM University campus events, workshops, technical symposia, and sports meets.
        </p>

        <div className="p-2.5 bg-amber-950/40 border border-amber-500/20 rounded-2xl mb-4 text-center">
            <p className="text-xs font-bold text-amber-300">⚠️ Sample Data — Illustrative event cards</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
                { name: 'GMU Innovision 2026', type: 'Tech Fest', date: 'Sep 15-17', icon: <Star className="text-amber-400" size={20} />, desc: 'University-wide technical festival with hackathons, paper presentations, and robotics arena.', bg: 'from-amber-950/30 to-slate-900 border-amber-500/30' },
                { name: 'BOSCH Rexroth Automation Workshop', type: 'Workshop', date: 'Aug 28', icon: <TrendingUp className="text-sky-400" size={20} />, desc: 'Hands-on workshop at the BOSCH Centre of Competence on PLC programming & IoT sensors.', bg: 'from-sky-950/30 to-slate-900 border-sky-500/30' },
                { name: 'GMU Annual Sports Meet', type: 'Sports', date: 'Oct 05', icon: <Star className="text-emerald-400" size={20} />, desc: 'Inter-faculty sports tournament: cricket, basketball, volleyball, athletics, and throwball.', bg: 'from-emerald-950/30 to-slate-900 border-emerald-500/30' },
            ].map((evt, i) => (
                <div key={i} className={`rounded-2xl border p-5 bg-gradient-to-b ${evt.bg} backdrop-blur-xl shadow-lg shadow-slate-950/40 flex flex-col justify-between`}>
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            {evt.icon}
                            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">{evt.type}</span>
                        </div>
                        <h3 className="font-bold text-white text-base font-display">{evt.name}</h3>
                        <p className="text-xs text-slate-300 mt-1 mb-4 leading-relaxed">{evt.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1"><Calendar size={12} /> {evt.date}</span>
                        <button className="px-3 py-1 bg-slate-800 text-slate-500 rounded-full text-xs font-bold cursor-not-allowed border border-slate-700" disabled>Register</button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

// ============================================================
// 4. Library Assistant Preview
// ============================================================
export const LibraryAssistantPreview: React.FC = () => (
    <div className="max-w-4xl mx-auto animate-fade-up">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">📚 Library Assistant</h2>
            <PreviewBadge />
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Search the GM Central Library catalogue, check real-time availability, and reserve titles across university departments.
        </p>

        <div className="bg-slate-900/70 rounded-3xl border border-slate-800/90 shadow-2xl backdrop-blur-2xl p-6 mb-4">
            <div className="flex gap-2 mb-4">
                <div className="flex-1 relative">
                    <Search size={16} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input type="text" placeholder="Search books, journals, e-resources..." disabled
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 text-slate-300 border border-slate-800 rounded-xl text-xs sm:text-sm cursor-not-allowed" value="Data Structures and Algorithms" readOnly />
                </div>
                <button className="px-4 py-2.5 bg-slate-800 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed border border-slate-700" disabled>Search</button>
            </div>

            <div className="p-2.5 bg-amber-950/40 border border-amber-500/20 rounded-2xl mb-4 text-center">
                <p className="text-xs font-bold text-amber-300">⚠️ Sample Data — OPAC catalogue preview</p>
            </div>

            <div className="space-y-2.5">
                {[
                    { title: 'Data Structures Using C', author: 'Reema Thareja', isbn: '978-0198099307', copies: '3/5 available', shelf: 'Shelf A-12' },
                    { title: 'Introduction to Algorithms (CLRS)', author: 'Cormen, Leiserson, Rivest, Stein', isbn: '978-0262033848', copies: '1/3 available', shelf: 'Shelf A-14' },
                    { title: 'Fundamentals of Data Structures in C', author: 'Horowitz, Sahni, Anderson-Freed', isbn: '978-8173716058', copies: '0/4 available', shelf: 'Shelf A-11' },
                ].map((book, i) => (
                    <div key={i} className="flex items-start justify-between p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                        <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white font-display">{book.title}</h4>
                            <p className="text-xs text-slate-400">{book.author} · ISBN: {book.isbn}</p>
                            <p className="text-[11px] text-teal-400 mt-0.5">📍 {book.shelf}</p>
                        </div>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                            book.copies.startsWith('0')
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                                : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        }`}>
                            {book.copies}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// ============================================================
// 5. Career Assistant Preview
// ============================================================
export const CareerAssistantPreview: React.FC = () => (
    <div className="max-w-4xl mx-auto animate-fade-up">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">💼 Career Assistant</h2>
            <PreviewBadge />
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
            AI-powered skill gap analysis, resume tips, and placement readiness scoring aligned with GM University placement criteria.
        </p>

        <div className="p-2.5 bg-amber-950/40 border border-amber-500/20 rounded-2xl mb-4 text-center">
            <p className="text-xs font-bold text-amber-300">⚠️ Sample Data — Placement coaching mock</p>
        </div>

        <div className="bg-slate-900/70 rounded-3xl border border-slate-800/90 shadow-2xl backdrop-blur-2xl p-6">
            <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 bg-teal-500/20 border border-teal-500/40 rounded-2xl flex items-center justify-center text-teal-300">
                    <User size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-white text-base font-display">Ananya Sharma — FET (ISE 6th Sem)</h3>
                    <p className="text-xs text-slate-400">Readiness Score: <span className="font-bold text-teal-300">72 / 100</span></p>
                </div>
            </div>

            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">🔍 Skill Competency Matrix</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 bg-emerald-950/40 rounded-xl border border-emerald-500/30">
                    <h5 className="text-xs font-bold text-emerald-300 mb-1">✅ Strong Skills</h5>
                    <p className="text-xs text-slate-300">Python, SQL/DBMS, Data Structures, HTML/CSS, Core Java</p>
                </div>
                <div className="p-3.5 bg-rose-950/40 rounded-xl border border-rose-500/30">
                    <h5 className="text-xs font-bold text-rose-300 mb-1">❌ Growth Areas</h5>
                    <p className="text-xs text-slate-300">Docker, AWS Cloud, Kubernetes, CI/CD, System Design</p>
                </div>
            </div>

            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">📈 Recommended Learning Path</h4>
            <div className="space-y-2">
                {[
                    { skill: 'Docker & Containerization', priority: 'High', est: '2 weeks' },
                    { skill: 'AWS Cloud Practitioner', priority: 'High', est: '4 weeks' },
                    { skill: 'System Design Fundamentals', priority: 'Medium', est: '3 weeks' },
                ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                        <span className="text-xs sm:text-sm text-slate-200 font-medium">{item.skill}</span>
                        <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.priority === 'High' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}`}>{item.priority}</span>
                            <span className="text-xs text-slate-500 font-mono">{item.est}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// ============================================================
// 6. Hostel Assistant Preview
// ============================================================
export const HostelAssistantPreview: React.FC = () => (
    <div className="max-w-4xl mx-auto animate-fade-up">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">🏠 Hostel Assistant</h2>
            <PreviewBadge />
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Hostel-specific maintenance requests, room allotment queries, and mess menu preview for GM University residential students.
        </p>

        <div className="p-2.5 bg-amber-950/40 border border-amber-500/20 rounded-2xl mb-4 text-center">
            <p className="text-xs font-bold text-amber-300">⚠️ Preview Only — Use the "Report Issue" tab for real campus complaints.</p>
        </div>

        <div className="bg-slate-900/70 rounded-3xl border border-slate-800/90 shadow-2xl backdrop-blur-2xl p-6">
            <h3 className="font-bold text-white text-base font-display mb-4 flex items-center gap-2">
                <Home className="text-cyan-400" size={18} />
                Hostel Maintenance Form
            </h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Room Number</label>
                    <input type="text" disabled className="w-full px-4 py-2.5 border border-slate-800 rounded-xl bg-slate-950/80 text-slate-300 text-xs sm:text-sm cursor-not-allowed" value="BH-204 (Boys Hostel Block B)" readOnly />
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Category</label>
                    <select disabled className="w-full px-4 py-2.5 border border-slate-800 rounded-xl bg-slate-950/80 text-slate-300 text-xs sm:text-sm cursor-not-allowed">
                        <option>Plumbing / Solar Water Heater</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Description</label>
                    <textarea disabled className="w-full px-4 py-2.5 border border-slate-800 rounded-xl bg-slate-950/80 text-slate-300 text-xs sm:text-sm cursor-not-allowed resize-none" rows={3} value="Solar hot water geyser in 2nd floor washroom not heating..." readOnly />
                </div>
                <button disabled className="w-full py-3 bg-slate-800 text-slate-500 rounded-xl font-bold text-xs sm:text-sm cursor-not-allowed border border-slate-700">
                    Submit Request (Preview Shell)
                </button>
            </div>
        </div>
    </div>
);

// ============================================================
// 7. Transport Tracker Preview
// ============================================================
export const TransportTrackerPreview: React.FC = () => (
    <div className="max-w-4xl mx-auto animate-fade-up">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">🚌 Transport Tracker</h2>
            <PreviewBadge />
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Track GM University bus routes, departure schedules, and pickup points. GMU operates 20 buses across 16 routes serving ~3,000 students.
        </p>

        <div className="p-2.5 bg-amber-950/40 border border-amber-500/20 rounded-2xl mb-4 text-center">
            <p className="text-xs font-bold text-amber-300">⚠️ Sample Data — Timetable snapshot for illustration</p>
        </div>

        <div className="bg-slate-900/70 rounded-3xl border border-slate-800/90 shadow-2xl backdrop-blur-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                            <th className="px-4 py-3.5">Route</th>
                            <th className="px-4 py-3.5">Coverage / Stops</th>
                            <th className="px-4 py-3.5">Campus Arrival</th>
                            <th className="px-4 py-3.5">Evening Return</th>
                            <th className="px-4 py-3.5">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs sm:text-sm">
                        {[
                            { route: 'Route 1', stops: 'Harihar → Ranebennur Rd → GMU Campus', dep: '8:00 AM', ret: '5:30 PM', status: 'On Time' },
                            { route: 'Route 2', stops: 'Davanagere Bus Stand → MCC → GMU Campus', dep: '8:15 AM', ret: '5:30 PM', status: 'On Time' },
                            { route: 'Route 3', stops: 'Nittuvalli → AVK College → GMU Campus', dep: '8:10 AM', ret: '5:30 PM', status: 'Delayed' },
                            { route: 'Route 4', stops: 'Hadadi Rd → Industrial Area → GMU Campus', dep: '8:20 AM', ret: '5:30 PM', status: 'On Time' },
                            { route: 'Route 5', stops: 'Harihara Cross → Kondajji → GMU Campus', dep: '7:50 AM', ret: '5:30 PM', status: 'On Time' },
                            { route: 'Route 6', stops: 'Bathi → Lokikere → PB Road → GMU Campus', dep: '8:00 AM', ret: '5:30 PM', status: 'On Time' },
                            { route: 'Route 7', stops: 'Channagiri Rd → Anagodu → GMU Campus', dep: '7:45 AM', ret: '5:30 PM', status: 'On Time' },
                        ].map((r, i) => (
                            <tr key={i} className="hover:bg-slate-800/40 transition-colors">
                                <td className="px-4 py-3.5 font-bold text-teal-400">{r.route}</td>
                                <td className="px-4 py-3.5 text-slate-300">{r.stops}</td>
                                <td className="px-4 py-3.5 text-slate-400 font-mono">{r.dep}</td>
                                <td className="px-4 py-3.5 text-slate-400 font-mono">{r.ret}</td>
                                <td className="px-4 py-3.5">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                        r.status === 'On Time' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                    }`}>{r.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);
