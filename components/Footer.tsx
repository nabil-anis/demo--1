import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-light-bg dark:bg-dark-bg border-t border-gray-200/50 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-base text-muted-light dark:text-muted-dark">
          &copy; {new Date().getFullYear()} NutriBar. Made by students. Made for everyone.
        </p>
      </div>
    </footer>
  );
};

export default Footer;