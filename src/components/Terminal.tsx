'use client';

import React, { useState, useRef, useEffect } from 'react';
import ProjectBrowser from './ProjectBrowser';
import { projects, Project } from '@/data/projectsData';
import { devJokes, devQuotes } from '@/data/funData';
import * as extraCommands from '@/data/commands';

interface HistoryEntry {
    command: string;
    output: string | React.JSX.Element;
}

const COMMANDS = {
    help: () => (
        <div className="space-y-1">
            <div className="text-green-400">Available commands:</div>
            <div className="ml-4 space-y-0.5">
                <div><span className="text-cyan-400">help</span> - Show this help message</div>
                <div><span className="text-cyan-400">about</span> - Learn more about me</div>
                <div><span className="text-cyan-400">neofetch</span> - Display system info (developer stats)</div>
                <div><span className="text-cyan-400">skills</span> - View skills with visual bars</div>
                <div><span className="text-cyan-400">projects</span> - View my projects (interactive)</div>
                <div><span className="text-cyan-400">github</span> - Show GitHub statistics</div>
                <div><span className="text-cyan-400">contact</span> - Get in touch</div>
                <div><span className="text-cyan-400">cd [dir]</span> - Change directory</div>
                <div><span className="text-cyan-400">cd ..</span> - Go to parent directory</div>
                <div><span className="text-cyan-400">pwd</span> - Print working directory</div>
                <div><span className="text-cyan-400">ls</span> - List directory contents</div>
                <div><span className="text-cyan-400">whoami</span> - Display current user</div>
                <div><span className="text-cyan-400">clear</span> - Clear the terminal</div>
                <div><span className="text-cyan-400">repo</span> - View source code</div>
                <div className="text-white/50 mt-2">Fun commands:</div>
                <div><span className="text-cyan-400">matrix</span> - Enter the Matrix</div>
                <div><span className="text-cyan-400">quote</span> - Random inspirational quote</div>
                <div><span className="text-cyan-400">joke</span> - Random developer joke</div>
            </div>
        </div>
    ),


    about: () => (
        <div className="space-y-2">
            <div className="text-green-400">About Me</div>
            <div className="ml-4 space-y-1">
                <div>Hi! I'm a developer passionate about building great experiences.</div>
                <div>I specialize in web development and modern technologies.</div>
                <div>Always learning and exploring new tools.</div>
            </div>
        </div>
    ),

    contact: () => (
        <div className="space-y-2">
            <div className="text-green-400">Contact Information</div>
            <div className="ml-4 space-y-1">
                <div>Email: <span className="text-cyan-400">your.email@example.com</span></div>
                <div>GitHub: <span className="text-cyan-400">github.com/yourusername</span></div>
                <div>LinkedIn: <span className="text-cyan-400">linkedin.com/in/yourprofile</span></div>
            </div>
        </div>
    ),

    whoami: () => <div className="text-white/90">visitor</div>,

    repo: () => (
        <div className="text-white/90">
            Opening repository: <span className="text-cyan-400 underline">github.com/yourusername/portfolio</span>
        </div>
    ),

    neofetch: extraCommands.neofetch,
    skills: extraCommands.skills,
    github: extraCommands.github,
    matrix: extraCommands.matrix,
    quote: extraCommands.quote,
    joke: extraCommands.joke,
};

export default function Terminal() {
    const [history, setHistory] = useState<HistoryEntry[]>([
        {
            command: '',
            output: (
                <div className="space-y-3 mb-4">
                    <pre className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 font-bold text-sm leading-tight">
                        {`██╗   ██╗ █████╗ ██╗  ██╗██╗ █████╗ 
╚██╗ ██╔╝██╔══██╗██║  ██║██║██╔══██╗
 ╚████╔╝ ███████║███████║██║███████║
  ╚██╔╝  ██╔══██║██╔══██║██║██╔══██║
   ██║   ██║  ██║██║  ██║██║██║  ██║
   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═╝`}
                    </pre>
                    <div className="text-white/70">Type <span className="text-cyan-400">help</span> to see available commands.</div>
                </div>
            ),
        },
    ]);
    const [input, setInput] = useState('');
    const [interactiveMode, setInteractiveMode] = useState<'projects' | null>(null);
    const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
    const [commandHistory, setCommandHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [currentDirectory, setCurrentDirectory] = useState('~');
    const inputRef = useRef<HTMLInputElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Auto-scroll to bottom
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [history, interactiveMode]);

    // Keyboard navigation for interactive mode
    useEffect(() => {
        if (!interactiveMode) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (interactiveMode === 'projects') {
                if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedProjectIndex((prev) =>
                        prev > 0 ? prev - 1 : projects.length - 1
                    );
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedProjectIndex((prev) =>
                        prev < projects.length - 1 ? prev + 1 : 0
                    );
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const project = projects[selectedProjectIndex];
                    showProjectDetails(project);
                    setInteractiveMode(null);
                } else if (['1', '2', '3'].includes(e.key)) {
                    e.preventDefault();
                    const index = parseInt(e.key) - 1;
                    if (index < projects.length) {
                        setSelectedProjectIndex(index);
                    }
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [interactiveMode, selectedProjectIndex]);


    const showProjectDetails = (project: Project) => {
        const output = (
            <div className="space-y-3">
                <div className="text-green-400 text-lg">{project.title}</div>
                <div className="text-white/80">{project.description}</div>
                <div>
                    <div className="text-cyan-400 mb-1">Technologies:</div>
                    <div className="ml-4 text-white/70">{project.technologies.join(' • ')}</div>
                </div>
                <div>
                    <div className="text-cyan-400 mb-1">Live Site:</div>
                    <div className="ml-4">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/70 hover:text-cyan-400 underline"
                        >
                            {project.liveUrl}
                        </a>
                    </div>
                </div>
            </div>
        );
        setHistory((prev) => [...prev, { command: '', output }]);
    };

    const handleCommand = (cmd: string) => {
        const trimmedCmd = cmd.trim();
        const lowerCmd = trimmedCmd.toLowerCase();

        // Add to command history if not empty
        if (trimmedCmd) {
            setCommandHistory(prev => [...prev, trimmedCmd]);
            setHistoryIndex(-1);
        }

        if (lowerCmd === 'clear') {
            setHistory([]);
            return;
        }

        if (lowerCmd === 'projects') {
            setInteractiveMode('projects');
            setSelectedProjectIndex(0);
            return;
        }

        // Handle cd command
        if (lowerCmd.startsWith('cd ') || lowerCmd === 'cd') {
            const args = trimmedCmd.split(' ');
            let output: string | React.JSX.Element;

            if (args.length === 1 || args[1] === '~') {
                setCurrentDirectory('~');
                output = '';
            } else if (args[1] === '..') {
                const parts = currentDirectory.split('/');
                if (parts.length > 1 && currentDirectory !== '~') {
                    parts.pop();
                    setCurrentDirectory(parts.join('/') || '~');
                } else {
                    setCurrentDirectory('~');
                }
                output = '';
            } else {
                const newDir = args[1];
                setCurrentDirectory(currentDirectory === '~' ? newDir : `${currentDirectory}/${newDir}`);
                output = '';
            }

            if (output !== '') {
                setHistory((prev) => [...prev, { command: trimmedCmd, output }]);
            }
            return;
        }

        // Handle pwd command
        if (lowerCmd === 'pwd') {
            const output = <div className="text-white/90">{currentDirectory}</div>;
            setHistory((prev) => [...prev, { command: trimmedCmd, output }]);
            return;
        }

        // Handle ls command
        if (lowerCmd === 'ls') {
            const directories = currentDirectory === '~'
                ? ['projects', 'about', 'contact']
                : currentDirectory === 'projects'
                    ? ['engines-transmission', 'icsgv', 'qubais']
                    : [];

            const output = (
                <div className="flex gap-4 text-cyan-400">
                    {directories.map((dir, i) => (
                        <span key={i}>{dir}/</span>
                    ))}
                </div>
            );
            setHistory((prev) => [...prev, { command: trimmedCmd, output }]);
            return;
        }

        let output: string | React.JSX.Element;

        if (lowerCmd === '') {
            output = '';
        } else if (lowerCmd in COMMANDS) {
            output = COMMANDS[lowerCmd as keyof typeof COMMANDS]();
        } else {
            output = (
                <div className="text-red-400">
                    Command not found: {trimmedCmd}. Type <span className="text-cyan-400">help</span> for available commands.
                </div>
            );
        }

        setHistory((prev) => [...prev, { command: trimmedCmd, output }]);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleCommand(input);
        setInput('');
        setHistoryIndex(-1);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistory.length > 0) {
                const newIndex = historyIndex === -1
                    ? commandHistory.length - 1
                    : Math.max(0, historyIndex - 1);
                setHistoryIndex(newIndex);
                setInput(commandHistory[newIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex !== -1) {
                const newIndex = historyIndex + 1;
                if (newIndex >= commandHistory.length) {
                    setHistoryIndex(-1);
                    setInput('');
                } else {
                    setHistoryIndex(newIndex);
                    setInput(commandHistory[newIndex]);
                }
            }
        }
    };

    const focusInput = () => {
        inputRef.current?.focus();
    };

    return (
        <div
            ref={terminalRef}
            onClick={focusInput}
            className="h-full bg-[#1e1e1e] p-4 overflow-y-auto font-mono text-sm cursor-text"
        >
            {/* History */}
            {history.map((entry, index) => (
                <div key={index} className="mb-3">
                    {entry.command && (
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-green-400">➜</span>
                            <span className="text-cyan-400">{currentDirectory}</span>
                            <span className="text-white/90">{entry.command}</span>
                        </div>
                    )}
                    {entry.output && <div className="text-white/80">{entry.output}</div>}
                </div>
            ))}

            {/* Interactive Mode */}
            {interactiveMode === 'projects' && (
                <div className="mb-3">
                    <ProjectBrowser
                        projects={projects}
                        selectedIndex={selectedProjectIndex}
                        onSelect={setSelectedProjectIndex}
                        onViewDetails={showProjectDetails}
                        onExit={() => setInteractiveMode(null)}
                    />
                </div>
            )}

            {/* Input Line - Hidden in interactive mode */}
            {!interactiveMode && (
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <span className="text-green-400">➜</span>
                    <span className="text-cyan-400">{currentDirectory}</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 bg-transparent outline-none text-white/90 caret-white"
                        autoFocus
                        spellCheck={false}
                    />
                </form>
            )}
        </div>
    );
}
