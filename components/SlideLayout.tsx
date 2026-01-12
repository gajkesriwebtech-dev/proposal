import React from 'react';

interface SlideLayoutProps {
  children: React.ReactNode;
  className?: string;
  bgImage?: string;
  overlay?: boolean;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({ 
  children, 
  className = "items-center justify-center", 
  bgImage,
  overlay = true 
}) => {
  return (
    <div 
      className={`relative w-full h-full flex flex-col overflow-hidden ${bgImage ? '' : 'bg-[#0a192f]'}`}
      style={{
        width: '1920px',
        height: '1080px',
        backgroundImage: bgImage ? `url(${bgImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {bgImage && overlay && (
        <div className="absolute inset-0 bg-black/75 z-0"></div>
      )}
      <div className={`relative z-10 w-full h-full flex flex-col px-12 py-16 custom-scrollbar transition-all duration-500 ${className}`}>
        {children}
      </div>
    </div>
  );
};