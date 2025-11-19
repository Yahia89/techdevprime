export interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    liveUrl: string;
}

export const projects: Project[] = [
    {
        id: 'enginesandtransmission',
        title: 'EnginesAndTransmission.com',
        description:
            'Full-stack automotive marketplace built with Next.js 15, TanStack Query, TypeScript, and Supabase (Auth, Database, Edge Functions). Designed and implemented scalable architecture, authentication flows, and dynamic search/filter features tailored for engines, transmissions, and parts listings.',
        technologies: ['Next.js 15', 'React', 'TypeScript', 'TanStack Query', 'Supabase', 'Tailwind CSS'],
        liveUrl: 'https://enginesandtransmission.com',
    },
    {
        id: 'haircuts-ai',
        title: 'Haircuts AI (iOS App)',
        description:
            'AI-driven virtual hairstyle app built with React Native (ejected Expo), TypeScript, Supabase, and Replicate AI models for realistic haircut and color transformations. Includes authentication, database syncing, and payment flows with RevenueCat-powered in-app purchases and optimized CDN delivery for fast results.',
        technologies: [
            'React Native',
            'Expo (ejected)',
            'TypeScript',
            'Supabase',
            'Replicate AI',
            'RevenueCat',
        ],
        liveUrl: '',
    },
    {
        id: 'textify-find-in-text',
        title: 'Textify – Find in Text (iOS App)',
        description:
            'Text recognition and search utility built in a React Native/Expo (ejected) environment using Google Vision API and Firebase Native SDK (Auth, Realtime Database). Focused on performance and user experience for fast text scanning, storage, and retrieval.',
        technologies: [
            'React Native',
            'Expo (ejected)',
            'Google Vision API',
            'Firebase Native SDK',
            'Firebase Realtime Database',
            'Firebase Auth',
        ],
        liveUrl: '',
    },
    {
        id: 'icsgv',
        title: 'ICSGV.com',
        description:
            'Modernized ICSGV.com by migrating from WordPress on Hostinger to a React + Vite implementation, significantly improving performance, security, and maintainability. Implemented CI/CD with GitHub Actions, secure SSH deployments, and SEO-focused architecture to support community engagement and accessibility.',
        technologies: [
            'React',
            'Vite',
            'TypeScript',
            'Tailwind CSS',
            'Node.js',
            'Supabase',
            'Firebase',
            'GitHub Actions',
            'Hostinger',
        ],
        liveUrl: 'https://icsgv.com',
    },
    {
        id: 'aiemr-aghlab',
        title: 'AiEMR (aghlab.com)',
        description:
            'Medical documentation SaaS platform where aghlab.com was migrated from AWS to Azure, with a clean React/Vite front end and secure DevOps practices. Implemented structured GitHub workflows, staging environment, SSH-based deployments with HTTPS/SSL via CertBot, and GPT-4.1-nano integration while improving performance, security, and maintainability.',
        technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Azure', 'Ubuntu'],
        liveUrl: 'https://aghlab.com',
    },
    {
        id: 'kbci-pro',
        title: 'kbci.pro',
        description:
            'Freelance business website migrated from a legacy setup to a modern React/Vite build. Implemented responsive UI, SEO optimization, and client-ready hosting solutions for a performant and maintainable online presence.',
        technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Hostinger'],
        liveUrl: 'https://kbci.pro',
    },
    {
        id: 'bostany-design',
        title: 'Bostany Design',
        description:
            'Freelance React/Vite website designed and deployed to replace a legacy implementation. Focused on clean, responsive design, SEO optimization, and a scalable architecture suitable for long-term maintenance and future enhancements.',
        technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
        liveUrl: 'https://www.bostanydesign.com/',
    },
];
