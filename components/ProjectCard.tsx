
import React from 'react';
// FIX: The 'Project' type is not exported from '../types'.
// import type { Project } from '../types';
// FIX: 'ExternalLinkIcon' and 'GithubIcon' are not exported from './Icons'.
// import { ExternalLinkIcon, GithubIcon } from './Icons';

// FIX: Defined 'Project' type locally to resolve import error for this unused component.
interface Project {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
}

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-accent/20 transition-all duration-300 group flex flex-col">
      <div className="relative overflow-hidden">
        <img src={project.imageUrl} alt={project.title} className="w-full h-60 object-cover transform group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-muted text-sm flex-grow">{project.description}</p>
        <div className="mt-4 mb-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="bg-accent/20 text-accent text-xs font-semibold px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center space-x-4 mt-auto">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center text-light hover:text-accent transition-colors">
              {/* FIX: Removed missing ExternalLinkIcon */}
              Live Demo
            </a>
          )}
          {project.sourceUrl && (
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center text-light hover:text-accent transition-colors">
              {/* FIX: Removed missing GithubIcon */}
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
