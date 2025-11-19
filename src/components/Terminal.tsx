'use client';

import React, { useState, useRef, useEffect } from 'react';
import ProjectBrowser from './ProjectBrowser';
import { projects, Project } from '@/data/projectsData';
import { devJokes, devQuotes } from '@/data/funData';
import * as extraCommands from '@/data/commands';
import { certifications, experience } from '@/data/extraCommands';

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
                <div><span className="text-cyan-400">experience</span> - View work experience</div>
                <div><span className="text-cyan-400">certifications</span> - View certifications & courses</div>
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
                <div><span className="text-cyan-400">quote</span> - Random inspirational quote</div>
                <div><span className="text-cyan-400">joke</span> - Random developer joke</div>
            </div>
        </div>
    ),


    about: () => (
        <div className="space-y-2">
            <div className="text-green-400">About Yahia Alhejoj</div>
            <div className="ml-4 space-y-1">
                <div>4+ years of professional experience in software development with a strong focus on JavaScript and TypeScript.</div>
                <div>Proficient in React and React Native for creating responsive, user-focused interfaces, including cross-platform/web via Expo and React Native Web.</div>
                <div>Experienced with the full full-stack ecosystem: frontend + APIs + databases + deployment infrastructure + monitoring.</div>
                <div>Led migration of multiple websites from WordPress to modern stacks using React with Vite and Expo Web, significantly improving performance, security, and scalability.</div>
                <div>Entry-to-Medium-level DevOps and Cloud expertise with AWS, Google Cloud Platform, and Azure.</div>
                <div className="mt-2 text-cyan-400">Specialties:</div>
                <div className="ml-4">Full-stack development, Cloud architecture, DevOps practices, Performance optimization</div>
            </div>
        </div>
    ),

    contact: () => (
        <div className="space-y-2">
            <div className="text-green-400">Contact Information</div>
            <div className="ml-4 space-y-1">
                <div>Email: <span className="text-cyan-400">Yahiaalhejoj@yahoo.com</span></div>
                <div>Phone: <span className="text-cyan-400">(424) 205-9772</span></div>
                <div>LinkedIn: <a href="http://www.linkedin.com/in/yahiaalhejoj" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline hover:text-cyan-300">linkedin.com/in/yahiaalhejoj</a></div>
                <div>GitHub: <span className="text-cyan-400">https://github.com/Yahia89</span></div>
            </div>
        </div>
    ),

    whoami: () => <div className="text-white/90">visitor</div>,

    repo: () => (
        <div className="text-white/90">
            Opening repository: <a href="https://github.com/Yahia89/techdevprime" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline hover:text-cyan-300">github.com/yahiaalhejoj/techdevprime</a>
        </div>
    ),

    neofetch: extraCommands.neofetch,
    skills: extraCommands.skills,
    experience: experience,
    certifications: certifications,
    github: extraCommands.github,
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
                    <div className="text-white/70">Welcome to my terminal! i hope you like it.</div>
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
    const [currentTime, setCurrentTime] = useState('');
    const [autocompleteSuggestion, setAutocompleteSuggestion] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);

    // Update time every second
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            setCurrentTime(`${hours}:${minutes}:${seconds}`);
        };

        updateTime(); // Set initial time
        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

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
                } else if (['1', '2', '3', '4', '5', '6', '7'].includes(e.key)) {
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

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInput(value);

        // Find autocomplete suggestion
        if (value.length > 0) {
            const allCommands = Object.keys(COMMANDS).concat(['projects', 'cd', 'ls', 'clear']);
            // Sort by length (longer first) to prioritize 'projects' over 'pwd'
            const matches = allCommands
                .filter(cmd => cmd.startsWith(value.toLowerCase()) && cmd !== value.toLowerCase())
                .sort((a, b) => b.length - a.length);
            setAutocompleteSuggestion(matches[0] || '');
        } else {
            setAutocompleteSuggestion('');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleCommand(input);
        setInput('');
        setAutocompleteSuggestion('');
        setHistoryIndex(-1);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        // Handle Tab for autocomplete
        if (e.key === 'Tab' && autocompleteSuggestion) {
            e.preventDefault();
            setInput(autocompleteSuggestion);
            setAutocompleteSuggestion('');
            return;
        }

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
            className="terminal-content h-full bg-[#1e1e1e] p-4 overflow-y-auto font-mono text-sm cursor-text"
        >
            {/* History */}
            {history.map((entry, index) => (
                <div key={index} className="mb-3">
                    {entry.command && (
                        <div className="flex items-center gap-1 mb-1">
                            <span className="text-green-400">➜</span>
                            <span className="text-cyan-400">root@{currentTime}:{currentDirectory}</span>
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
                <form onSubmit={handleSubmit} className="flex items-center gap-1">
                    <span className="text-green-400">➜</span>
                    <span className="text-cyan-400">root@{currentTime}:{currentDirectory}</span>
                    <div className="relative flex-1">
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                            className="w-full bg-transparent outline-none text-white/90 caret-white relative z-10"
                            autoFocus
                            spellCheck={false}
                        />
                        {/* Autocomplete suggestion overlay */}
                        {autocompleteSuggestion && (
                            <div className="absolute top-0 left-0 pointer-events-none text-white/30">
                                {input}
                                <span className="text-white/30">{autocompleteSuggestion.slice(input.length)}</span>
                            </div>
                        )}
                    </div>
                </form>
            )}
        </div>
    );
}
