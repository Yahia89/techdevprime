'use client';

import React, { useState, useRef, useEffect } from 'react';

interface WindowFrameProps {
    children: React.ReactNode;
}

export default function WindowFrame({ children }: WindowFrameProps) {
    const [size, setSize] = useState({ width: 900, height: 600 });
    const [isResizing, setIsResizing] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const resizeDirection = useRef<string>('');

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizing || !containerRef.current) return;

            const container = containerRef.current;
            const rect = container.getBoundingClientRect();
            const direction = resizeDirection.current;

            let newWidth = size.width;
            let newHeight = size.height;

            if (direction.includes('e')) {
                newWidth = Math.max(400, e.clientX - rect.left);
            }
            if (direction.includes('s')) {
                newHeight = Math.max(300, e.clientY - rect.top);
            }
            if (direction.includes('w')) {
                newWidth = Math.max(400, rect.right - e.clientX);
            }

            setSize({ width: newWidth, height: newHeight });
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            resizeDirection.current = '';
        };

        if (isResizing) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing, size]);

    const startResize = (direction: string) => {
        setIsResizing(true);
        resizeDirection.current = direction;
    };

    return (
        <div
            ref={containerRef}
            className="rounded-lg overflow-hidden shadow-2xl bg-black/90 backdrop-blur-xl border border-white/10 relative"
            style={{ width: `${size.width}px`, height: `${size.height}px` }}
        >
            {/* macOS Window Controls */}
            <div className="h-8 bg-[#2d2d2d] flex items-center px-3 border-b border-white/5">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57] hover:bg-[#ff5f57]/80 transition-colors flex items-center justify-center group">
                        <span className="text-[8px] text-black/70 opacity-0 group-hover:opacity-100 font-bold">×</span>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-[#febc2e] hover:bg-[#febc2e]/80 transition-colors flex items-center justify-center group">
                        <span className="text-[8px] text-black/70 opacity-0 group-hover:opacity-100 font-bold">−</span>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-[#28c840] hover:bg-[#28c840]/80 transition-colors flex items-center justify-center group">
                        <span className="text-[8px] text-black/70 opacity-0 group-hover:opacity-100 font-bold">+</span>
                    </div>
                </div>
                <div className="flex-1 text-center text-xs text-white/60 font-medium">
                    yahia@portfolio ~ zsh
                </div>
            </div>

            {/* Terminal Content */}
            <div className="h-[calc(100%-2rem)] overflow-hidden">
                {children}
            </div>

            {/* Resize Handles */}
            <div
                className="absolute right-0 top-8 bottom-0 w-1 cursor-ew-resize hover:bg-cyan-400/30 transition-colors"
                onMouseDown={() => startResize('e')}
            />
            <div
                className="absolute left-0 bottom-0 right-0 h-1 cursor-ns-resize hover:bg-cyan-400/30 transition-colors"
                onMouseDown={() => startResize('s')}
            />
            <div
                className="absolute right-0 bottom-0 w-3 h-3 cursor-nwse-resize hover:bg-cyan-400/50 transition-colors"
                onMouseDown={() => startResize('se')}
            />
        </div>
    );
}
