// src/components/RGBBackground.tsx
import { ReactNode } from 'react';

interface RGBBackgroundProps {
  children: ReactNode;
  className?: string;
  intensity?: 'light' | 'medium' | 'strong'; // controls overlay darkness
  animated?: boolean; // toggle animation on/off
}

export default function RGBBackground({
  children,
  className = '',
  intensity = 'medium',
  animated = true,
}: RGBBackgroundProps) {
  const overlayOpacity = {
    light: 'bg-black/40',
    medium: 'bg-black/65',
    strong: 'bg-black/80',
  }[intensity];

  return (
    <div className={`relative min-h-screen ${className}`}>
      {/* Animated RGB gradient background */}
      <div
        className={`
          absolute inset-0 
          bg-linear-to-br from-[#ff00ff] via-[#00ffff] to-[#8000ff]
          bg-size-[600%_600%] 
          ${animated ? 'animate-rgb-shift' : ''}
        `}
      />

      {/* Overlay to make text readable */}
      <div className={`absolute inset-0 ${overlayOpacity} backdrop-blur-[2px]`} />

      {/* Content on top */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}