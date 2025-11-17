
import React from 'react';
// FIX: The 'SKILLS' constant is not exported from '../constants'.
// import { SKILLS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">About Me</h2>
          <p className="mt-4 text-lg text-muted">A little bit about my journey and expertise.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2">
            <img 
              src="https://picsum.photos/seed/profile/500/500" 
              alt="Profile" 
              className="rounded-full shadow-2xl mx-auto w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-accent"
            />
          </div>
          <div className="md:col-span-3">
            <p className="text-light leading-relaxed mb-6">
              Hello! I'm a passionate Senior Frontend Engineer with over 8 years of experience creating dynamic and user-centric web applications. My expertise lies in the React ecosystem, where I leverage TypeScript to build robust and scalable solutions.
            </p>
            <p className="text-light leading-relaxed">
              I thrive on solving complex problems and am dedicated to writing clean, maintainable, and efficient code. From UI/UX design principles to backend integration, I enjoy working across the full stack to bring ideas to life.
            </p>
          </div>
        </div>
        {/* FIX: The 'SKILLS' constant is not exported from '../constants'. This section has been removed to fix the error in this unused component. */}
      </div>
    </section>
  );
};

export default About;
