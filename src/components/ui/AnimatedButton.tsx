import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - (left + width / 2);
    const y = e.clientY - (top + height / 2);
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = 'relative overflow-hidden rounded-full px-8 py-4 font-semibold transition-all duration-300 ease-out';
  
  const variants = {
    primary: 'bg-gradient-to-r from-[#03518F] via-[#0b4b89] to-[#02397a] text-white shadow-lg shadow-[#03518F]/30 hover:shadow-[#03518F]/50',
    secondary: 'bg-white text-[#03518F] border border-[#03518F]/20 shadow-lg shadow-slate-200 hover:border-[#03518F]/50',
    outline: 'border-2 border-[#03518F] text-[#03518F] hover:bg-[#03518F] hover:text-white',
  };

  return (
    <motion.button
      ref={buttonRef}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{ x: position.x * 0.2, y: position.y * 0.2 }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      {...props as any}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 -z-0 bg-gradient-to-r from-[#EE4523] to-[#f97316] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          initial={false}
        />
      )}
    </motion.button>
  );
};

export default AnimatedButton;
