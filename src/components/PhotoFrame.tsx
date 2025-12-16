import mainPhoto from '@/assets/main-photo.jpg';

const PhotoFrame = () => {
  return (
    <div className="flex justify-center py-4 md:py-6 relative z-10">
      <div className="relative">
        {/* Decorative hearts around photo */}
        <span className="absolute -top-3 -left-3 text-2xl animate-float">💕</span>
        <span className="absolute -top-3 -right-3 text-2xl animate-float-reverse stagger-2">💗</span>
        <span className="absolute -bottom-3 -left-3 text-2xl animate-float stagger-3">💖</span>
        <span className="absolute -bottom-3 -right-3 text-2xl animate-float-reverse stagger-4">💝</span>
        
        {/* Glowing frame */}
        <div className="relative p-2 bg-gradient-to-br from-primary via-accent to-primary rounded-3xl animate-pulse-glow">
          <div className="p-1 bg-card rounded-2xl">
            <img
              src={mainPhoto}
              alt="Aisulu"
              className="w-52 h-52 md:w-64 md:h-64 object-cover rounded-2xl"
            />
          </div>
        </div>
        
        {/* Sparkle decorations */}
        <span className="absolute top-1/2 -left-6 text-lg animate-sparkle">✨</span>
        <span className="absolute top-1/2 -right-6 text-lg animate-sparkle stagger-2">✨</span>
      </div>
    </div>
  );
};

export default PhotoFrame;
