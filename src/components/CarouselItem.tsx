import React from 'react';
import { CarouselRole } from '../types';

interface CarouselItemProps {
  id: string;
  src: string;
  role: CarouselRole;
  isMobile: boolean;
  onClick?: () => void;
  key?: React.Key;
  title: string;
}

export default function CarouselItem({ id, src, role, isMobile, onClick, title }: CarouselItemProps) {
  // Derive position parameters dynamically according to the requested design specifications
  let transform = '';
  let filter = '';
  let opacity = 1;
  let zIndex = 5;
  let left = '50%';
  let height = '';
  let bottom = '';

  if (role === 'center') {
    transform = `translateX(-50%) scale(${isMobile ? 1.1 : 1.45})`;
    filter = 'blur(0px)';
    opacity = 1;
    zIndex = 20;
    left = '50%';
    height = isMobile ? '55%' : '80%';
    bottom = isMobile ? '24%' : '5%';
  } else if (role === 'left') {
    transform = 'translateX(-50%) scale(0.8)';
    filter = 'blur(3px)';
    opacity = 0.6;
    zIndex = 10;
    left = isMobile ? '18%' : '26%';
    height = isMobile ? '38%' : '55%';
    bottom = isMobile ? '28%' : '12%';
  } else if (role === 'right') {
    transform = 'translateX(-50%) scale(0.8)';
    filter = 'blur(3px)';
    opacity = 0.6;
    zIndex = 10;
    left = isMobile ? '82%' : '74%';
    height = isMobile ? '38%' : '55%';
    bottom = isMobile ? '28%' : '12%';
  } else if (role === 'back') {
    transform = 'translateX(-50%) scale(0.6)';
    filter = 'blur(6px)';
    opacity = 0.3;
    zIndex = 5;
    left = '50%';
    height = isMobile ? '30%' : '45%';
    bottom = isMobile ? '32%' : '12%';
  }

  const style: React.CSSProperties = {
    position: 'absolute',
    aspectRatio: '0.9 / 1',
    transform,
    filter,
    opacity,
    zIndex,
    left,
    height,
    bottom,
    transitionProperty: 'transform, filter, opacity, left, bottom, height',
    transitionDuration: '650ms',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
    willChange: 'transform, filter, opacity',
    cursor: role === 'center' ? 'default' : 'pointer',
  };

  return (
    <div 
      id={id} 
      style={style} 
      className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-3 sm:p-4 border-2 border-[#9e826b]/20 shadow-[0_25px_50px_-12px_rgba(100,75,50,0.08)] flex flex-col justify-between overflow-hidden" 
      onClick={onClick}
    >
      <div className="relative w-full h-[78%] overflow-hidden rounded-[1.8rem] bg-stone-50 border border-stone-200/60">
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 pointer-events-none"
          draggable={false}
          referrerPolicy="no-referrer"
        />
        {/* Soft shadow description overlay on item */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/15 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="h-[20%] flex flex-col justify-center px-1 sm:px-2">
        <span className="text-[10px] font-mono tracking-widest text-[#4A6435] font-extrabold uppercase truncate">
          Active Cultivar Edition
        </span>
        <h4 className="text-stone-900 text-xs sm:text-sm font-black uppercase tracking-tight truncate leading-none mt-1">
          {title}
        </h4>
      </div>
    </div>
  );
}

