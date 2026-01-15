'use client';

import { useEffect, useState } from 'react';

export function WaterGuyAnimation() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative w-64 h-64 mx-auto">
      <div
        className={`w-full h-full bg-transparent transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage: 'url(/waterGuy-sprite.png)',
          backgroundSize: '300% 300%',
          animation: 'spriteAnimation 18s steps(9) infinite',
          imageRendering: 'crisp-edges'
        }}
      />
      <style jsx>{`
        @keyframes spriteAnimation {
          0% { background-position: 0% 0%; }
          11.11% { background-position: 50% 0%; }
          22.22% { background-position: 100% 0%; }
          33.33% { background-position: 0% 50%; }
          44.44% { background-position: 50% 50%; }
          55.55% { background-position: 100% 50%; }
          66.66% { background-position: 0% 100%; }
          77.77% { background-position: 50% 100%; }
          88.88% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
      `}</style>
    </div>
  );
}
