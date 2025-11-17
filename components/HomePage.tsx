import React from 'react';
import { PRODUCTS_DATA } from '../constants';
import { AnimatedSection } from '../App';
import { ArrowRightIcon } from './Icons';

type Page = 'home' | 'story' | 'products' | 'builder';

interface HomePageProps {
  navigate: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[calc(100vh-96px)] min-h-[700px] flex items-center justify-center text-center text-white px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img src="https://images.unsplash.com/photo-1472457897821-70d3819a0e24?q=80&w=1920&auto=format&fit=crop" alt="Child's hands holding grains" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="relative z-20 animate-fade-in-up">
          <h1 className="font-serif text-5xl md:text-8xl font-extrabold text-white">Nourishment, Refined.</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-200">
            An innovative, affordable, and child-friendly protein bar designed to combat malnutrition.
          </p>
          <button
            onClick={() => navigate('products')}
            className="mt-8 px-8 py-3 bg-primary-gold text-dark-bg font-bold rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105"
          >
            Explore The Bars
          </button>
        </div>
      </div>

      <div className="py-24 md:py-40">
        {/* Our Promise Section */}
        <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="rounded-lg overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1000&auto=format&fit=crop" alt="Wholesome ingredients in bowls" className="w-full h-full object-cover"/>
                </div>
                <div>
                    <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-light-heading dark:text-dark-heading">A Simple, Powerful Mission</h2>
                    <p className="mt-6 text-lg text-muted-light dark:text-muted-dark leading-relaxed">
                        Malnutrition is a critical challenge. Our mission is to provide an innovative, affordable, and child-friendly nutrition solution. NutriBar is one step toward eradicating malnutrition by providing a nutritious, portable, and appealing food source for children.
                    </p>
                    <button onClick={() => navigate('story')} className="mt-8 group inline-flex items-center text-primary-gold font-bold transition-all">
                        <span>Learn About Our Mission</span>
                        <ArrowRightIcon className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                    </button>
                </div>
            </div>
        </AnimatedSection>

        {/* Products Highlight Section */}
        <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 md:mt-40">
            <div className="text-center">
                <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-light-heading dark:text-dark-heading">Our Solutions</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
                    Two targeted bars to support healthy growth and development.
                </p>
            </div>
            <div className="mt-16 grid md:grid-cols-2 gap-8">
                {PRODUCTS_DATA.map((product) => (
                    <div key={product.id} className="bg-light-card dark:bg-dark-card rounded-lg shadow-sm overflow-hidden group">
                        <div className="overflow-hidden">
                          <img src={product.image} alt={product.name} className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105" />
                        </div>
                        <div className="p-8">
                            <h3 className="font-serif text-3xl font-bold text-light-heading dark:text-dark-heading">{product.name}</h3>
                            <p className="mt-3 text-muted-light dark:text-muted-dark min-h-[72px]">{product.description.substring(0, 120)}...</p>
                            <button onClick={() => navigate('products')} className="mt-6 group inline-flex items-center text-primary-gold font-bold transition-all">
                                <span>Learn More</span>
                                <ArrowRightIcon className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default HomePage;