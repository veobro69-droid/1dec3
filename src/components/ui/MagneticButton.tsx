import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
    variant?: 'primary' | 'secondary' | 'ghost';
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
    children,
    className = '',
    variant = 'primary',
    ...props
}) => {
    const ref = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);
        setPosition({ x, y });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    const variants = {
        primary: 'bg-primary text-white hover:neon-glow-accent',
        secondary: 'bg-secondary text-white hover:neon-glow',
        ghost: 'bg-white/5 text-white border border-white/10 hover:bg-white/10',
    };

    return (
        <motion.button
            ref={ref}
            className={`relative overflow-hidden rounded-full px-8 py-4 font-heading font-bold uppercase tracking-wider transition-all duration-300 ${variants[variant]} ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: position.x * 0.5, y: position.y * 0.5 }}
            transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
            data-cursor="hover"
            {...props as any}
        >
            <span className="relative z-10">{children}</span>
        </motion.button>
    );
};

export default MagneticButton;
