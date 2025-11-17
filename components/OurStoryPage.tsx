import React from 'react';
import { CORE_VALUES } from '../constants';
import { AnimatedSection } from '../App';

type Page = 'home' | 'story' | 'products' | 'builder';

interface OurStoryPageProps {
  navigate: (page: Page) => void;
}

const OurStoryPage: React.FC<OurStoryPageProps> = ({ navigate }) => {
  return (
    <div className="py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <AnimatedSection className="text-center max-w-5xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl font-extrabold text-light-heading dark:text-dark-heading">
          From a Simple Idea to a Shared Promise.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-light dark:text-muted-dark leading-relaxed">
          NutriBar was born from a crucial need: to fight child malnutrition with an accessible, affordable, and appealing solution.
        </p>
      </AnimatedSection>

      {/* Core Philosophy */}
      <AnimatedSection className="max-w-6xl mx-auto mt-24 md:mt-32">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          {CORE_VALUES.map((value) => (
            <div key={value.title}>
              {value.icon}
              <h3 className="mt-5 font-serif text-2xl font-bold text-light-heading dark:text-dark-heading">{value.title}</h3>
              <p className="mt-2 text-muted-light dark:text-muted-dark">{value.description}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
      
      {/* Narrative Section 1 */}
      <AnimatedSection className="max-w-7xl mx-auto mt-24 md:mt-32">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="rounded-lg overflow-hidden">
            <img src="https://images.unsplash.com/photo-1521404118334-72648d7a1a2b?q=80&w=1000&auto=format&fit=crop" alt="Children in a developing region" className="w-full h-full object-cover"/>
          </div>
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-light-heading dark:text-dark-heading">The Challenge</h2>
            <p className="mt-6 text-lg text-muted-light dark:text-muted-dark leading-relaxed">
              Malnutrition is one of the key health challenges among children, especially in developing regions where access to balanced and nutrient-rich food is limited. This deficiency hinders healthy growth, drains energy, and places a heavy burden on communities.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Narrative Section 2 */}
      <AnimatedSection className="max-w-7xl mx-auto mt-24 md:mt-32">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="md:order-2 rounded-lg overflow-hidden">
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop" alt="Ingredients being prepared" className="w-full h-full object-cover"/>
          </div>
          <div className="md:order-1">
            <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-light-heading dark:text-dark-heading">Our Solution</h2>
            <p className="mt-6 text-lg text-muted-light dark:text-muted-dark leading-relaxed">
              Our entrepreneurial project introduces "NutriBar"—an innovative, affordable, and child-friendly protein bar that provides essential nutrients in one serving. With variants like our twenty-rupee daily bar and a 300-calorie breakfast bar, we aim to make proper nutrition a reality for every child.
            </p>
          </div>
        </div>
      </AnimatedSection>
      
      {/* CTA Section */}
      <AnimatedSection className="max-w-5xl mx-auto mt-24 md:mt-32 text-center bg-light-card/50 dark:bg-dark-card/50 backdrop-blur-2xl border border-white/5 dark:border-white/10 p-12 rounded-lg shadow-lg">
        <h2 className="font-serif text-4xl md:text-5xl font-extrabold text-light-heading dark:text-dark-heading">Join Us in Our Mission</h2>
        <p className="mt-4 text-lg text-muted-light dark:text-muted-dark">Explore the tools we've created to make a difference.</p>
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => navigate('products')}
            className="px-8 py-3 bg-primary-gold text-dark-bg font-bold rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105"
          >
            See Our Bars
          </button>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default OurStoryPage;