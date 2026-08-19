// src/components/CampusTour.tsx
import React, { useState } from 'react';
import { X, ChevronRight, MapPin, Building2, BookOpen, Home, Users, Music, Dumbbell, Coffee, HeartPulse, Sparkles } from 'lucide-react';

interface CampusLocation {
    id: string;
    name: string;
    shortName: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    bgColor: string;
    x: number;
    y: number;
    nearby: string[];
}

const LOCATIONS: CampusLocation[] = [
    {
        id: 'admin',
        name: 'GMU Central Administration Block',
        shortName: 'Admin Block',
        description: 'The executive administrative headquarters of GM University housing the Chancellor, Vice Chancellor, Pro VC, Registrar, Admissions, and Examination branches. Phone: 08192-296035 / 233345.',
        icon: <Building2 size={16} />,
        color: 'text-sky-400',
        bgColor: 'bg-sky-500/20 border-sky-400/40 text-sky-300',
        x: 50, y: 14,
        nearby: ['library', 'auditorium', 'fet_block'],
    },
    {
        id: 'library',
        name: 'GM Central Library & Info Centre',
        shortName: 'Central Library',
        description: 'GM Central Library & Information Centre spans 2 floors (2,540 sq.m) with 500-seat capacity, 72 print journals, 7 magazines, DELNET & NDL e-resources. Chief Librarian: Shashikumar R. (08192-233377).',
        icon: <BookOpen size={16} />,
        color: 'text-amber-400',
        bgColor: 'bg-amber-500/20 border-amber-400/40 text-amber-300',
        x: 25, y: 28,
        nearby: ['admin', 'fet_block', 'health_centre'],
    },
    {
        id: 'fet_block',
        name: 'Faculty of Engineering & Technology (FET / GMIT)',
        shortName: 'FET (GMIT)',
        description: 'Academic block for the Faculty of Engineering & Technology (GMIT) and Computing (FCIT) housing state-of-the-art labs, BOSCH Rexroth Centre of Competence, and Red Hat Academy.',
        icon: <Users size={16} />,
        color: 'text-indigo-400',
        bgColor: 'bg-indigo-500/20 border-indigo-400/40 text-indigo-300',
        x: 72, y: 30,
        nearby: ['admin', 'library', 'auditorium'],
    },
    {
        id: 'auditorium',
        name: 'University Main Auditorium',
        shortName: 'Auditorium',
        description: 'GMU Main Auditorium used for convocations, national conferences, tech-fests, cultural fests, and guest lectures. Equipped with advanced audio-visual systems and 800+ seating capacity.',
        icon: <Music size={16} />,
        color: 'text-purple-400',
        bgColor: 'bg-purple-500/20 border-purple-400/40 text-purple-300',
        x: 50, y: 46,
        nearby: ['admin', 'fet_block', 'sports'],
    },
    {
        id: 'boys_hostel',
        name: 'Boys Hostel Complex',
        shortName: 'Boys Hostel',
        description: 'On-campus Boys Hostel with twin/triple sharing, gymnasiums, indoor sports, Wi-Fi, RO water, solar hot water, and 100% vegetarian steam dining. Warden: Mallikarjuna M S (9448638603).',
        icon: <Home size={16} />,
        color: 'text-cyan-400',
        bgColor: 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300',
        x: 15, y: 65,
        nearby: ['canteen', 'sports', 'library'],
    },
    {
        id: 'girls_hostel',
        name: 'Girls Hostel Complex',
        shortName: 'Girls Hostel',
        description: 'On-campus Girls Hostel with twin/triple sharing rooms, dedicated gym, visitors\' lounge, Wi-Fi, solar heating, and hygienic dining hall. Warden: Shwetha Marigoudar (8296318995).',
        icon: <Home size={16} />,
        color: 'text-pink-400',
        bgColor: 'bg-pink-500/20 border-pink-400/40 text-pink-300',
        x: 85, y: 65,
        nearby: ['canteen', 'auditorium', 'fet_block'],
    },
    {
        id: 'sports',
        name: 'University Sports Arena',
        shortName: 'Sports Arena',
        description: 'GM University multi-sport complex featuring a cricket ground, basketball court, volleyball court, badminton courts, throwball ground, and 2 fitness gymnasiums.',
        icon: <Dumbbell size={16} />,
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300',
        x: 30, y: 82,
        nearby: ['boys_hostel', 'canteen', 'auditorium'],
    },
    {
        id: 'health_centre',
        name: 'Health Centre & Food Court',
        shortName: 'Health & Canteen',
        description: '12-bed inpatient Health Centre with 2 visiting medical doctors for student healthcare, alongside the campus vegetarian food court and snack outlets.',
        icon: <HeartPulse size={16} />,
        color: 'text-orange-400',
        bgColor: 'bg-orange-500/20 border-orange-400/40 text-orange-300',
        x: 68, y: 82,
        nearby: ['boys_hostel', 'girls_hostel', 'sports'],
    },
];

const CampusTour: React.FC = () => {
    const [selected, setSelected] = useState<string | null>('admin');
    const selectedLocation = LOCATIONS.find(l => l.id === selected);

    return (
        <div className="max-w-5xl mx-auto animate-fade-up">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2.5">
                        <MapPin className="text-teal-400" size={28} />
                        Campus Tour — GM University
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                        Explore the 58-acre campus on Poona-Bangalore Highway (adjoining DC Office), Davanagere. Click any facility pin for details.
                    </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-teal-300">
                    <Sparkles size={13} />
                    <span>58 Acres · Est. 2023</span>
                </div>
            </div>

            <div className="flex gap-6 flex-col lg:flex-row">
                {/* Blueprint Map Container */}
                <div className="flex-1">
                    <div
                        className="relative w-full bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 rounded-3xl border border-teal-500/30 shadow-2xl shadow-slate-950/80 overflow-hidden"
                        style={{ paddingBottom: '75%' }}
                    >
                        {/* Blueprint Grid Lines & Annotations */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <defs>
                                <pattern id="blueprintGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(20, 184, 166, 0.08)" strokeWidth="0.5" />
                                </pattern>
                            </defs>
                            <rect width="100" height="100" fill="url(#blueprintGrid)" />

                            {/* Highway Header Area */}
                            <rect x="0" y="0" width="100" height="4.5" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(20, 184, 166, 0.2)" strokeWidth="0.4" />
                            <text x="50" y="3" textAnchor="middle" fontSize="1.6" fill="#5eead4" fontFamily="sans-serif" fontWeight="bold">
                                ← POONA-BANGALORE HIGHWAY (PB ROAD / NH-4) · ADJOINING DC OFFICE →
                            </text>

                            {/* Campus Boundary Axis */}
                            <line x1="50" y1="6" x2="50" y2="94" stroke="rgba(20, 184, 166, 0.2)" strokeWidth="0.5" strokeDasharray="1,1" />
                            <line x1="6" y1="50" x2="94" y2="50" stroke="rgba(20, 184, 166, 0.2)" strokeWidth="0.5" strokeDasharray="1,1" />

                            {/* Center Watermark */}
                            <text x="50" y="52" textAnchor="middle" fontSize="2.8" fill="rgba(255, 255, 255, 0.04)" fontFamily="sans-serif" fontWeight="900" letterSpacing="0.2em">
                                GM UNIVERSITY
                            </text>
                        </svg>

                        {/* Interactive Pins */}
                        {LOCATIONS.map(loc => {
                            const isSelected = selected === loc.id;
                            return (
                                <button
                                    key={loc.id}
                                    onClick={() => setSelected(loc.id)}
                                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-10 group transition-all duration-200 focus:outline-none ${
                                        isSelected ? 'scale-125 z-30' : 'hover:scale-115'
                                    }`}
                                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                                    title={loc.name}
                                    aria-label={`View ${loc.name}`}
                                >
                                    <div className="flex flex-col items-center">
                                        <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-200 border ${
                                            isSelected
                                                ? 'bg-gradient-to-tr from-teal-500 to-emerald-400 text-slate-950 border-teal-200 ring-4 ring-teal-500/30 shadow-glow-teal'
                                                : 'bg-slate-900/90 border-slate-700 text-slate-300 group-hover:border-teal-400 group-hover:text-teal-300'
                                        }`}>
                                            {loc.icon}
                                        </div>
                                        <span className={`mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap border transition-all ${
                                            isSelected
                                                ? 'bg-teal-400 text-slate-950 border-teal-300 font-extrabold shadow'
                                                : 'bg-slate-950/90 text-slate-300 border-slate-800 shadow-md group-hover:text-white'
                                        }`}>
                                            {loc.shortName}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Info Sidebar Card */}
                <div className="lg:w-80 w-full">
                    {selectedLocation ? (
                        <div className="bg-slate-900/80 rounded-3xl border border-slate-800/90 shadow-2xl backdrop-blur-2xl overflow-hidden animate-fade-in">
                            {/* Photo placeholder header */}
                            <div className="w-full h-36 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative border-b border-slate-800">
                                <div className="text-center px-4">
                                    <MapPin size={28} className="mx-auto text-teal-400 mb-1" />
                                    <span className="text-xs font-bold text-white block">{selectedLocation.name}</span>
                                    <p className="text-[10px] text-slate-500 mt-0.5">📷 Verified GMU Campus Facility</p>
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-bold text-white font-display">{selectedLocation.name}</h3>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed mb-5 font-normal">
                                    {selectedLocation.description}
                                </p>

                                {/* Adjacent Navigation */}
                                <div>
                                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Adjacent Blocks</h4>
                                    <div className="flex flex-wrap gap-1.5">
                                        {selectedLocation.nearby.map(nearbyId => {
                                            const nearbyLoc = LOCATIONS.find(l => l.id === nearbyId);
                                            if (!nearbyLoc) return null;
                                            return (
                                                <button
                                                    key={nearbyId}
                                                    onClick={() => setSelected(nearbyId)}
                                                    className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-950/80 hover:bg-teal-950/60 border border-slate-800 hover:border-teal-500/40 rounded-xl text-xs font-medium text-slate-300 hover:text-teal-200 transition-all"
                                                >
                                                    <ChevronRight size={12} className="text-teal-400" />
                                                    {nearbyLoc.shortName}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-slate-900/60 rounded-3xl border border-slate-800/80 p-8 text-center backdrop-blur-xl">
                            <MapPin size={40} className="mx-auto text-slate-600 mb-3" />
                            <p className="text-sm font-bold text-slate-300 font-display">Select a facility pin</p>
                            <p className="text-xs text-slate-500 mt-1">Click any marker to inspect university block details.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CampusTour;
