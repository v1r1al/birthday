import { useState, useCallback } from 'react';
import cuteCat from '@/assets/cute-cat.png';

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  emoji: string;
  angle: number;
  distance: number;
}

const heartEmojis = ['💕', '💖', '💗', '💝', '💓', '❤️', '🩷', '💘'];

const InteractiveCat = () => {
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);
  const [isWiggling, setIsWiggling] = useState(false);

  const handleClick = useCallback(() => {
    setIsWiggling(true);
    setTimeout(() => setIsWiggling(false), 500);

    const newHearts: BurstHeart[] = Array.from({ length: 15 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 15 + (Math.random() - 0.5) * 0.5;
      const distance = 80 + Math.random() * 100;
      return {
        id: Date.now() + i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 40,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
        angle,
        distance,
      };
    });

    setBurstHearts(prev => [...prev, ...newHearts]);

    setTimeout(() => {
      setBurstHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 1200);
  }, []);

  return (
    <div className="flex flex-col items-center py-4 relative z-10">
      <p className="text-muted-foreground text-xs mb-1 animate-pulse">
        ✨ Click me! ✨
      </p>
      
      <div className="relative cursor-pointer" onClick={handleClick}>
        <img
          src={cuteCat}
          alt="Cute cat"
          className={`w-36 h-36 md:w-44 md:h-44 object-contain drop-shadow-lg transition-transform duration-200 hover:scale-110 ${isWiggling ? 'animate-wiggle' : ''}`}
        />
        
        {/* Burst hearts */}
        {burstHearts.map((heart) => (
          <span
            key={heart.id}
            className="absolute left-1/2 top-1/2 text-xl md:text-2xl pointer-events-none"
            style={{
              animation: 'heart-explode 1.2s ease-out forwards',
              '--target-x': `${heart.x}px`,
              '--target-y': `${heart.y}px`,
            } as React.CSSProperties}
          >
            {heart.emoji}
          </span>
        ))}
      </div>
      
      <p className="font-quicksand text-primary font-medium mt-1 text-sm">
        Sending you love! 💗
      </p>
    </div>
  );
};

export default InteractiveCat;
