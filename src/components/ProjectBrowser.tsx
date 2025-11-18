import React from 'react';
import { Project } from '@/data/projectsData';

interface ProjectBrowserProps {
    projects: Project[];
    selectedIndex: number;
    onSelect: (index: number) => void;
    onViewDetails: (project: Project) => void;
    onExit: () => void;
}

export default function ProjectBrowser({
    projects,
    selectedIndex,
}: ProjectBrowserProps) {
    return (
        <div className="space-y-3">
            <div className="text-green-400 mb-3">Projects Portfolio</div>

            {/* Project List */}
            <div className="space-y-2">
                {projects.map((project, index) => (
                    <div
                        key={project.id}
                        className={`flex items-start gap-3 p-2 rounded transition-colors ${index === selectedIndex
                            ? 'bg-white/10 border-l-2 border-cyan-400'
                            : 'border-l-2 border-transparent'
                            }`}
                    >
                        <span className="text-cyan-400 font-bold min-w-[20px]">
                            {index === selectedIndex ? '→' : ' '} {index + 1}.
                        </span>
                        <div className="flex-1">
                            <div className={`font-semibold ${index === selectedIndex ? 'text-cyan-400' : 'text-white/90'}`}>
                                {project.title}
                            </div>
                            <div className="text-white/60 text-sm mt-1">
                                {project.technologies.join(' • ')}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Instructions */}
            <div className="mt-4 pt-3 border-t border-white/10 text-white/50 text-sm space-y-1">
                <div>↑/↓ Navigate • Enter View Details • 1-3 Jump to Project</div>
            </div>
        </div>
    );
}
