'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Heart {
  id: number;
  left: number;
  animationDuration: number;
  size: number;
  image: string;
}

// Image lists
const herImages = [
  'IMG_0026.jpeg', 'IMG_0232.jpeg', 'IMG_0297.jpeg', 'IMG_0353.jpeg',
  'IMG_0390.jpeg', 'IMG_0391.jpeg', 'IMG_0422.jpeg', 'IMG_0445.jpeg',
  'IMG_0653.jpeg', 'IMG_0663.jpeg', 'IMG_0666.jpeg', 'IMG_9307.jpeg',
  'IMG_9364.jpeg', 'IMG_9520.jpeg', 'IMG_9558.jpeg', 'IMG_9601.jpeg',
  'IMG_9801.jpeg'
];

const usImages = [
  'IMG_0054.jpeg', 'IMG_0136.jpeg', 'IMG_0152.jpeg', 'IMG_0208.jpeg',
  'IMG_0209.jpeg', 'IMG_0244.jpeg', 'IMG_0361.jpeg', 'IMG_0397.jpeg',
  'IMG_0449.jpeg', 'IMG_0561.jpeg', 'IMG_0575.jpeg', 'IMG_0590.jpeg',
  'IMG_0624.jpeg', 'IMG_0645.jpeg', 'IMG_9368.jpeg', 'IMG_9429.jpeg',
  'IMG_9467.jpeg', 'IMG_9702.jpeg', 'IMG_9765.jpeg', 'IMG_9824.jpeg',
  'IMG_9917.jpeg'
];

export default function Home() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [showResponse, setShowResponse] = useState<'yes' | 'no' | null>(null);
  const [noClickCount, setNoClickCount] = useState(0);
  const [imageFolder, setImageFolder] = useState<'her' | 'us'>('her');
  const [mainImage, setMainImage] = useState('/her/IMG_0422.jpeg');

  useEffect(() => {
    const interval = setInterval(() => {
      const images = imageFolder === 'her' ? herImages : usImages;
      const randomImage = images[Math.floor(Math.random() * images.length)];

      const newHeart: Heart = {
        id: Date.now(),
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 4,
        size: 60 + Math.random() * 40,
        image: `/${imageFolder}/${randomImage}`,
      };
      setHearts(prev => [...prev, newHeart]);

      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, (newHeart.animationDuration + 1) * 1000);
    }, 300);

    return () => clearInterval(interval);
  }, [imageFolder]);

  const handleYes = () => {
    setShowResponse('yes');
    setImageFolder('us');
    setMainImage('/her/IMG_0390.jpeg');
    setTimeout(() => {
      setShowResponse(null);
    }, 3000);
  };

  const handleNo = () => {
    setShowResponse('no');
    setNoClickCount(prev => prev + 1);
    setMainImage('/her/angry.png');
    setTimeout(() => {
      setShowResponse(null);
    }, 1500);
  };

  const yesButtonScale = 1 + noClickCount * 0.3;

  return (
    <div className="relative min-h-screen bg-pink-300 overflow-hidden flex items-center justify-center">
      {/* Floating Photos */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute bottom-0 pointer-events-none animate-float"
          style={{
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            animationDuration: `${heart.animationDuration}s`,
          }}
        >
          <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg border-2 border-white">
            <Image
              src={heart.image}
              alt="Memory"
              fill
              className="object-cover"
              sizes={`${heart.size}px`}
            />
          </div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 p-8">
        <h1 className="text-4xl md:text-6xl font-bold text-white text-center drop-shadow-lg">
          Can you be my valentine on the 15th of February?
        </h1>

        {/* Photo */}
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-8 border-white shadow-2xl">
          <Image
            src={mainImage}
            alt="Valentine"
            fill
            className="object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
          {/* <div className="absolute inset-0 bg-pink-200 flex items-center justify-center">
            <span className="text-6xl">💕</span>
          </div> */}
        </div>

        {/* Buttons */}
        <div className="flex gap-6 items-center">
          <button
            onClick={handleYes}
            style={{
              transform: `scale(${yesButtonScale})`,
              transition: 'transform 0.3s ease',
            }}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-lg text-2xl"
          >
            Yes! 💖
          </button>
          <button
            onClick={handleNo}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-full shadow-lg text-2xl"
          >
            No
          </button>
        </div>
      </div>

      {/* Response Overlays */}
      {showResponse === 'yes' && (
        <div className="absolute inset-0 flex items-center justify-center z-20 animate-fadeInOut">
          <div className="text-center">
            <div className="text-9xl mb-4">💋</div>
            <div className="text-5xl font-bold text-white drop-shadow-lg">
              See you there!
            </div>
          </div>
        </div>
      )}

      {showResponse === 'no' && (
        <div className="absolute inset-0 flex items-center justify-center z-20 animate-fadeInOut">
          <div className="text-9xl">😠</div>
        </div>
      )}
    </div>
  );
}
