// Fix: Import React to use React.createElement for creating icon elements.
import React from 'react';
import type { Project, Skill } from './types';
import { GithubIcon, LinkedinIcon, TwitterIcon, CodeIcon, DatabaseIcon, CloudIcon, PaletteIcon, PenToolIcon, GitBranchIcon, ReactIcon } from './components/Icons';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com', icon: GithubIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedinIcon },
  { name: 'Twitter', href: 'https://twitter.com', icon: TwitterIcon },
];

// Fix: Replaced JSX syntax with React.createElement to be valid in a .ts file.
export const SKILLS: Skill[] = [
  { name: 'React', icon: React.createElement(ReactIcon, { className: "w-8 h-8" }) },
  { name: 'TypeScript', icon: React.createElement(CodeIcon, { className: "w-8 h-8" }) },
  { name: 'Node.js', icon: React.createElement(DatabaseIcon, { className: "w-8 h-8" }) },
  { name: 'Tailwind CSS', icon: React.createElement(PaletteIcon, { className: "w-8 h-8" }) },
  { name: 'Next.js', icon: React.createElement(CodeIcon, { className: "w-8 h-8" }) },
  { name: 'GraphQL', icon: React.createElement(DatabaseIcon, { className: "w-8 h-8" }) },
  { name: 'Figma', icon: React.createElement(PenToolIcon, { className: "w-8 h-8" }) },
  { name: 'Git', icon: React.createElement(GitBranchIcon, { className: "w-8 h-8" }) },
  { name: 'Vercel', icon: React.createElement(CloudIcon, { className: "w-8 h-8" }) },
];

export const PROJECTS: Project[] = [
  {
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce site with a modern UI, product catalog, shopping cart, and checkout process, built with Next.js and Stripe integration.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    imageUrl: 'https://picsum.photos/seed/ecomm/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets using D3.js and Recharts, providing real-time insights and customizable reports.',
    tags: ['React', 'TypeScript', 'D3.js', 'Recharts', 'Styled Components'],
    imageUrl: 'https://picsum.photos/seed/dashboard/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    title: 'SaaS Project Management Tool',
    description: 'A collaborative project management application with features like task boards, team chat, and file sharing, powered by a Node.js backend.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    imageUrl: 'https://picsum.photos/seed/saas/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    title: 'AI-Powered Content Generator',
    description: 'A web app utilizing the Gemini API to generate creative content, from blog posts to social media captions, with a clean and intuitive user interface.',
    tags: ['React', 'Gemini API', 'TypeScript', 'Vercel'],
    imageUrl: 'https://picsum.photos/seed/ai/600/400',
    liveUrl: '#',
    sourceUrl: '#',
  },
];
