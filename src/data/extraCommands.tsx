import React from 'react';

export const certifications = () => (
    <div className="space-y-2">
        <div className="text-green-400">Certifications & Courses</div>
        <div className="ml-4 space-y-1">
            <div className="text-cyan-400">CodeWithMosh:</div>
            <div className="ml-4 space-y-0.5 text-sm">
                <div>✓ Complete SQL Mastery</div>
                <div>✓ Mastering React</div>
                <div>✓ Ultimate JavaScript</div>
                <div>✓ React Native Mastery</div>
                <div>✓ Next.js Course</div>
                <div>✓ OOB</div>
            </div>
        </div>
    </div>
);

export const experience = () => (
    <div className="space-y-2">
        <div className="text-green-400">Professional Experience</div>
        <div className="ml-4 space-y-6 text-sm">
            {/* AiEMR / aghlab.com */}
            <div className="space-y-1">
                <div className="text-cyan-400">
                    AiEMR&nbsp;
                    <span className="text-white/70">(aghlab.com), Cypress, CA — Oct 2025 (Contracted)</span>
                </div>
                <div className="text-white/70">
                    Project Manager / DevOps / Lead Software Developer — medical documentation SaaS
                </div>

                <div className="mt-1 font-semibold text-white">Responsibilities:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• Led the migration of aghlab.com from AWS to Azure, significantly improving site performance, security, and maintainability.</div>
                    <div>• Designed a clean, scalable front-end architecture using React/Vite, reducing page load times and eliminating plugin dependencies that previously slowed the site.</div>
                    <div>• Implemented version control workflows in GitHub, setting up a structured branching strategy to make the project seamless for future developers to maintain or extend.</div>
                    <div>• Created a staging environment for testing (sta.aghlab.com).</div>
                    <div>• Configured secure SSH-based deployments for smooth hosting on Azure and integrated HTTPS/SSL to protect user data and communications using CertBot.</div>
                    <div>• Enhanced DevOps practices to make things smooth for other team members who will be joining.</div>
                    <div>• Acted as the sole developer and maintainer, taking ownership of architecture, implementation, deployment, and ongoing updates while making the system simple enough for handoff.</div>
                    <div>• Used gpt-4.1-nano as the AI engine, tuned to match product needs.</div>
                </div>

                <div className="mt-1 font-semibold text-white">Achievements:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• Applied good HIPPA compliance practices.</div>
                    <div>• Lowered API call costs by ensuring there were no redundant or unnecessary calls, including accidental button clicks.</div>
                    <div>• Isolated the production environment from the staging environment to avoid downtime.</div>
                    <div>• Ensured requests and responses were encrypted at rest.</div>
                </div>

                <div className="mt-1 text-xs text-white/60">
                    Environment: React, Vite, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Node.js,
                    MongoDB, Ubuntu 24 server.
                </div>
            </div>

            {/* ICSGV.com */}
            <div className="space-y-1">
                <div className="text-cyan-400">
                    ICSGV.com&nbsp;
                    <span className="text-white/70">
                        , Rowland Heights, CA — Nov 2021 – Present
                    </span>
                </div>
                <div className="text-white/70">
                    Lead Software Developer &amp; IT Tech Support (3 websites for one center)
                </div>

                <div className="mt-1 font-semibold text-white">Responsibilities:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• Led the migration of ICSGV.com from a WordPress site hosted on Hostinger to a modern React + Vite implementation, significantly improving site performance, security, and maintainability.</div>
                    <div>• Designed a clean, scalable front-end architecture using React/Vite, reducing page load times and eliminating plugin dependencies that previously slowed the site.</div>
                    <div>• Implemented version control workflows in GitHub, setting up a structured branching strategy to make the project seamless for future developers to maintain or extend.</div>
                    <div>• Established CI/CD pipelines using GitHub Actions to automate testing and deployment to production, reducing manual errors and ensuring consistent releases.</div>
                    <div>• Configured secure SSH-based deployments for smooth hosting on Hostinger and integrated HTTPS/SSL to protect user data and communications.</div>
                    <div>• Enhanced DevOps practices with medium-level exposure to AWS (EC2 for testing, S3 for asset storage, CloudWatch for monitoring) and GCP (Cloud Run &amp; Firebase Hosting) for comparison and backup deployment options.</div>
                    <div>• Acted as the sole developer and maintainer, taking ownership of architecture, implementation, deployment, and ongoing updates while making the system simple enough for handoff.</div>
                    <div>• Delivered a modernized site that improved SEO rankings, boosted community engagement, and supported ICSGV’s mission of accessibility and outreach.</div>
                </div>

                <div className="mt-1 font-semibold text-white">Achievements:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• Successfully transformed ICSGV.com from a legacy WordPress site into a modern React + Vite application, delivering faster load times and a significantly improved user experience.</div>
                    <div>• Eliminated recurring plugin-related vulnerabilities, strengthening overall site security and stability.</div>
                    <div>• Optimized the architecture and codebase for long-term maintainability, making it seamless for other developers to join and contribute through structured GitHub version control.</div>
                    <div>• Leveraged CI/CD with GitHub Actions to streamline deployments and minimize downtime, while introducing secure SSH-based hosting practices to ensure reliability.</div>
                    <div>• Improved SEO rankings and accessibility, which enhanced community engagement and allowed the center to better serve its members with a professional, scalable, and future-proof platform.</div>
                </div>

                <div className="mt-1 text-xs text-white/60">
                    Environment: React, Vite, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Node.js,
                    Supabase (Auth/Database), Firebase (Firestore, Hosting), Git, GitHub (Version Control &amp; Actions
                    for CI/CD), Hostinger (self-hosting with SSH deployments, SSL), Vercel (Next.js testing &amp;
                    deployment), AWS (EC2, S3, CloudFront, CloudWatch), Google Cloud Platform (Cloud Run, Firebase
                    Hosting, Firestore), Docker (containerization for testing), Linux/macOS/Windows environments, Bash
                    scripting, Agile/Scrum methodologies.
                </div>
            </div>

            {/* Mercy House Living Centers */}
            <div className="space-y-1">
                <div className="text-cyan-400">
                    Mercy House Living Centers, Ontario, CA 91746 — Sep 2017 – Oct 2023
                </div>
                <div className="text-white/70">
                    Property Manager (on-site)
                </div>

                <div className="mt-1 font-semibold text-white">Responsibilities:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• Oversaw day-to-day operations of a residential property within a permanent supportive housing program, ensuring a safe, clean, and welcoming environment for all residents.</div>
                    <div>• Coordinated and supervised maintenance and repair activities, including scheduling contractors, inspecting work, and addressing urgent facility issues.</div>
                    <div>• Acted as the primary liaison between residents, community partners, emergency responders, and local city officials to ensure smooth communication and crisis response.</div>
                    <div>• Supported vulnerable populations, including disabled residents and formerly homeless individuals, by addressing housing concerns and connecting them to appropriate resources.</div>
                    <div>• Administered resident move-ins, lease compliance, and property records to ensure adherence to organizational and housing program requirements.</div>
                    <div>• Monitored safety protocols, enforced community rules, and de-escalated conflicts to maintain a stable living environment.</div>
                    <div>• Collaborated with Mercy House leadership and case management staff to deliver wraparound support services tailored to residents’ needs.</div>
                    <div>• Contributed to organizational goals by participating in outreach and engagement efforts, enhancing Mercy House’s reputation in the local community.</div>
                </div>

                <div className="mt-1 font-semibold text-white">Achievements:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• Recognized in a local newspaper for rapid and effective response during the COVID-19 crisis, successfully coordinating emergency housing for vulnerable populations.</div>
                    <div>• Improved property safety and resident satisfaction by streamlining maintenance workflows and building strong partnerships with local service providers and city officials.</div>
                    <div>• Provided direct support to disabled and formerly homeless residents, ensuring their housing stability and access to vital resources.</div>
                    <div>• Established a reputation as a reliable point of contact for crisis management, demonstrating strong problem-solving, communication, and leadership skills in high-pressure environments.</div>
                    <div>• Contributed to the long-term success of Mercy House’s supportive housing program by maintaining a safe, organized, and welcoming community environment.</div>
                </div>
            </div>

            {/* Freelance & Personal Projects */}
            <div className="space-y-1">
                <div className="text-cyan-400">Freelance Work &amp; Personal Projects</div>

                <div className="mt-1 font-semibold text-white">Responsibilities:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• <span className="font-semibold">EnginesAndTransmission.com:</span> Led development of a full-stack automotive marketplace using Next.js 15, TanStack Query, TypeScript, and Supabase (Auth, Database, Edge Functions). Designed and implemented scalable architecture, authentication flows, and dynamic search/filter features tailored for engines, transmissions, and parts listings.</div>
                    <div>• <span className="font-semibold">Haircuts AI (iOS App):</span> Built and published an AI-driven virtual hairstyle app using React Native (ejected Expo), TypeScript, Supabase, and Replicate AI models for realistic haircut and color transformations. Integrated authentication, database syncing, and payment features, with RevenueCat for in-app purchases.</div>
                    <div>• <span className="font-semibold">Textify – Find in Text (iOS App):</span> Developed a text recognition and search utility using Google Vision API in a React Native/Expo (ejected) environment with Firebase Native SDK for Firebase Realtime Database and authentication, focusing on performance and fast text scanning and retrieval.</div>
                    <div>• Utilized Docker throughout projects for containerized development and testing, ensuring consistent environments across teams and deployments.</div>
                    <div>• <span className="font-semibold">Freelance Projects (React/Vite):</span> Designed and deployed business websites such as kbci.pro and Bostany Design, migrating them from legacy setups to modern, performant React/Vite builds. Implemented responsive UIs, SEO optimization, and client-ready hosting solutions.</div>
                    <div>• Owned the end-to-end development lifecycle—requirements gathering, design, implementation, deployment, and maintenance—for all projects, ensuring code quality, scalability, and handoff readiness.</div>
                </div>

                <div className="mt-1 font-semibold text-white">Achievements:</div>
                <div className="ml-4 space-y-0.5">
                    <div>• Successfully launched multiple full-stack applications and mobile apps with growing user bases, showcasing versatility across industries and technologies.</div>
                    <div>• <span className="font-semibold">EnginesAndTransmission.com:</span> Delivered a production-ready marketplace with authentication, database-backed listings, and modern search capabilities, positioning it as a scalable platform for automotive parts.</div>
                    <div>• <span className="font-semibold">Haircuts AI:</span> Published on the App Store, offering 100+ hairstyle and color transformations powered by AI, with optimized CDN delivery for fast results and positive user adoption.</div>
                    <div>• <span className="font-semibold">Textify:</span> Built a lightweight, practical text recognition app with real-time capabilities, providing everyday utility and showcasing strong integration with Firebase.</div>
                    <div>• <span className="font-semibold">Freelance Websites:</span> Modernized client websites with React/Vite, improving performance, SEO, and maintainability while enhancing brand presence through clean, responsive design and scalable architectures.</div>
                    <div>• Across all projects, implemented GitHub version control to streamline collaboration and future maintenance.</div>
                </div>

                <div className="mt-1 text-xs text-white/60">
                    Environment: Next.js 15, TanStack Query, React, React Native (Expo/ejected), Vite, TypeScript, JavaScript
                    (ES6+), Supabase (Auth, Database, Functions), Firebase Native SDK (Auth, Realtime Database), Replicate AI,
                    Cloudinary, Docker, Git, GitHub Actions (CI/CD), Hostinger, Vercel, AWS (EC2, S3, CloudFront), GCP (Cloud Run,
                    Firebase Hosting), Tailwind CSS, HTML5, CSS3, Agile/Scrum workflows.
                </div>
            </div>
        </div>
    </div>
);
