import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, HTMLMotionProps } from 'framer-motion';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = true, ...props }: GlassCardProps) {
    return (
        <motion.div
            className={cn(
                "relative overflow-hidden rounded-xl border",
                "transition-all duration-300 ease-out",
                hoverEffect && "hover:shadow-lg hover:-translate-y-0.5",
                className
            )}
            style={{
                backgroundColor: 'var(--node-note-bg, rgba(255,255,255,0.6))',
                borderColor: 'var(--node-border, rgba(255,255,255,0.4))',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
}
