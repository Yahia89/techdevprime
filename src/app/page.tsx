import Link from 'next/link';
import WindowFrame from '@/components/WindowFrame';
import Terminal from '@/components/Terminal';
import MoltenMetal from '@/components/MoltenMetal';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      {/* Molten Metal Dynamic Interactive Background */}
      <MoltenMetal
        colorMode="chrome"
        speed={0.5}
        distortion={0.85}
        grainIntensity={0.035}
        mouseInteraction={true}
        mouseStrength={0.65}
      />

      {/* Ambient Vignette & Scrim for Contrast & Depth */}
      <div 
        className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(2,6,23,0.1)_0%,_rgba(2,6,23,0.65)_70%,_rgba(2,6,23,0.92)_100%)] z-10" 
        aria-hidden="true"
      />

      {/* Privacy Policy Floating Button */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6 z-50">
        <Link 
          href="/privacypolicy"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-slate-950/60 backdrop-blur-xl text-xs font-mono font-medium text-slate-300 hover:text-white hover:border-white/25 transition-all duration-200 active:scale-95 shadow-xl shadow-black/40 group"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:bg-emerald-300 transition-colors animate-pulse" />
          <span>Privacy Policies</span>
        </Link>
      </div>

      {/* Main Terminal Window */}
      <div className="relative z-20 shadow-2xl drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)]">
        <WindowFrame>
          <Terminal />
        </WindowFrame>
      </div>
    </div>
  );
}

