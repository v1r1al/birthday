import { useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleTogglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/music/sybyrlaiyn.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={handleTogglePlay}
        className={`
          relative group w-14 h-14 md:w-16 md:h-16 rounded-full 
          bg-gradient-to-br from-primary via-accent to-primary
          shadow-lg hover:shadow-2xl transition-all duration-300
          flex items-center justify-center
          ${isPlaying ? 'animate-pulse-glow' : 'hover:scale-110'}
        `}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {/* Spinning vinyl effect */}
        <div className={`absolute inset-2 rounded-full bg-foreground/90 ${isPlaying ? 'animate-rotate-slow' : ''}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary" />
          </div>
          <div className="absolute inset-2 rounded-full border border-foreground/30" />
          <div className="absolute inset-4 rounded-full border border-foreground/20" />
        </div>
        
        {/* Play/Pause icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-primary/80 rounded-full">
          {isPlaying ? (
            <Pause className="w-5 h-5 text-primary-foreground" />
          ) : (
            <Play className="w-5 h-5 text-primary-foreground ml-1" />
          )}
        </div>
        
        {/* Musical notes floating */}
        {isPlaying && (
          <>
            <span className="absolute -top-2 -right-2 text-base animate-float">🎵</span>
            <span className="absolute -top-3 left-0 text-xs animate-float-reverse stagger-2">🎶</span>
          </>
        )}
      </button>
      
      <p className="text-center text-xs text-muted-foreground mt-1 font-quicksand">
        {isPlaying ? '♪ Sybyrlaiyn' : 'Play music'}
      </p>
    </div>
  );
};

export default MusicPlayer;
