import { create } from 'zustand';

interface SiteStore {
  theme: 'light' | 'dark';
  activeSection: string;
  cursorState: 'default' | 'hover' | 'drag' | 'click';
  nodeGraphState: { 
    activeNode: string | null; 
    zoom: number; 
  };
  audioEnabled: boolean;
  mousePosition: { x: number; y: number };
  
  // Actions
  setTheme: (theme: 'light' | 'dark') => void;
  setActiveSection: (section: string) => void;
  setCursorState: (state: 'default' | 'hover' | 'drag' | 'click') => void;
  setNodeGraphState: (state: Partial<{ activeNode: string | null; zoom: number }>) => void;
  toggleAudio: () => void;
  setMousePosition: (pos: { x: number; y: number }) => void;
}

export const useStore = create<SiteStore>((set) => ({
  theme: 'light',
  activeSection: 'hero',
  cursorState: 'default',
  nodeGraphState: {
    activeNode: null,
    zoom: 1,
  },
  audioEnabled: false,
  mousePosition: { x: 0, y: 0 },

  setTheme: (theme) => set({ theme }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setCursorState: (cursorState) => set({ cursorState }),
  setNodeGraphState: (newState) => set((state) => ({ 
    nodeGraphState: { ...state.nodeGraphState, ...newState } 
  })),
  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),
  setMousePosition: (mousePosition) => set({ mousePosition }),
}));
