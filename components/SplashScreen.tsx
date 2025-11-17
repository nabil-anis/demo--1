import React from 'react';

interface SplashScreenProps {
  onDiscover: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onDiscover }) => {
  const [isFadingOut, setIsFadingOut] = React.useState(false);

  const handleDiscoverClick = () => {
    setIsFadingOut(true);
    setTimeout(onDiscover, 500); // Match animation duration
  };

  return (
    <div
      className={`fixed inset-0 w-full h-full flex items-center justify-center text-center text-white bg-dark-bg z-50 transition-opacity duration-500 ${isFadingOut ? 'animate-fade-out' : 'animate-fade-in'}`}
    >
      <div className="absolute inset-0 bg-black/70 z-10"></div>
      <img
        src="https://images.unsplash.com/photo-1532453887950-59f7b1a51a24?q=80&w=1920&auto=format&fit=crop"
        alt="Grains pouring from hands"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-20">
        <h1 className="text-6xl md:text-9xl font-serif font-extrabold text-white">NutriBar</h1>
        <p className="mt-4 text-xl md:text-2xl text-gray-200 tracking-wider">Nourishment, Refined.</p>
        <button
          onClick={handleDiscoverClick}
          className="mt-12 px-10 py-3 bg-primary-gold text-dark-bg font-bold rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105"
        >
          Discover
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;