export interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    liveUrl: string;
}

export const projects: Project[] = [
    {
        id: 'engines-transmission',
        title: 'Engines & Transmission',
        description: 'A comprehensive e-commerce platform specializing in automotive engines and transmission parts. Features advanced search capabilities, detailed product catalogs, and streamlined checkout process.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
        liveUrl: 'https://enginesandtransmission.com',
    },
    {
        id: 'icsgv',
        title: 'ICSGV',
        description: 'A comprehensive platform for the Islamic Center of South Gate Valley, featuring event management, community announcements, and member engagement tools.',
        technologies: ['React', 'Firebase', 'TypeScript', 'Tailwind CSS'],
        liveUrl: 'https://icsgv.com',
    },
    {
        id: 'qubais',
        title: 'Qubais',
        description: 'An educational platform dedicated to Islamic studies, featuring interactive courses, progress tracking, and multilingual content delivery.',
        technologies: ['Vue.js', 'Laravel', 'MySQL', 'Redis', 'Docker'],
        liveUrl: 'https://www.qubais.org',
    },
];
