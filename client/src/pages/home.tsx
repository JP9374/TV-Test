import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Set focus to body to ensure the page is active
    document.body.focus();
    
    // Add keyboard escape handler
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        console.log('Escape pressed - could minimize window');
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen w-full bg-red-600 animate-pulse-bg flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern for Extra Visual Interest */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-red-500 to-red-700"></div>
      </div>
      
      {/* Main Alert Text */}
      <div className="relative z-10 text-center px-4 sm:px-8 max-w-7xl mx-auto">
        <h1 className="attention-text text-white font-black text-6xl sm:text-8xl md:text-ultra lg:text-mega xl:text-giga 
                       leading-none tracking-wider animate-flash no-select
                       drop-shadow-2xl transform hover:scale-105 transition-transform duration-300">
          How many TVs??
        </h1>
        
        {/* Subtle reminder subtitle for context */}
        <p className="text-white/90 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mt-8 
                     tracking-wide animate-flash animation-delay-75 no-select">
          REMINDER ALERT
        </p>
      </div>
      
      {/* Corner Indicators for Extra Attention */}
      <div className="absolute top-4 left-4 w-4 h-4 bg-white rounded-full animate-ping"></div>
      <div className="absolute top-4 right-4 w-4 h-4 bg-white rounded-full animate-ping animation-delay-100"></div>
      <div className="absolute bottom-4 left-4 w-4 h-4 bg-white rounded-full animate-ping animation-delay-200"></div>
      <div className="absolute bottom-4 right-4 w-4 h-4 bg-white rounded-full animate-ping animation-delay-300"></div>
      
      {/* Accessibility: Hidden text for screen readers */}
      <div className="sr-only">
        Important reminder: How many TVs? This is a visual attention-grabbing alert.
      </div>
    </div>
  );
}
