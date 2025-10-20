'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Mic2, Sparkles } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center">
      <div className="text-center space-y-8 animate-in fade-in duration-700">
        <div className="flex items-center justify-center gap-4">
          <div className="w-20 h-20 rounded-3xl bg-primary shadow-premium-lg flex items-center justify-center animate-pulse">
            <Mic2 className="w-10 h-10 text-background" />
          </div>
          <Sparkles className="w-8 h-8 text-secondary animate-pulse" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-foreground tracking-tight">
            Edge-TTS Studio
          </h1>
          <p className="text-xl text-muted">
            Audiobook & Podcast Generation Platform
          </p>
        </div>
        
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-100"></div>
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-200"></div>
        </div>
      </div>
    </div>
  );
}
