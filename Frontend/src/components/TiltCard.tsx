// src/components/TiltCard.tsx
import React, { useRef, useState, useCallback, useEffect } from 'react';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    maxTilt?: number;
    className?: string;
    onClick?: () => void;
}

export const TiltCard: React.FC<TiltCardProps> = ({
    children,
    maxTilt = 8,
    className = '',
    onClick,
    ...rest
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [transform, setTransform] = useState('');
    const [isHovered, setIsHovered] = useState(false);
    const [hasTouch, setHasTouch] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            setHasTouch(touch || prefersReduced);
        }
    }, []);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            if (hasTouch || !cardRef.current) return;
            const rect = cardRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -maxTilt;
            const rotateY = ((x - centerX) / centerX) * maxTilt;

            setTransform(
                `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
            );
        },
        [hasTouch, maxTilt]
    );

    const handleMouseEnter = () => {
        if (!hasTouch) setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    };

    return (
        <div
            ref={cardRef}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                transform: hasTouch ? undefined : transform,
                transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
            }}
            className={`cursor-pointer ${className}`}
            {...rest}
        >
            {children}
        </div>
    );
};

export default TiltCard;
