
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-cover bg-center bg-no-repeat" style={{backgroundImage: "linear-gradient(rgba(13, 13, 43, 0.9), rgba(13, 13, 43, 0.9)), url('https://picsum.photos/seed/hero/1920/1080')"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-7xl">
          Crafting Digital Experiences
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted sm:text-xl">
          I'm a Senior Frontend Engineer specializing in React and TypeScript. I build beautiful, responsive, and high-performance web applications that users love.
        </p>
        <div className="mt-10 flex justify-center space-x-4">
          <a
            href="#projects"
            className="inline-block bg-accent text-white font-bold py-3 px-8 rounded-full hover:bg-blue-500 transition-transform transform hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-block bg-transparent border-2 border-accent text-accent font-bold py-3 px-8 rounded-full hover:bg-accent hover:text-white transition-all"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
