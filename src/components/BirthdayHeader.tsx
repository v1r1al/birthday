const BirthdayHeader = () => {
  return (
    <div className="text-center py-4 md:py-6 px-4 relative z-10">
      <div className="inline-block animate-bounce-soft">
        <span className="text-4xl md:text-5xl">🎀</span>
      </div>
      
      <h1 className="font-dancing text-4xl md:text-6xl lg:text-7xl text-primary sparkle-text mt-2 animate-fade-in-up">
        Happy Birthday
      </h1>
      
      <h2 className="font-dancing text-3xl md:text-4xl lg:text-5xl text-gradient mt-1 animate-fade-in-up stagger-2">
        Aisulu! 💖
      </h2>
      
      <p className="text-base md:text-lg text-muted-foreground mt-2 font-quicksand animate-fade-in-up stagger-3">
        December 17 ✨
      </p>
      
      <div className="flex justify-center gap-3 mt-3">
        <span className="text-2xl md:text-3xl animate-wiggle">🎂</span>
        <span className="text-2xl md:text-3xl animate-wiggle stagger-1">🎈</span>
        <span className="text-2xl md:text-3xl animate-wiggle stagger-2">😛</span>
        <span className="text-2xl md:text-3xl animate-wiggle stagger-3">🌸</span>
      </div>
    </div>
  );
};

export default BirthdayHeader;
