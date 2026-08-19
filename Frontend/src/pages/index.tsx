// src/pages/index.tsx
import React, { useState } from 'react';
import {
    Sparkles, Clock, AlertTriangle, Shield, MapPin, LayoutDashboard,
    Bell, Calendar, BookOpen, TrendingUp, Home, Bus, ChevronDown, Menu, X,
    Globe, Linkedin, Facebook, Instagram, ArrowRight, BarChart3, FileSearch
} from 'lucide-react';
import ChatbotInterface from '../components/ChatbotInterface';
import TimetableGrid from '../components/TimetableGrid';
import ComplaintForm from '../components/ComplaintForm';
import ComplaintTable from '../components/ComplaintTable';
import CampusTour from '../components/CampusTour';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import DocumentQA from '../components/DocumentQA';
import TiltCard from '../components/TiltCard';
import PreviewBadge from '../components/PreviewBadge';
import {
    StudentDashboardPreview,
    NoticeboardPreview,
    EventManagementPreview,
    LibraryAssistantPreview,
    CareerAssistantPreview,
    HostelAssistantPreview,
    TransportTrackerPreview,
} from '../components/PreviewPages';

type ActiveTab = 'home' | 'timetable' | 'report' | 'admin' | 'analytics' | 'doc-qa' | 'campus-tour'
    | 'preview-dashboard' | 'preview-notices' | 'preview-events'
    | 'preview-library' | 'preview-career' | 'preview-hostel' | 'preview-transport';

const PREVIEW_TABS: { id: ActiveTab; name: string; icon: React.ReactNode }[] = [
    { id: 'preview-dashboard', name: 'Student Dashboard', icon: <LayoutDashboard size={15} /> },
    { id: 'preview-notices', name: 'Smart Notice Board', icon: <Bell size={15} /> },
    { id: 'preview-events', name: 'Event Management', icon: <Calendar size={15} /> },
    { id: 'preview-library', name: 'Library Assistant', icon: <BookOpen size={15} /> },
    { id: 'preview-career', name: 'Career Assistant', icon: <TrendingUp size={15} /> },
    { id: 'preview-hostel', name: 'Hostel Assistant', icon: <Home size={15} /> },
    { id: 'preview-transport', name: 'Transport Tracker', icon: <Bus size={15} /> },
];

export default function HomePage() {
    const [activeTab, setActiveTab] = useState<ActiveTab>('home');
    const [exploreOpen, setExploreOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isPreview = activeTab.startsWith('preview-');

    const mainTabs: { id: ActiveTab; name: string; icon: React.ReactNode }[] = [
        { id: 'home', name: 'Home', icon: <Sparkles size={16} /> },
        { id: 'doc-qa', name: 'Doc Q&A', icon: <FileSearch size={16} /> },
        { id: 'analytics', name: 'Analytics', icon: <BarChart3 size={16} /> },
        { id: 'timetable', name: 'Timetable', icon: <Clock size={16} /> },
        { id: 'report', name: 'Report Issue', icon: <AlertTriangle size={16} /> },
        { id: 'admin', name: 'Admin', icon: <Shield size={16} /> },
        { id: 'campus-tour', name: 'Campus Tour', icon: <MapPin size={16} /> },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'doc-qa': return <DocumentQA />;
            case 'analytics': return <AnalyticsDashboard />;
            case 'timetable': return <TimetableGrid />;
            case 'report': return <ComplaintForm />;
            case 'admin': return <ComplaintTable />;
            case 'campus-tour': return <CampusTour />;
            case 'preview-dashboard': return <StudentDashboardPreview />;
            case 'preview-notices': return <NoticeboardPreview />;
            case 'preview-events': return <EventManagementPreview />;
            case 'preview-library': return <LibraryAssistantPreview />;
            case 'preview-career': return <CareerAssistantPreview />;
            case 'preview-hostel': return <HostelAssistantPreview />;
            case 'preview-transport': return <TransportTrackerPreview />;
            default: return (
                <div className="max-w-4xl mx-auto text-center animate-fade-up">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/60 border border-teal-500/30 text-teal-300 text-xs font-semibold mb-6 shadow-glow-teal">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        <span>Official Smart Campus AI Platform · Est. 2023</span>
                    </div>

                    {/* Big Display Headline */}
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 font-display leading-[1.08]">
                        GM <span className="bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-200 bg-clip-text text-transparent">University</span>
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
                        Experience next-generation campus intelligence with <span className="text-teal-300 font-semibold">GMU Genie</span>.
                        Instant access to academic schedules, visible AI reasoning, live circular analysis, facility support, and telemetry.
                    </p>

                    {/* Stats Ribbon */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 max-w-3xl mx-auto text-left">
                        {[
                            { label: 'Campus Area', val: '58 Acres', sub: 'PB Road, Davanagere' },
                            { label: 'Degrees & Courses', val: '16 / 48', sub: 'B.Tech, BCA, M.Sc, PhD' },
                            { label: 'Faculty Count', val: '109+', sub: 'FET, FCIT, FBAS, FCM' },
                            { label: 'Placements (23-24)', val: '56 Co. / 59%', sub: '19 LPA Peak in FET' },
                        ].map((stat, i) => (
                            <div key={i} className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
                                <div className="text-xl sm:text-2xl font-bold text-teal-300 font-display">{stat.val}</div>
                                <div className="text-xs font-semibold text-slate-200 mt-0.5">{stat.label}</div>
                                <div className="text-[10px] text-slate-400">{stat.sub}</div>
                            </div>
                        ))}
                    </div>

                    {/* Quick-Action Feature Cards Grid with 3D Tilt */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                        {[
                            {
                                icon: <FileSearch size={22} className="text-teal-400" />,
                                title: 'Document Intelligence',
                                desc: 'Drop any GMU circular, brochure, or notice and ask questions with multimodal AI grounding.',
                                tab: 'doc-qa' as ActiveTab,
                                border: 'hover:border-teal-500/50',
                                badge: 'Multimodal'
                            },
                            {
                                icon: <BarChart3 size={22} className="text-sky-400" />,
                                title: 'Live Analytics & Telemetry',
                                desc: 'Real-time query activity, priority triage metrics, resolution SLA, and student sentiment.',
                                tab: 'analytics' as ActiveTab,
                                border: 'hover:border-sky-500/50',
                                badge: 'Real-time'
                            },
                            {
                                icon: <Sparkles size={22} className="text-emerald-400" />,
                                title: 'Reasoning AI Chatbot',
                                desc: 'Ask GMU Genie anything with step-by-step visible agent decision chain transparency.',
                                tab: 'home' as ActiveTab,
                                border: 'hover:border-emerald-500/50',
                                badge: 'Visible Chain'
                            },
                            {
                                icon: <Clock size={22} className="text-indigo-400" />,
                                title: 'Class Timetable',
                                desc: 'Live ISE 6th Sem schedule with automated current-period tracking & lab badges.',
                                tab: 'timetable' as ActiveTab,
                                border: 'hover:border-indigo-500/50',
                                badge: 'Live Tool'
                            },
                            {
                                icon: <AlertTriangle size={22} className="text-amber-400" />,
                                title: 'Report Campus Issue',
                                desc: 'AI-assisted facility triage and automated GMU-10xx ticket dispatch system.',
                                tab: 'report' as ActiveTab,
                                border: 'hover:border-amber-500/50',
                                badge: 'AI Triage'
                            },
                            {
                                icon: <MapPin size={22} className="text-pink-400" />,
                                title: 'Campus Tour Map',
                                desc: 'Interactive top-down blueprint map covering all 58 acres of GMU facilities.',
                                tab: 'campus-tour' as ActiveTab,
                                border: 'hover:border-pink-500/50',
                                badge: 'Interactive'
                            },
                        ].map((card, i) => (
                            <TiltCard
                                key={i}
                                maxTilt={7}
                                onClick={() => setActiveTab(card.tab)}
                                className={`p-5 rounded-2xl bg-slate-900/70 border border-slate-800/90 backdrop-blur-xl ${card.border} transition-all duration-300 group shadow-lg shadow-slate-950/50`}
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 group-hover:scale-110 transition-transform">
                                        {card.icon}
                                    </div>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                                        {card.badge}
                                    </span>
                                </div>
                                <h3 className="text-base font-bold text-white font-display mb-1.5 group-hover:text-teal-300 transition-colors flex items-center justify-between">
                                    {card.title}
                                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-teal-400" />
                                </h3>
                                <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
                            </TiltCard>
                        ))}
                    </div>

                    {/* Trust Footnote */}
                    <p className="text-xs text-slate-500 mt-8">
                        * GM Institute of Technology (GMIT, est. 2001) operates as the Faculty of Engineering & Technology (FET) under GM University.
                    </p>
                </div>
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-x-hidden flex flex-col justify-between">
            {/* Animated Background Mesh & Noise Texture */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-600/15 rounded-full blur-3xl animate-blob-1"></div>
                <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-indigo-600/15 rounded-full blur-3xl animate-blob-2"></div>
                <div className="absolute -bottom-40 left-1/3 w-[26rem] h-[26rem] bg-emerald-600/10 rounded-full blur-3xl animate-blob-3"></div>
                <div className="absolute inset-0 bg-noise opacity-40 mix-blend-overlay"></div>
            </div>

            {/* Top Navigation Bar */}
            <nav className="bg-slate-950/80 border-b border-slate-800/80 sticky top-0 z-40 backdrop-blur-xl shadow-lg shadow-slate-950/40">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <button
                            onClick={() => setActiveTab('home')}
                            className="flex items-center gap-3 hover:opacity-90 transition group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-lg p-1"
                        >
                            <div className="w-9 h-9 bg-gradient-to-tr from-teal-600 via-teal-500 to-emerald-400 rounded-xl flex items-center justify-center text-slate-950 text-xs font-black shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
                                GMU
                            </div>
                            <div className="text-left hidden sm:block">
                                <span className="text-sm font-bold text-white font-display block leading-none">GM University</span>
                                <span className="text-[10px] text-teal-400 font-semibold tracking-wider uppercase">Smart Campus</span>
                            </div>
                        </button>

                        {/* Desktop Navigation Tabs */}
                        <div className="hidden md:flex items-center gap-1.5">
                            {mainTabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                                        activeTab === tab.id
                                            ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30 shadow-glow-teal'
                                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                                    }`}
                                >
                                    {tab.icon}
                                    {tab.name}
                                </button>
                            ))}

                            {/* Explore More Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setExploreOpen(!exploreOpen)}
                                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                                        isPreview
                                            ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                                    }`}
                                >
                                    <Sparkles size={15} />
                                    Explore More
                                    <ChevronDown size={13} className={`transition-transform duration-200 ${exploreOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {exploreOpen && (
                                    <>
                                        <div className="fixed inset-0 z-30" onClick={() => setExploreOpen(false)} />
                                        <div className="absolute right-0 mt-2 w-72 bg-slate-900/95 rounded-2xl shadow-2xl border border-slate-800 py-2.5 z-40 backdrop-blur-2xl animate-fade-in">
                                            <div className="px-3.5 py-1.5 border-b border-slate-800/80 mb-1">
                                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Future Campus Modules</span>
                                            </div>
                                            {PREVIEW_TABS.map(tab => (
                                                <button
                                                    key={tab.id}
                                                    onClick={() => { setActiveTab(tab.id); setExploreOpen(false); }}
                                                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-left transition-colors ${
                                                        activeTab === tab.id
                                                            ? 'bg-purple-950/60 text-purple-200 font-semibold'
                                                            : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                                                    }`}
                                                >
                                                    <span className="text-purple-400">{tab.icon}</span>
                                                    <span className="flex-1">{tab.name}</span>
                                                    <PreviewBadge className="!text-[9px] !px-2 !py-0.5" />
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800"
                            aria-label="Toggle Navigation Menu"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                    {/* Mobile Navigation Dropdown */}
                    {mobileMenuOpen && (
                        <div className="md:hidden pb-4 pt-2 border-t border-slate-800 space-y-1 animate-fade-in">
                            {mainTabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false); }}
                                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                                        activeTab === tab.id ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30' : 'text-slate-400'
                                    }`}
                                >
                                    {tab.icon} {tab.name}
                                </button>
                            ))}
                            <div className="px-3.5 py-2 mt-2 border-t border-slate-800">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Future Modules</span>
                            </div>
                            {PREVIEW_TABS.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false); }}
                                    className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-xs ${
                                        activeTab === tab.id ? 'text-purple-300 bg-purple-950/40' : 'text-slate-400'
                                    }`}
                                >
                                    {tab.icon}
                                    <span className="flex-1">{tab.name}</span>
                                    <PreviewBadge className="!text-[9px] !px-1.5 !py-0.5" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </nav>

            {/* Main Interactive Workspace */}
            <main className="max-w-6xl mx-auto px-4 py-8 relative z-10 flex-1 w-full">
                {renderContent()}
            </main>

            {/* Glass Footer with Official GMU Links */}
            <footer className="bg-slate-950/80 border-t border-slate-800/80 py-6 mt-16 relative z-10 backdrop-blur-xl">
                <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <span className="font-bold text-white text-sm font-display">GM University (GMU)</span>
                            <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-800 text-teal-300 rounded-full border border-slate-700">Davanagere</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                            Adjoining Deputy Commissioner's Office, Poona-Bangalore Highway, Davanagere - 577006, Karnataka
                        </p>
                    </div>

                    {/* Social Media Links */}
                    <div className="flex items-center gap-3 text-slate-400">
                        <a
                            href="https://gmu.ac.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/40 hover:text-teal-300 text-xs font-medium transition-all"
                            title="Official Website"
                        >
                            <Globe size={14} className="text-teal-400" />
                            <span>gmu.ac.in</span>
                        </a>
                        <a
                            href="https://www.linkedin.com/company/gmu.ac.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/40 hover:text-sky-300 text-xs transition-all"
                            title="LinkedIn: GM University"
                            aria-label="GMU LinkedIn"
                        >
                            <Linkedin size={15} />
                        </a>
                        <a
                            href="https://www.facebook.com/profile.php?id=61557598646220"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 hover:text-blue-300 text-xs transition-all"
                            title="Facebook: GM University"
                            aria-label="GMU Facebook"
                        >
                            <Facebook size={15} />
                        </a>
                        <a
                            href="https://www.instagram.com/gmuniversity_dvg"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-pink-500/40 hover:text-pink-300 text-xs font-medium transition-all"
                            title="Instagram: @gmuniversity_dvg"
                        >
                            <Instagram size={14} className="text-pink-400" />
                            <span>@gmuniversity_dvg</span>
                        </a>
                    </div>
                </div>
            </footer>

            {/* Chatbot Floating Widget */}
            <ChatbotInterface />
        </div>
    );
}