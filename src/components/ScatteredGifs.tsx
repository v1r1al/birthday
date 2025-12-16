import bearGif1 from '@/assets/bear-gif1.gif';
import bearGif2 from '@/assets/bear-gif2.gif';
import bearGif3 from '@/assets/bear-gif3.gif';
import bearGif4 from '@/assets/bear-gif4.gif';
import sticker1 from '@/assets/sticker1.jpg';
import sticker2 from '@/assets/sticker2.jpg';

const ScatteredGifs = () => {
  const items = [
    { src: bearGif1, position: 'top-20 left-2 md:left-8', size: 'w-24 h-24 md:w-32 md:h-32', delay: '0s', rotate: '-5deg' },
    { src: bearGif2, position: 'top-40 right-2 md:right-6', size: 'w-24 h-24 md:w-32 md:h-32', delay: '0.3s', rotate: '8deg' },
    { src: bearGif3, position: 'top-[55%] left-1 md:left-10', size: 'w-24 h-24 md:w-32 md:h-32', delay: '0.5s', rotate: '-3deg' },
    { src: bearGif4, position: 'bottom-32 right-1 md:right-8', size: 'w-24 h-24 md:w-32 md:h-32', delay: '0.7s', rotate: '5deg' },
    { src: sticker1, position: 'top-[30%] right-0 md:right-4', size: 'w-24 h-24 md:w-32 md:h-32', delay: '0.2s', rotate: '10deg' },
    { src: sticker2, position: 'bottom-48 left-0 md:left-6', size: 'w-24 h-24 md:w-32 md:h-32', delay: '0.6s', rotate: '-8deg' },
  ];
  

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      {items.map((item, index) => (
        <div
          key={index}
          className={`absolute ${item.position} animate-float opacity-90`}
          style={{ 
            animationDelay: item.delay,
            transform: `rotate(${item.rotate})`,
          }}
        >
          <img
            src={item.src}
            alt={`Decoration ${index + 1}`}
            className={`${item.size} object-contain drop-shadow-lg hover:scale-110 transition-transform duration-300`}
          />
        </div>
      ))}
    </div>
  );
};

export default ScatteredGifs;
