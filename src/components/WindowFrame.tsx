import React from 'react';

interface WindowFrameProps {
    children: React.ReactNode;
}

export default function WindowFrame({ children }: WindowFrameProps) {
    return (
        <div className="w-full max-w-4xl h-[600px] rounded-lg overflow-hidden shadow-2xl bg-black/90 backdrop-blur-xl border border-white/10">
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
        </div>
    );
}
