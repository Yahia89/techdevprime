import WindowFrame from '@/components/WindowFrame';
import Terminal from '@/components/Terminal';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <WindowFrame>
        <Terminal />
      </WindowFrame>
    </div>
  );
}
