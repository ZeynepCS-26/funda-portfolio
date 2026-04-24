export interface GraphNodeData {
  id: string;
  label: string;
  category: 'Languages' | 'Frameworks' | 'Concepts' | 'Tools';
  weight: number;
}

export interface GraphLinkData {
  source: string;
  target: string;
  value: number;
}

export const skillsNodes: GraphNodeData[] = [
  { id: '1', label: 'Algorithms', category: 'Concepts', weight: 8 },
  { id: '2', label: 'OOP', category: 'Concepts', weight: 6 },
  { id: '3', label: 'React', category: 'Frameworks', weight: 7 },
  { id: '4', label: 'Next.js', category: 'Frameworks', weight: 6 },
  { id: '5', label: 'Three.js', category: 'Frameworks', weight: 5 },
  { id: '6', label: 'Design Systems', category: 'Concepts', weight: 5 },
  { id: '7', label: 'TypeScript', category: 'Languages', weight: 7 },
  { id: '8', label: 'Node.js', category: 'Languages', weight: 6 },
  { id: '9', label: 'PostgreSQL', category: 'Tools', weight: 4 },
  { id: '10', label: 'Figma', category: 'Tools', weight: 4 },
  { id: '11', label: 'GSAP', category: 'Tools', weight: 5 },
  { id: '12', label: 'System Arch.', category: 'Concepts', weight: 6 },
];

export const skillsLinks: GraphLinkData[] = [
  { source: '1', target: '2', value: 2 },
  { source: '2', target: '7', value: 2 },
  { source: '7', target: '3', value: 4 },
  { source: '3', target: '4', value: 4 },
  { source: '4', target: '8', value: 2 },
  { source: '8', target: '9', value: 2 },
  { source: '7', target: '5', value: 2 },
  { source: '5', target: '11', value: 2 },
  { source: '6', target: '10', value: 3 },
  { source: '6', target: '3', value: 2 },
  { source: '12', target: '1', value: 1 },
  { source: '12', target: '8', value: 3 },
];
