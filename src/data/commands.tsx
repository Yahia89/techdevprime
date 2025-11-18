import React from 'react';
import { devJokes, devQuotes } from './funData';

export const neofetch = () => (
    <div className="flex gap-8">
        <pre className="text-cyan-400 text-xs leading-tight">
            {`    .--.\n   |o_o |\n   |:_/ |\n  //   \\ \\\n (|     | )\n/'\\_   _/\`\\\n\\___)=(___/`}
        </pre>
        <div className="space-y-0.5 text-sm">
            <div><span className="text-cyan-400">yahia</span><span className="text-white/50">@</span><span className="text-cyan-400">portfolio</span></div>
            <div className="text-white/50">-------------------</div>
            <div><span className="text-cyan-400">OS:</span> Human OS</div>
            <div><span className="text-cyan-400">Host:</span> Full Stack Developer</div>
            <div><span className="text-cyan-400">Kernel:</span> Problem Solver</div>
            <div><span className="text-cyan-400">Uptime:</span> 5+ years coding</div>
            <div><span className="text-cyan-400">Packages:</span> 3 live projects</div>
            <div><span className="text-cyan-400">Shell:</span> TypeScript, React, Node.js</div>
            <div><span className="text-cyan-400">Resolution:</span> Pixel Perfect</div>
            <div><span className="text-cyan-400">Theme:</span> Dark Mode Enthusiast</div>
            <div className="mt-2">
                <span className="bg-black text-black">███</span>
                <span className="bg-red-500 text-red-500">███</span>
                <span className="bg-green-500 text-green-500">███</span>
                <span className="bg-yellow-500 text-yellow-500">███</span>
                <span className="bg-blue-500 text-blue-500">███</span>
                <span className="bg-purple-500 text-purple-500">███</span>
                <span className="bg-cyan-500 text-cyan-500">███</span>
                <span className="bg-white text-white">███</span>
            </div>
        </div>
    </div>
);

export const skills = () => (
    <div className="space-y-2">
        <div className="text-green-400">Technical Skills</div>
        <div className="ml-4 space-y-1 font-mono text-sm">
            <div>
                <span className="text-cyan-400 w-32 inline-block">React/Next.js</span>
                <span className="text-green-500">████████████████████</span>
                <span className="text-white/50"> 95%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-32 inline-block">TypeScript</span>
                <span className="text-green-500">██████████████████</span>
                <span className="text-white/30">██</span>
                <span className="text-white/50"> 90%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-32 inline-block">Node.js</span>
                <span className="text-green-500">█████████████████</span>
                <span className="text-white/30">███</span>
                <span className="text-white/50"> 85%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-32 inline-block">Firebase</span>
                <span className="text-green-500">████████████████</span>
                <span className="text-white/30">████</span>
                <span className="text-white/50"> 80%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-32 inline-block">MongoDB</span>
                <span className="text-green-500">███████████████</span>
                <span className="text-white/30">█████</span>
                <span className="text-white/50"> 75%</span>
            </div>
        </div>
    </div>
);

export const github = () => (
    <div className="space-y-2">
        <div className="text-green-400">GitHub Statistics</div>
        <div className="ml-4 space-y-1">
            <div>Total Repositories: <span className="text-cyan-400">15+</span></div>
            <div>Total Stars: <span className="text-cyan-400">50+</span></div>
            <div>Total Commits (2024): <span className="text-cyan-400">500+</span></div>
            <div>Longest Streak: <span className="text-cyan-400">30 days</span></div>
            <div className="mt-2 text-white/70">Most Used Languages:</div>
            <div className="ml-4">
                <span className="text-blue-400">TypeScript</span> ████████ 40%
            </div>
            <div className="ml-4">
                <span className="text-yellow-400">JavaScript</span> ██████ 30%
            </div>
            <div className="ml-4">
                <span className="text-green-400">CSS</span> ████ 20%
            </div>
        </div>
    </div>
);

export const matrix = () => (
    <div className="text-green-500 font-mono">
        <div className="animate-pulse">01001101 01100001 01110100 01110010 01101001 01111000</div>
        <div className="text-white/70 mt-2">Wake up, Neo... The Matrix has you...</div>
        <div className="text-cyan-400 mt-1">Follow the white rabbit.</div>
    </div>
);

export const quote = () => {
    const randomQuote = devQuotes[Math.floor(Math.random() * devQuotes.length)];
    return (
        <div className="space-y-2">
            <div className="text-white/90 italic">"{randomQuote.text}"</div>
            <div className="text-cyan-400 text-right">- {randomQuote.author}</div>
        </div>
    );
};

export const joke = () => {
    const randomJoke = devJokes[Math.floor(Math.random() * devJokes.length)];
    return <div className="text-yellow-400">{randomJoke}</div>;
};
