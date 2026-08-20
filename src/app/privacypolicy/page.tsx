"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

export default function PrivacyPolicy() {
  const [activeTab, setActiveTab] = useState<
    "mazify" | "haircuts-ai" | "link-o"
  >("mazify");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (
        hash === "#haircuts-ai" ||
        hash === "#haircuts" ||
        hash === "#haircuts_ai"
      ) {
        setActiveTab("haircuts-ai");
      } else if (
        hash === "#link-o" ||
        hash === "#linko" ||
        hash === "#link_o"
      ) {
        setActiveTab("link-o");
      } else if (hash === "#mazify") {
        setActiveTab("mazify");
      }
    };

    // Initialize on mount
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const selectTab = (tab: "mazify" | "haircuts-ai" | "link-o") => {
    setActiveTab(tab);
    window.history.pushState(null, "", `#${tab}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white overflow-x-hidden relative font-sans">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent -z-10 pointer-events-none" />

      {/* Navigation */}
      <nav className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-mono text-sm tracking-tight text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
          >
            <span className="text-indigo-500 font-bold group-hover:translate-x-[-2px] transition-transform">
              ←
            </span>
            techdevprime.com
          </Link>
          <span className="text-xs text-slate-500 font-mono uppercase tracking-widest">
            Privacy Portal
          </span>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Hero Section */}
        <header className="mb-16 text-center md:text-left max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">
            Trust &amp; Transparency
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-3 mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Application Privacy Policies
          </h1>
          <p className="text-slate-400 leading-relaxed text-base md:text-lg">
            We build products that respect your space. Clear, simple, and honest
            terms for each of our applications.
          </p>
        </header>

        {/* Tab Controls */}
        <div className="flex p-1 bg-slate-900/60 border border-slate-800/80 rounded-xl mb-12 max-w-lg backdrop-blur-sm">
          <button
            onClick={() => selectTab("mazify")}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3 px-3 sm:px-4 rounded-lg text-sm font-medium transition-all duration-300 relative cursor-pointer ${
              activeTab === "mazify"
                ? "text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "mazify" && (
              <motion.div
                layoutId="activeTabGlow"
                className="absolute inset-0 bg-slate-800 rounded-lg -z-10 border border-slate-700/50"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <img
              src="/mazify-icon.png"
              alt="Mazify icon"
              className="w-5 h-5 rounded-md object-cover shadow-sm border border-slate-700/30"
            />
            Mazify
          </button>
          <button
            onClick={() => selectTab("haircuts-ai")}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3 px-3 sm:px-4 rounded-lg text-sm font-medium transition-all duration-300 relative cursor-pointer ${
              activeTab === "haircuts-ai"
                ? "text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "haircuts-ai" && (
              <motion.div
                layoutId="activeTabGlow"
                className="absolute inset-0 bg-slate-800 rounded-lg -z-10 border border-slate-700/50"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <img
              src="/haircuts-ai-icon.png"
              alt="Haircuts AI icon"
              className="w-5 h-5 rounded-md object-cover shadow-sm border border-slate-700/30"
            />
            Haircuts AI
          </button>
          <button
            onClick={() => selectTab("link-o")}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3 px-3 sm:px-4 rounded-lg text-sm font-medium transition-all duration-300 relative cursor-pointer ${
              activeTab === "link-o"
                ? "text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {activeTab === "link-o" && (
              <motion.div
                layoutId="activeTabGlow"
                className="absolute inset-0 bg-slate-800 rounded-lg -z-10 border border-slate-700/50"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <img
              src="/link-o-icon.png"
              alt="Link-O icon"
              className="w-5 h-5 rounded-md object-cover shadow-sm border border-slate-700/30"
            />
            Link-O
          </button>
        </div>

        {/* Content Area */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === "mazify" && (
              <motion.div
                key="mazify"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="space-y-12"
              >
                {/* App Brand Header */}
                <div className="flex flex-col md:flex-row md:items-center gap-6 pb-8 border-b border-slate-900">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-slate-800/80 shadow-xl bg-slate-900 flex-shrink-0">
                    <img
                      src="/mazify-icon.png"
                      alt="Mazify Icon"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                      Mazify
                    </h2>
                    <p className="text-slate-400 mt-1 max-w-xl">
                      Mindful puzzles and maze progression state syncing. Built
                      for focused, tracker-free enjoyment.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-4">
                      <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono bg-indigo-950/30 border border-indigo-900/50 px-2 py-1 rounded-md w-fit">
                        <span>Last Updated:</span>
                        <span>July 14, 2026</span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href="https://apps.apple.com/us/app/mazify-find-your-core/id6760993328"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 h-10 rounded-lg bg-black hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-white transition-all duration-200 shadow-md select-none active:scale-[0.98]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="w-4 h-4 fill-current text-white flex-shrink-0"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.48C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5ZM15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.72 2.66C13.07 3.42 12.5 4.5 12.64 5.77C13.87 5.87 15.12 5.17 15.97 4.17Z" />
                          </svg>
                          <div className="flex flex-col text-left">
                            <span className="text-[7.5px] leading-none text-slate-400 font-sans tracking-wide">
                              Download on the
                            </span>
                            <span className="text-[11px] font-semibold leading-tight text-white font-sans mt-0.5">
                              App Store
                            </span>
                          </div>
                        </a>
                        <a
                          href="https://play.google.com/store/apps/details?id=com.anonymous.labyrinthMaze"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 h-10 rounded-lg bg-black hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-white transition-all duration-200 shadow-md select-none active:scale-[0.98]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="w-4 h-4 flex-shrink-0"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M3 20.2857V3.71429C3 3.12571 3.48343 2.65143 4.07714 2.62857L13.8057 12.3571L3 20.2857Z"
                              fill="#0057E7"
                            />
                            <path
                              d="M16.92 9.24571L13.8057 12.3571L4.07714 2.62857C4.248 2.59429 4.42514 2.57143 4.60571 2.57143C5.16857 2.57143 5.67429 2.85714 5.98286 3.29143L16.92 9.24571Z"
                              fill="#00875A"
                            />
                            <path
                              d="M20.6571 11.2743C21.1143 11.5229 21.1143 12.1829 20.6571 12.4314L16.92 14.4686L13.8057 12.3571L16.92 9.24571L20.6571 11.2743Z"
                              fill="#F4B400"
                            />
                            <path
                              d="M16.92 14.4686L5.98286 20.4229C5.67429 20.8571 5.16857 21.1429 4.60571 21.1429C4.42514 21.1429 4.248 21.12 4.07714 21.0857L13.8057 12.3571L16.92 14.4686Z"
                              fill="#DB4437"
                            />
                          </svg>
                          <div className="flex flex-col text-left">
                            <span className="text-[7.5px] leading-none text-slate-400 font-sans tracking-wider">
                              GET IT ON
                            </span>
                            <span className="text-[11px] font-semibold leading-tight text-white font-sans mt-0.5">
                              Google Play
                            </span>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Policy Clauses */}
                <div className="grid gap-8">
                  {/* Card 1 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        1
                      </span>
                      Information We Collect (And What We Don't)
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        <strong>
                          We do not collect, store, or share any of your
                          personal data.
                        </strong>{" "}
                        The app is built with absolute local-first integrity.
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>Level Progression:</strong> We only track and
                          store your game level progression, achievements, and
                          statistics to ensure your game state is saved. This
                          progression is saved locally on your device or linked
                          securely to your platform's cloud storage services
                          (Apple iCloud / Google Play Games Services).
                        </li>
                        <li>
                          <strong>No Ads or Tracking:</strong> The Game does not
                          contain any advertisements, tracking SDKs, or
                          marketing tools. We do not sell or share any
                          information with third parties.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        2
                      </span>
                      Authentication and Sign-In Services
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        To allow syncing game progression across your devices,
                        we support platform-specific sign-in services:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>iOS (Apple):</strong> We use{" "}
                          <em>Sign in with Apple</em>. Apple shares a unique,
                          random user ID with us to manage your account. You can
                          choose to hide your personal email address during this
                          process.
                        </li>
                        <li>
                          <strong>Android (Google):</strong> We use{" "}
                          <em>Sign in with Google</em>. Google shares a unique
                          user identifier to link your game progression.
                        </li>
                      </ul>
                      <p className="text-xs text-slate-500 font-mono mt-3">
                        These credentials are only used to verify your identity
                        and retrieve your saved game progression. They are never
                        shared, sold, or used for tracking purposes.
                      </p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        3
                      </span>
                      In-App Purchases and Restore Purchases
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        Our Game offers in-app purchases. All transactions and
                        purchase verifications are processed securely through
                        official app stores and our purchasing infrastructure
                        powered by <strong>RevenueCat</strong>:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>Apple App Store:</strong> For iOS devices.
                        </li>
                        <li>
                          <strong>Google Play Store:</strong> For Android
                          devices.
                        </li>
                        <li>
                          <strong>RevenueCat:</strong> Secure in-app purchase
                          state management and receipt validation without
                          storing payment credentials or user data.
                        </li>
                      </ul>
                      <p>
                        We do not collect or store your billing information or
                        credit card numbers. We provide a{" "}
                        <strong>Restore Purchases</strong> feature within the
                        game settings to restore any previous purchases
                        associated with your Apple or Google ID.
                      </p>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        4
                      </span>
                      Data Retention and Account Deletion
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>You have complete control over your data.</p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          If you wish to delete your account and all associated
                          progression data, you can do so directly from the
                          game's settings menu by selecting the{" "}
                          <strong>Delete Account</strong> option.
                        </li>
                        <li>
                          Alternatively, you may contact us to purge your
                          record. Once deletion is confirmed, all progression
                          data linked to your account is permanently deleted and
                          cannot be recovered.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Contact Section */}
                  <div className="bg-slate-900/20 border border-dashed border-slate-800 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <h4 className="font-semibold text-white">
                        Questions &amp; Support
                      </h4>
                      <p className="text-slate-400 text-sm mt-1">
                        Need assistance with account deletion or progression
                        restore?
                      </p>
                    </div>
                    <a
                      href="mailto:info@techdevprime.com"
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-950/30"
                    >
                      info@techdevprime.com
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "haircuts-ai" && (
              <motion.div
                key="haircuts-ai"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="space-y-12"
              >
                {/* App Brand Header */}
                <div className="flex flex-col md:flex-row md:items-center gap-6 pb-8 border-b border-slate-900">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-slate-800/80 shadow-xl bg-slate-900 flex-shrink-0">
                    <img
                      src="/haircuts-ai-icon.png"
                      alt="Haircuts AI Icon"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                      Haircuts AI
                    </h2>
                    <p className="text-slate-400 mt-1 max-w-xl">
                      Advanced interactive studio styling and automated context
                      processing.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-4">
                      <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono bg-indigo-950/30 border border-indigo-900/50 px-2 py-1 rounded-md w-fit">
                        <span>Last Updated:</span>
                        <span>July 14, 2026</span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href="https://apps.apple.com/us/app/haircuts-ai/id6747010834"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 h-10 rounded-lg bg-black hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-white transition-all duration-200 shadow-md select-none active:scale-[0.98]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="w-4 h-4 fill-current text-white flex-shrink-0"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.48C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5ZM15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.72 2.66C13.07 3.42 12.5 4.5 12.64 5.77C13.87 5.87 15.12 5.17 15.97 4.17Z" />
                          </svg>
                          <div className="flex flex-col text-left">
                            <span className="text-[7.5px] leading-none text-slate-400 font-sans tracking-wide">
                              Download on the
                            </span>
                            <span className="text-[11px] font-semibold leading-tight text-white font-sans mt-0.5">
                              App Store
                            </span>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Policy Clauses */}
                <div className="grid gap-8">
                  {/* Card 1 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        1
                      </span>
                      Technology Stack
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        This app is built with modern technologies to ensure
                        security, performance, and reliability:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>Expo:</strong> Cross-platform mobile
                          development framework.
                        </li>
                        <li>
                          <strong>Supabase:</strong> Secure cloud database and
                          authentication infrastructure.
                        </li>
                        <li>
                          <strong>RevenueCat:</strong> In-app purchase
                          verification and subscription infrastructure.
                        </li>
                        <li>
                          <strong>Cloudinary:</strong> Industry-standard media
                          asset management and optimization.
                        </li>
                        <li>
                          <strong>Replicate &amp; Flux Kontext:</strong>{" "}
                          Isolated AI model pipelines and context management.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        2
                      </span>
                      Authentication
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        We prioritize your security and convenience with trusted
                        authentication methods:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>Sign in with Apple:</strong> Secure, private,
                          credential-free authentication.
                        </li>
                        <li>
                          <strong>Google Sign-in:</strong> Coming soon to extend
                          platform support.
                        </li>
                      </ul>
                      <p className="text-xs mt-4">
                        <a
                          href="https://support.apple.com/en-us/102609"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-400 hover:text-indigo-300 underline"
                        >
                          Learn more about Apple's private sign-in mechanics
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        3
                      </span>
                      Privacy &amp; Data Security
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        Your privacy is important to us. We process and store
                        your data securely:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          Personal data is encrypted and stored securely on
                          Supabase servers.
                        </li>
                        <li>
                          Images are uploaded and served safely through
                          Cloudinary.
                        </li>
                        <li>
                          AI processing is handled dynamically by Replicate with
                          strict protection policies.
                        </li>
                        <li>
                          We never sell, distribute, or share personal
                          information with third parties.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        4
                      </span>
                      Terms of Use
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        By accessing Haircuts AI, you agree to these service
                        conditions:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          The application is provided "as is" without
                          representations or warranties of any kind.
                        </li>
                        <li>
                          You must be at least 13 years of age to access this
                          service.
                        </li>
                        <li>
                          You remain responsible for maintaining the security of
                          your platform account.
                        </li>
                        <li>
                          We reserve the right to modify, adjust, or terminate
                          service availability for any reason.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Contact Section */}
                  <div className="bg-slate-900/20 border border-dashed border-slate-800 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <h4 className="font-semibold text-white">
                        Developer &amp; Support Info
                      </h4>
                      <p className="text-slate-400 text-sm mt-1">
                        Maintained by TechDevPrime. Reach out with feedback or
                        support inquiries.
                      </p>
                    </div>
                    <a
                      href="mailto:info@techdevprime.com"
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-950/30"
                    >
                      info@techdevprime.com
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "link-o" && (
              <motion.div
                key="link-o"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="space-y-12"
              >
                {/* App Brand Header */}
                <div className="flex flex-col md:flex-row md:items-center gap-6 pb-8 border-b border-slate-900">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-slate-800/80 shadow-xl bg-slate-900 flex-shrink-0">
                    <img
                      src="/link-o-icon.png"
                      alt="Link-O Icon"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                      Link-O
                    </h2>
                    <p className="text-slate-400 mt-1 max-w-xl">
                      Mindful puzzles and link progression state syncing. Built
                      for focused, tracker-free enjoyment.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-4">
                      <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono bg-indigo-950/30 border border-indigo-900/50 px-2 py-1 rounded-md w-fit">
                        <span>Last Updated:</span>
                        <span>August 20, 2026</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono select-none">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Coming Soon to App Store &amp; Google Play</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Policy Clauses */}
                <div className="grid gap-8">
                  {/* Card 1 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        1
                      </span>
                      Information We Collect (And What We Don't)
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        <strong>
                          We do not collect, store, or share any of your
                          personal data.
                        </strong>{" "}
                        The app is built with absolute local-first integrity.
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>Level Progression:</strong> We only track and
                          store your game level progression, achievements, and
                          statistics to ensure your game state is saved. This
                          progression is saved locally on your device or linked
                          securely to your platform's cloud storage services
                          (Apple iCloud / Google Play Games Services).
                        </li>
                        <li>
                          <strong>No Ads or Tracking:</strong> The Game does not
                          contain any advertisements, tracking SDKs, or
                          marketing tools. We do not sell or share any
                          information with third parties.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        2
                      </span>
                      Authentication and Sign-In Services
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        To allow syncing game progression across your devices,
                        we support platform-specific sign-in services:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>iOS (Apple):</strong> We use{" "}
                          <em>Sign in with Apple</em>. Apple shares a unique,
                          random user ID with us to manage your account. You can
                          choose to hide your personal email address during this
                          process.
                        </li>
                        <li>
                          <strong>Android (Google):</strong> We use{" "}
                          <em>Sign in with Google</em>. Google shares a unique
                          user identifier to link your game progression.
                        </li>
                      </ul>
                      <p className="text-xs text-slate-500 font-mono mt-3">
                        These credentials are only used to verify your identity
                        and retrieve your saved game progression. They are never
                        shared, sold, or used for tracking purposes.
                      </p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        3
                      </span>
                      In-App Purchases and Restore Purchases
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>
                        Our Game offers in-app purchases. All transactions and
                        purchase verifications are processed securely through
                        official app stores and our purchasing infrastructure
                        powered by <strong>RevenueCat</strong>:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          <strong>Apple App Store:</strong> For iOS devices.
                        </li>
                        <li>
                          <strong>Google Play Store:</strong> For Android
                          devices.
                        </li>
                        <li>
                          <strong>RevenueCat:</strong> Secure in-app purchase
                          state management and receipt validation without
                          storing payment credentials.
                        </li>
                      </ul>
                      <p>
                        We do not collect or store your billing information or
                        credit card numbers. We provide a{" "}
                        <strong>Restore Purchases</strong> feature within the
                        game settings to restore any previous purchases
                        associated with your Apple or Google ID.
                      </p>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-slate-900/40 border border-slate-900 p-6 md:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800/80 transition-colors duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

                    <h3 className="text-lg md:text-xl font-medium text-white mb-4 flex items-center gap-3">
                      <span className="text-indigo-400 text-sm font-mono bg-indigo-950/50 border border-indigo-900/50 w-6 h-6 rounded-full flex items-center justify-center">
                        4
                      </span>
                      Data Retention and Account Deletion
                    </h3>
                    <div className="space-y-4 text-slate-400 leading-relaxed text-sm md:text-base max-w-[70ch]">
                      <p>You have complete control over your data.</p>
                      <ul className="list-disc pl-5 space-y-2 mt-2 text-slate-400/90 text-sm">
                        <li>
                          If you wish to delete your account and all associated
                          progression data, you can do so directly from the
                          game's settings menu by selecting the{" "}
                          <strong>Delete Account</strong> option.
                        </li>
                        <li>
                          Alternatively, you may contact us to purge your
                          record. Once deletion is confirmed, all progression
                          data linked to your account is permanently deleted and
                          cannot be recovered.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Contact Section */}
                  <div className="bg-slate-900/20 border border-dashed border-slate-800 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <h4 className="font-semibold text-white">
                        Questions &amp; Support
                      </h4>
                      <p className="text-slate-400 text-sm mt-1">
                        Need assistance with account deletion or progression
                        restore?
                      </p>
                    </div>
                    <a
                      href="mailto:info@techdevprime.com"
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-950/30"
                    >
                      info@techdevprime.com
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 mt-24 py-12 bg-slate-950/40 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} TechDevPrime. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-slate-300 transition-colors">
              Home
            </Link>
            <a
              href="mailto:info@techdevprime.com"
              className="hover:text-slate-300 transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
