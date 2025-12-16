import FloatingHearts from '@/components/FloatingHearts';
import Sparkles from '@/components/Sparkles';
import BirthdayHeader from '@/components/BirthdayHeader';
import PhotoFrame from '@/components/PhotoFrame';
import WishesList from '@/components/WishesList';
import InteractiveCat from '@/components/InteractiveCat';
import MusicPlayer from '@/components/MusicPlayer';
import BearStickers from '@/components/BearStickers';
import ScatteredGifs from '@/components/ScatteredGifs';

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden pb-20 relative">
      {/* Background effects */}
      <FloatingHearts />
      <Sparkles />
      <BearStickers />
      
      {/* Scattered GIFs and stickers around the sides */}
      <ScatteredGifs />
      
      {/* Main content - centered */}
      <div className="relative z-10 flex flex-col items-center px-4">
        <BirthdayHeader />
        <PhotoFrame />
        
        {/* Interactive cat positioned to the side on larger screens */}
        <div className="mt-2">
          <InteractiveCat />
        </div>
        
        <WishesList />
      </div>
      
      {/* Music player */}
      <MusicPlayer />
    </div>
  );
};

export default Index;
