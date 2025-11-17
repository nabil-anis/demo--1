import type React from 'react';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  sourceUrl?: string;
}

export interface Skill {
  name: string;
  // Fix: Use React.ReactElement instead of JSX.Element to avoid namespace errors.
  icon: React.ReactElement;
}
