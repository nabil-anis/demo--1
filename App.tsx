import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import HomePage from './components/HomePage';
import OurStoryPage from './components/OurStoryPage';
import ProductsPage from './components/ProductsPage';
import BuilderPage from './components/BuilderPage';

type Page = 'home' | 'story' | 'products' | 'builder';
type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const AnimatedSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      ref={ref}
      className={`${className} transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </section>
  );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme') as Theme;
      if (storedTheme) return storedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });
  
  const [page, setPage] = useState<Page>('home');
  const [isSplashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem('splashSeen')) {
      setSplashVisible(false);
    }
  }, []);
  
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'story', 'products', 'builder'].includes(hash)) {
        setPage(hash as Page);
      } else {
        setPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (newPage: Page) => {
    setPage(newPage);
    window.location.hash = newPage;
    window.scrollTo(0, 0);
  };
  
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleDiscover = () => {
    sessionStorage.setItem('splashSeen', 'true');
    setSplashVisible(false);
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage navigate={navigate} />;
      case 'story':
        return <OurStoryPage navigate={navigate} />;
      case 'products':
        return <ProductsPage />;
      case 'builder':
        return <BuilderPage />;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  if (isSplashVisible) {
    return <SplashScreen onDiscover={handleDiscover} />;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="flex flex-col min-h-screen bg-light-bg dark:bg-dark-bg">
        <Header navigate={navigate} currentPage={page} />
        <main className="flex-grow pt-24">{renderPage()}</main>
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
};

export default App;