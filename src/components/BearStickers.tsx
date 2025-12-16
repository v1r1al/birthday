// Cute cats on the background (replacing bears)
const BearStickers = () => {
  return (
    <>
      {/* Left side cats */}
      <div className="fixed left-2 md:left-4 top-1/4 z-10 opacity-60">
        <div className="animate-float">
          <span className="text-4xl md:text-5xl">🐱</span>
          <span className="absolute -top-1 -right-1 text-lg animate-sparkle">💕</span>
        </div>
      </div>
      
      <div className="fixed left-3 md:left-8 bottom-1/4 z-10 opacity-60 hidden md:block">
        <div className="animate-float-reverse stagger-3">
          <span className="text-3xl md:text-4xl">😺</span>
          <span className="absolute -top-1 right-0 text-sm animate-sparkle stagger-2">❤️</span>
        </div>
      </div>

      {/* Right side cats */}
      <div className="fixed right-2 md:right-4 top-1/3 z-10 opacity-60">
        <div className="animate-float stagger-2">
          <span className="text-3xl md:text-4xl">😻</span>
          <span className="absolute -top-1 -left-1 text-lg animate-sparkle stagger-3">💗</span>
        </div>
      </div>
      
      <div className="fixed right-3 md:right-8 bottom-1/3 z-10 opacity-60 hidden md:block">
        <div className="animate-float-reverse stagger-4">
          <span className="text-3xl md:text-4xl">🐈</span>
        </div>
      </div>
    </>
  );
};

export default BearStickers;
