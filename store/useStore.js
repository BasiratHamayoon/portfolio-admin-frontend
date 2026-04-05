import { create } from 'zustand';
import api from '@/lib/axios';

export const useStore = create((set) => ({
  // --- UI STATE (SIDEBAR TOGGLE) ---
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  // --- DATA STATE (SKILLS) ---
  skills: [],
  isLoading: false,

  fetchSkills: async () => {
    set({ isLoading: true });
    try {
      const res = await api.get('/skills');
      set({ skills: res.data });
    } finally {
      set({ isLoading: false });
    }
  },

  addSkill: async (data) => {
    const res = await api.post('/skills', data);
    set((state) => ({ skills: [...state.skills, res.data] }));
  },

  deleteSkill: async (id) => {
    await api.delete(`/skills/${id}`);
    set((state) => ({ skills: state.skills.filter((s) => s._id !== id) }));
  },
}));