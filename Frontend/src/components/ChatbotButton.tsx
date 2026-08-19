// src/components/ChatbotButton.tsx
import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';

interface ChatbotButtonProps {
    onClick: () => void;
}

const ChatbotButton: React.FC<ChatbotButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-teal-500 via-teal-600 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-slate-950 font-bold rounded-full shadow-xl shadow-teal-500/25 border border-teal-300/40 transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-950"
            aria-label="Open GMU Genie chat"
        >
            <div className="relative flex items-center justify-center">
                <Sparkles size={20} className="text-slate-950 animate-pulse" />
                <span className="absolute -top-1 -right-1 bg-amber-400 rounded-full w-2.5 h-2.5 animate-ping"></span>
                <span className="absolute -top-1 -right-1 bg-amber-400 rounded-full w-2.5 h-2.5"></span>
            </div>
            <span className="text-sm font-extrabold tracking-wide font-display">Ask GMU Genie</span>
        </button>
    );
};

export default ChatbotButton;
