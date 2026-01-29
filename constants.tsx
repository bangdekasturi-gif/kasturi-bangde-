
import { Module } from './types';

export const MODULES: Module[] = [
  {
    id: 'illustration',
    title: 'ILLUSTRATION',
    description: 'A collection of illustration-led projects exploring storytelling and expression.',
    previewImage: 'https://picsum.photos/seed/illu1/800/1000',
    projects: [
      { id: 'illu-1', title: 'Digital Portraits', description: 'Exploration of line work.', imageUrl: 'https://picsum.photos/seed/p1/600/800' },
      { id: 'illu-2', title: 'Editorial Story', description: 'Visualizing current events.', imageUrl: 'https://picsum.photos/seed/p2/600/800' },
      { id: 'illu-3', title: 'Character Design', description: 'Concept art for gaming.', imageUrl: 'https://picsum.photos/seed/p3/600/800' },
    ]
  },
  {
    id: 'typography',
    title: 'TYPOGRAPHY',
    description: 'Where letters meet emotion. Experimental layout and motion type.',
    previewImage: 'https://picsum.photos/seed/typo1/800/1000',
    projects: [
      { id: 'typo-1', title: 'Kinetic Type', description: 'Animating the alphabet.', imageUrl: 'https://picsum.photos/seed/t1/600/800' },
      { id: 'typo-2', title: 'Branding Project', description: 'Custom font face design.', imageUrl: 'https://picsum.photos/seed/t2/600/800' },
      { id: 'typo-3', title: 'Poster Series', description: 'Bold Swiss-inspired grids.', imageUrl: 'https://picsum.photos/seed/t3/600/800' },
    ]
  },
  {
    id: 'ai-experiments',
    title: 'AI & EXPERIMENTS',
    description: 'Exploring the intersection of generative AI and human creativity.',
    previewImage: 'https://picsum.photos/seed/ai1/800/1000',
    projects: [
      { id: 'ai-1', title: 'Stable Diffusion Flows', description: 'Prompt-based iterative design.', imageUrl: 'https://picsum.photos/seed/a1/600/800' },
      { id: 'ai-2', title: 'Hybrid Realities', description: 'Photo-manipulation with Midjourney.', imageUrl: 'https://picsum.photos/seed/a2/600/800' },
      { id: 'ai-3', title: 'Parametric Patterns', description: 'AI generated visual noise.', imageUrl: 'https://picsum.photos/seed/a3/600/800' },
    ]
  }
];
