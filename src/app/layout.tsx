import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yahia Al-Hejoj | Interactive Terminal Portfolio - Full Stack Developer",
  description: "Experience my portfolio through an interactive browser terminal. Full-stack developer with 4+ years of experience in React, Next.js, React Native, Node.js, and cloud technologies. Explore projects, skills, and experience through command-line interface.",

  keywords: [
    // Core Skills
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "React Native Developer",
    "TypeScript Developer",
    "JavaScript Developer",
    "Node.js Developer",

    // Terminal/Portfolio
    "Interactive Terminal Portfolio",
    "Browser Terminal",
    "Command Line Portfolio",
    "Terminal in Browser",
    "CLI Portfolio",
    "Developer Terminal",
    "Interactive Resume",

    // Technologies
    "React",
    "Next.js 15",
    "React Native",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Firebase",
    "Supabase",
    "AWS",
    "GCP",
    "Azure",
    "Docker",
    "DevOps",

    // Location & Name
    "Yahia Al-Hejoj",
    "Yahia Alhejoj",
    "Software Engineer",
    "Web Developer",
    "Mobile Developer",
    "Los Angeles Developer",
    "California Developer",
  ],

  authors: [{ name: "Yahia Al-Hejoj" }],
  creator: "Yahia Al-Hejoj",
  publisher: "Yahia Al-Hejoj",

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://techdevprime.com",
    siteName: "Yahia Al-Hejoj Portfolio",
    title: "Yahia Al-Hejoj | Interactive Terminal Portfolio - Full Stack Developer",
    description: "Explore my portfolio through an interactive browser terminal. 4+ years of full-stack development experience with React, Next.js, React Native, and cloud technologies.",
    images: [
      {
        url: "/og-image.png", // You'll need to create this
        width: 1200,
        height: 630,
        alt: "Yahia Al-Hejoj - Interactive Terminal Portfolio",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Yahia Al-Hejoj | Interactive Terminal Portfolio",
    description: "Experience my portfolio through an interactive browser terminal. Full-stack developer specializing in React, Next.js, and React Native.",
    images: ["/twitter-image.png"], // You'll need to create this
    creator: "@Yahiaxb", // Update with your actual Twitter handle if you have one
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Verification (add these when you set up Google Search Console, etc.)
  // verification: {
  //   google: "your-google-verification-code",
  //   yandex: "your-yandex-verification-code",
  // },

  // Additional metadata
  category: "technology",
  classification: "Portfolio",

  // Alternate languages (if you add translations later)
  // alternates: {
  //   canonical: "https://techdevprime.com",
  //   languages: {
  //     'en-US': 'https://techdevprime.com',
  //   },
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
