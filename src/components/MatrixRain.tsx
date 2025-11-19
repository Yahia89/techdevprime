'use client';

import React, { useEffect, useRef } from 'react';

interface MatrixRainProps {
    onExit?: () => void;
}

export default function MatrixRain({ onExit }: MatrixRainProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Get the actual terminal window dimensions
        const updateSize = () => {
            const rect = container.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        };

        updateSize();

        // Setting up the letters
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZ';
        const lettersArray = letters.split('');

        // Setting up the columns
        const fontSize = 10;
        const columns = canvas.width / fontSize;

        // Setting up the drops
        const drops: number[] = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = 1;
        }

        // Setting up the draw function
        function draw() {
            if (!ctx || !canvas) return;

            ctx.fillStyle = 'rgba(0, 0, 0, .1)';
            ctx.fillRect(0, 0, canvas.width, (canvas.height));

            for (let i = 0; i < drops.length; i++) {
                const text = lettersArray[Math.floor(Math.random() * lettersArray.length)];
                ctx.fillStyle = '#0f0';
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                drops[i]++;

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
                    drops[i] = 0;
                }
            }
        }

        // Loop the animation
        const interval = setInterval(draw, 33);

        // Handle key press to exit
        const handleKeyPress = (e: KeyboardEvent) => {
            e.preventDefault();
            if (onExit) {
                onExit();
            }
        };

        window.addEventListener('keydown', handleKeyPress);

        // Cleanup
        return () => {
            clearInterval(interval);
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, [onExit]);

    return (
        <div ref={containerRef} className="relative w-full h-full bg-black">
            <div className="absolute top-4 left-4 z-10 space-y-1">
                <div className="text-green-500 font-mono text-sm animate-pulse">
                    Wake up, Neo... The Matrix has you...
                </div>
                <div className="text-cyan-400 font-mono text-sm">
                    Follow the white rabbit.
                </div>
            </div>

            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ background: "#000", display: "block" }}
            />

            <div className="absolute bottom-4 left-4 text-white/50 text-xs font-mono">
                Press any key to exit...
            </div>
        </div>
    );

}
