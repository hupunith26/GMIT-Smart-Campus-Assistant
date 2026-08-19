// src/components/PreviewBadge.tsx
import React from 'react';
import { Sparkles } from 'lucide-react';

interface PreviewBadgeProps {
    className?: string;
}

const PreviewBadge: React.FC<PreviewBadgeProps> = ({ className = '' }) => {
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-900/60 to-indigo-900/60 text-purple-300 border border-purple-500/30 shadow-sm backdrop-blur-md ${className}`}>
            <Sparkles size={12} className="text-purple-400" />
            <span>Coming Soon</span>
        </span>
    );
};

export default PreviewBadge;
