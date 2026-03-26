import { create } from 'zustand';

export const useStore = create((set) => ({
  color: '#000000',
  lineWidth: 5,
  toolMode: 'draw',

  setColor: (color) => set({ color }),
  setLineWidth: (width) => set({ lineWidth: width }),
  setToolMode: (tool) => set({ toolMode: tool }),
}));