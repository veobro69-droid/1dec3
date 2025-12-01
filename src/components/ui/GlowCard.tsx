import React, { useRef, useEffect } from 'react';

interface GlowCardProps {
    children: React.ReactNode;
    className?: string;
}

const GlowCard: React.FC<GlowCardProps> = ({ children, className = '' }) => {
    const divRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const div = divRef.current;
        if (!div) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = div.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            div.style.setProperty('--mouse-x', `${x}px`);
            div.style.setProperty('--mouse-y', `${y}px`);
        };

        div.addEventListener('mousemove', handleMouseMove);
        return () => div.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            ref={divRef}
            className={`group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-1 ${className}`}
        >
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255, 77, 0, 0.15), transparent 40%)`,
                }}
            />
            <div className="relative h-full rounded-[22px] bg-[#020617]/80 backdrop-blur-xl p-6">
                {children}
            </div>
        </div>
    );
};

export default GlowCard;
