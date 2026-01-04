import { useEffect, useState } from 'react';

interface IntroAnimationProps {
  onComplete: () => void;
}

const IntroAnimation = ({ onComplete }: IntroAnimationProps) => {
  const [phase, setPhase] = useState<'logo' | 'exit' | 'done'>('logo');

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setPhase('exit');
    }, 2000);

    const timer2 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-600 ${
        phase === 'exit' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Blurred background overlay */}
      <div className="absolute inset-0 backdrop-blur-xl bg-background/90" />
      
      {/* Logo container */}
      <div
        className={`relative z-10 flex flex-col items-center transition-all duration-600 ease-out ${
          phase === 'exit' ? '-translate-y-20 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        {/* Logo text */}
        <div className="relative">
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="text-foreground">Your</span>
            <span className="text-primary text-glow">Shadow</span>
          </h1>
          
          {/* Subtle glow effect behind logo */}
          <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
            <div className="h-full w-full bg-primary rounded-full" />
          </div>
        </div>
        
        {/* Tagline */}
        <p className="mt-4 text-muted-foreground text-sm md:text-base tracking-[0.3em] uppercase">
          Digital Media Agency
        </p>
      </div>

      {/* Animated particles/lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-1/3 w-px h-24 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-px h-40 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-float" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};

export default IntroAnimation;
