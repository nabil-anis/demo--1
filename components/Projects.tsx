
import React from 'react';
// FIX: The 'PROJECTS' constant is not exported from '../constants'.
// import { PROJECTS } from '../constants';
import ProjectCard from './ProjectCard';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 text-lg text-muted">A selection of my work. See what I can do.</p>
        </div>
        {/* FIX: The 'PROJECTS' constant is not exported from '../constants'. This section has been removed to fix the error in this unused component. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {/* {PROJECTS.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))} */}
        </div>
      </div>
    </section>
  );
};

export default Projects;
