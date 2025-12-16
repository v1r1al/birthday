const wishes = [
  { emoji: "💖", text: "Endless happiness" },
  { emoji: "🌟", text: "Success in everything you dream of" },
  { emoji: "💕", text: "Pure love" },
  { emoji: "💫", text: "Health and energy" },
  { emoji: "🦋", text: "Joy that never fades away" },
  { emoji: "🎀", text: "All the cute things you deserve" },
];

const WishesList = () => {
  return (
    <div className="py-4 md:py-6 px-4 relative z-10">
      <h3 className="font-dancing text-2xl md:text-3xl text-center text-primary mb-4 animate-fade-in-up">
        My Wishes For You 💝
      </h3>
      
      <div className="max-w-md mx-auto grid gap-2">
        {wishes.map((wish, index) => (
          <div
            key={index}
            className="opacity-0 animate-fade-in-up bg-card/80 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3 shadow-md border border-border/50 hover:scale-105 transition-transform duration-300"
            style={{ animationDelay: `${0.3 + index * 0.08}s`, animationFillMode: 'forwards' }}
          >
            <span className="text-xl animate-bounce-soft" style={{ animationDelay: `${index * 0.15}s` }}>
              {wish.emoji}
            </span>
            <p className="font-quicksand text-foreground text-base">
              {wish.text}
            </p>
          </div>
        ))}
      </div>
      
      <p className="text-center font-dancing text-2xl md:text-3xl text-primary mt-6 animate-fade-in-up" style={{ animationDelay: '1s' }}>
        with love 💗
      </p>
    </div>
  );
};

export default WishesList;
