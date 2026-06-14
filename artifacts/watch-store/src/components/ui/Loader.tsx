import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-2 border-border rounded-full"></div>
        <div className="absolute inset-0 border-2 border-gold rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-2 bg-card rounded-full flex items-center justify-center">
          <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
