import React, { useState, useContext } from 'react';
import { NAV_LINKS } from '../constants';
import { ThemeContext } from '../App';
import { MenuIcon, XIcon, SunIcon, MoonIcon } from './Icons';

type Page = 'home' | 'story' | 'products' | 'builder';

interface HeaderProps {
  navigate: (page: Page) => void;
  currentPage: Page;
}

const Header: React.FC<HeaderProps> = ({ navigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const themeContext = useContext(ThemeContext);

  return (
    <header className="fixed top-4 left-0 right-0 w-full z-50 px-4">
      <div className="max-w-7xl mx-auto bg-light-card/50 dark:bg-dark-card/50 backdrop-blur-2xl rounded-full shadow-lg border border-white/5 dark:border-white/10">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex-shrink-0">
            <a onClick={() => navigate('home')} className="text-2xl font-serif font-extrabold text-light-heading dark:text-dark-heading cursor-pointer">
              NutriBar
            </a>
          </div>
          <div className="hidden md:block">
            <nav className="ml-10 flex items-center space-x-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  onClick={() => navigate(link.page as Page)}
                  className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${
                    currentPage === link.page
                      ? 'text-primary-gold font-bold'
                      : 'text-muted-light dark:text-muted-dark hover:text-light-heading dark:hover:text-dark-heading'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center">
            <button
              onClick={themeContext?.toggleTheme}
              className="p-2 rounded-full text-muted-light dark:text-muted-dark hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle theme"
            >
              {themeContext?.theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
            </button>
            <div className="ml-2 -mr-2 flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-light-text dark:text-dark-text hover:text-primary-gold focus:outline-none"
                aria-controls="mobile-menu"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden mt-2" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-xl rounded-xl shadow-lg border border-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                onClick={() => {
                  navigate(link.page as Page);
                  setIsOpen(false);
                }}
                className="block px-3 py-2 rounded-md text-base font-medium text-light-heading dark:text-dark-heading hover:text-primary-gold hover:bg-black/5 dark:hover:bg-white/5 transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;