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
            <div><span className="text-cyan-400">OS:</span> Full-Stack Developer</div>
            <div><span className="text-cyan-400">Host:</span> Lead Software Developer & DevOps</div>
            <div><span className="text-cyan-400">Kernel:</span> JavaScript/TypeScript Specialist</div>
            <div><span className="text-cyan-400">Uptime:</span> 4+ years professional experience</div>
            <div><span className="text-cyan-400">Packages:</span> 6+ production apps (3 websites, 2 iOS apps, 1 SaaS)</div>
            <div><span className="text-cyan-400">Shell:</span> React, React Native, Next.js, Node.js</div>
            <div><span className="text-cyan-400">DE:</span> VS Code, Xcode, Docker</div>
            <div><span className="text-cyan-400">Cloud:</span> AWS, GCP, Azure</div>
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
                <span className="text-cyan-400 w-40 inline-block">React/Next.js</span>
                <span className="text-green-500">███████████████████</span>
                <span className="text-white/30">█</span>
                <span className="text-white/50"> 95%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-40 inline-block">TypeScript/JavaScript</span>
                <span className="text-green-500">███████████████████</span>
                <span className="text-white/30">█</span>
                <span className="text-white/50"> 95%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-40 inline-block">React Native/Expo</span>
                <span className="text-green-500">██████████████████</span>
                <span className="text-white/30">██</span>
                <span className="text-white/50"> 90%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-40 inline-block">Node.js/Express</span>
                <span className="text-green-500">█████████████████</span>
                <span className="text-white/30">███</span>
                <span className="text-white/50"> 85%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-40 inline-block">AWS/GCP/Azure</span>
                <span className="text-green-500">████████████████</span>
                <span className="text-white/30">████</span>
                <span className="text-white/50"> 80%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-40 inline-block">Firebase/Supabase</span>
                <span className="text-green-500">██████████████████</span>
                <span className="text-white/30">██</span>
                <span className="text-white/50"> 90%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-40 inline-block">Docker/CI-CD</span>
                <span className="text-green-500">███████████████</span>
                <span className="text-white/30">█████</span>
                <span className="text-white/50"> 75%</span>
            </div>
            <div>
                <span className="text-cyan-400 w-40 inline-block">SQL/MongoDB</span>
                <span className="text-green-500">████████████████</span>
                <span className="text-white/30">████</span>
                <span className="text-white/50"> 80%</span>
            </div>
        </div>
        <div className="mt-3 text-white/70">
            <div className="text-cyan-400 mb-1">Also proficient in:</div>
            <div className="ml-4 text-sm">Tailwind CSS, Vite, Git/GitHub, Linux, Terraform, Nginx, Python</div>
        </div>
    </div>
);

export const github = () => (
    <div className="space-y-2">
        <div className="text-green-400">GitHub Statistics</div>
        <div className="ml-4 space-y-1">
            <div>Profile: <a href="https://github.com/yahiaalhejoj" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline hover:text-cyan-300">@yahiaalhejoj</a></div>
            <div>Public Repositories: <span className="text-cyan-400">10+</span></div>
            <div>Production Apps: <span className="text-cyan-400">6+ (3 websites, 2 iOS apps, 1 SaaS)</span></div>
            <div>Total Commits (2024): <span className="text-cyan-400">1000+</span></div>
            <div>Years Active: <span className="text-cyan-400">4+ years</span></div>
            <div className="mt-2 text-white/70">Most Used Languages:</div>
            <div className="ml-4">
                <span className="text-blue-400">TypeScript</span> ██████████ 45%
            </div>
            <div className="ml-4">
                <span className="text-yellow-400">JavaScript</span> ████████ 35%
            </div>
            <div className="ml-4">
                <span className="text-green-400">CSS/HTML</span> ████ 15%
            </div>
            <div className="ml-4">
                <span className="text-purple-400">Python</span> █ 5%
            </div>
            <div className="mt-2 text-white/70">Notable Projects:</div>
            <div className="ml-4 text-sm">
                <div>• EnginesAndTransmission.com - Next.js 15 marketplace</div>
                <div>• ICSGV.com - React/Vite community platform</div>
                <div>• Haircuts AI - React Native iOS app (App Store)</div>
            </div>
        </div>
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
