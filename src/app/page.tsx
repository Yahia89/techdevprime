import Link from 'next/link';
import WindowFrame from '@/components/WindowFrame';
import Terminal from '@/components/Terminal';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Privacy Policy Floating Button */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6 z-50">
        <Link 
          href="/privacypolicy"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-xs font-mono font-medium text-white/70 hover:text-white hover:border-white/20 transition-all active:scale-95 shadow-lg shadow-black/20"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          Privacy Policies
        </Link>
      </div>

      <WindowFrame>
        <Terminal />
      </WindowFrame>
    </div>
  );
}
