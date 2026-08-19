import React from 'react';
import { MapPin, Briefcase, Phone, BookOpen, GraduationCap, UserCheck } from 'lucide-react';
import TiltCard from './TiltCard';

interface FunctionBoxesProps {
    onSelect: (query: string, response?: string, requiresBackend?: boolean) => void;
}

const FunctionBoxes: React.FC<FunctionBoxesProps> = ({ onSelect }) => {
    const functions = [
        {
            id: 'collegeMap',
            name: 'Campus Map',
            icon: <MapPin size={18} className="text-sky-400" />,
            bgColor: 'from-sky-500/10 to-blue-600/10 border-sky-500/30 hover:border-sky-400/60',
            link: 'https://www.google.com/maps/place/GM+University/@14.4753709,75.8844944',
        },
        {
            id: 'placement',
            name: 'Placements',
            icon: <Briefcase size={18} className="text-emerald-400" />,
            bgColor: 'from-emerald-500/10 to-teal-600/10 border-emerald-500/30 hover:border-emerald-400/60',
            response:
                '🏆 GM University Placement Highlights (2023-24):\n• 56 Companies visited campus with 59% students placed\n• Life skills, verbal communication, and time management coaching\n• Engineering (GMIT/FET) Historical Highest Package: 19 LPA\n• Average Package: 4 LPA with 61+ Corporate MoUs (Red Hat, Infosys, BOSCH, Barclays)\n• Academic Partners: Infosys Campus Connect, Wipro Mission10x, Oracle, Red Hat',
        },
        {
            id: 'importantNumbers',
            name: 'Contacts',
            icon: <Phone size={18} className="text-purple-400" />,
            bgColor: 'from-purple-500/10 to-indigo-600/10 border-purple-500/30 hover:border-purple-400/60',
            response:
                '📞 GM University Official Contact Directory:\n• Campus / Admissions Office: 08192-296035 / 233345 / 233377\n• Email: info@gmu.ac.in | Website: https://gmu.ac.in\n• Boys\' Hostel Warden (Mallikarjuna M S): 9448638603\n• Girls\' Hostel Warden (Shwetha Marigoudar): 8296318995\n• GM Central Library: 08192-233377 (librarian@gmit.info)',
        },
        {
            id: 'library',
            name: 'Central Library',
            icon: <BookOpen size={18} className="text-amber-400" />,
            bgColor: 'from-amber-500/10 to-orange-600/10 border-amber-500/30 hover:border-amber-400/60',
            response:
                '📚 GM Central Library & Information Centre:\n• 2 floors spanning 2,540 sq.m with 500-seat reading capacity\n• Automated with open access OPAC system\n• 72 print journals, 7 magazines, DELNET & NDL membership\n• Digital library terminals with high-speed internet & reprography',
        },
        {
            id: 'departments',
            name: 'Faculties',
            icon: <GraduationCap size={18} className="text-indigo-400" />,
            bgColor: 'from-indigo-500/10 to-violet-600/10 border-indigo-500/30 hover:border-indigo-400/60',
            response:
                '🎓 Academic Faculties at GM University (16 Degrees across 48 Courses):\n• Faculty of Engineering & Technology (FET / GMIT): CSE, ISE, AI&ML, ECE, Mech, Civil, BT, Robotics, EEE\n• Faculty of Computing & IT (FCIT): BCA, B.Sc CS\n• Faculty of Commerce & Management (FCM): BBA, B.Com, MBA, M.Com\n• Faculty of Basic & Applied Sciences (FBAS): B.Sc, M.Sc\n• Faculty of Pharmacy: D.Pharm, B.Pharm\n• Research: Ph.D. programs across disciplines',
        },
        {
            id: 'erpAttendance',
            name: 'ERP Portal',
            icon: <UserCheck size={18} className="text-teal-400" />,
            bgColor: 'from-teal-500/10 to-emerald-600/10 border-teal-500/30 hover:border-teal-400/60',
            requiresBackend: true,
        },
    ];

    const handleClick = (item: typeof functions[0]) => {
        if (item.link) {
            window.open(item.link, '_blank');
            return;
        }
        if (item.requiresBackend) {
            onSelect(item.name, 'checkAttendance', true);
        } else {
            onSelect(item.name, item.response);
        }
    };

    return (
        <div className="grid grid-cols-3 gap-2 p-2.5 bg-slate-900/60 rounded-2xl border border-slate-800/80 backdrop-blur-md">
            {functions.map((item) => (
                <TiltCard
                    key={item.id}
                    maxTilt={6}
                    onClick={() => handleClick(item)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl bg-gradient-to-br ${item.bgColor} border transition-all duration-200 active:scale-95`}
                >
                    <div className="mb-1">{item.icon}</div>
                    <span className="text-[11px] font-semibold text-slate-200 text-center leading-tight">{item.name}</span>
                </TiltCard>
            ))}
        </div>
    );
};

export default FunctionBoxes;
