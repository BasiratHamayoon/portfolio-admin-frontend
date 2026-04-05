import { create } from 'zustand';
import api from '@/lib/axios';
import Cookies from 'js-cookie';

export const useStore = create((set) => ({
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  themeColor: "0.627 0.135 192.312",
  setThemeColor: (color) => {
    document.documentElement.style.setProperty("--primary", `oklch(${color})`);
    document.documentElement.style.setProperty("--ring", `oklch(${color})`);
    localStorage.setItem("theme-color", color);
    set({ themeColor: color });
  },
  initTheme: () => {
    const savedColor = localStorage.getItem("theme-color");
    if (savedColor) {
      document.documentElement.style.setProperty("--primary", `oklch(${savedColor})`);
      document.documentElement.style.setProperty("--ring", `oklch(${savedColor})`);
      set({ themeColor: savedColor });
    }
  },

  skills: [],
  isLoading: false,

  fetchSkills: async () => {
    set({ isLoading: true });
    try {
      const res = await api.get('/skills');
      set({ skills: res.data });
    } finally { set({ isLoading: false }); }
  },

  addSkill: async (data) => {
    const res = await api.post('/skills', data);
    set((state) => ({ skills: [...state.skills, res.data] }));
  },

  deleteSkill: async (id) => {
    await api.delete(`/skills/${id}`);
    set((state) => ({ skills: state.skills.filter((s) => s._id !== id) }));
  },

  projects: [],
  isLoadingProjects: false,

  fetchProjects: async () => {
    set({ isLoadingProjects: true });
    try {
      const res = await api.get('/projects');
      set({ projects: res.data });
    } finally { set({ isLoadingProjects: false }); }
  },

  addProject: async (formData) => {
    const res = await api.post('/projects', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    set((state) => ({ projects: [res.data, ...state.projects] }));
  },

  deleteProject: async (id) => {
    await api.delete(`/projects/${id}`);
    set((state) => ({ projects: state.projects.filter((p) => p._id !== id) }));
  },

  certificates: [],
  isLoadingCertificates: false,

  fetchCertificates: async () => {
    set({ isLoadingCertificates: true });
    try {
      const res = await api.get('/certificates');
      set({ certificates: res.data });
    } finally { set({ isLoadingCertificates: false }); }
  },

  addCertificate: async (formData) => {
    const res = await api.post('/certificates', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    set((state) => ({ certificates: [res.data, ...state.certificates] }));
  },

  deleteCertificate: async (id) => {
    await api.delete(`/certificates/${id}`);
    set((state) => ({ certificates: state.certificates.filter((c) => c._id !== id) }));
  },

  cv: null,
  isLoadingCv: false,

  fetchCv: async () => {
    set({ isLoadingCv: true });
    try {
      const res = await api.get('/cv');
      set({ cv: res.data });
    } finally { set({ isLoadingCv: false }); }
  },

  uploadCv: async (formData) => {
    const res = await api.post('/cv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    set({ cv: res.data });
  },

  deleteCv: async () => {
    await api.delete('/cv');
    set({ cv: null });
  },

  messages: [],
  isLoadingMessages: false,

  fetchMessages: async () => {
    set({ isLoadingMessages: true });
    try {
      const res = await api.get('/contact');
      set({ messages: res.data });
    } finally { set({ isLoadingMessages: false }); }
  },

  deleteMessage: async (id) => {
    await api.delete(`/contact/${id}`);
    set((state) => ({ messages: state.messages.filter((m) => m._id !== id) }));
  },

  languages: [],
  isLoadingLanguages: false,

  fetchLanguages: async () => {
    set({ isLoadingLanguages: true });
    try {
      const res = await api.get('/languages');
      set({ languages: res.data });
    } finally { set({ isLoadingLanguages: false }); }
  },

  addLanguage: async (data) => {
    const res = await api.post('/languages', data);
    set((state) => ({ languages: [...state.languages, res.data] }));
  },

  deleteLanguage: async (id) => {
    await api.delete(`/languages/${id}`);
    set((state) => ({ languages: state.languages.filter((l) => l._id !== id) }));
  },

  experiences: [],
  isLoadingExperiences: false,

  fetchExperiences: async () => {
    set({ isLoadingExperiences: true });
    try {
      const res = await api.get('/experience');
      set({ experiences: res.data });
    } finally { set({ isLoadingExperiences: false }); }
  },

  addExperience: async (data) => {
    const res = await api.post('/experience', data);
    set((state) => ({ experiences: [res.data, ...state.experiences] }));
  },

  deleteExperience: async (id) => {
    await api.delete(`/experience/${id}`);
    set((state) => ({ experiences: state.experiences.filter((e) => e._id !== id) }));
  },

  admin: null,
  isLoadingAdmin: false,

  fetchAdmin: async () => {
    set({ isLoadingAdmin: true });
    try {
      const res = await api.get('/auth/me');
      set({ admin: res.data });
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoadingAdmin: false });
    }
  },

  updatePassword: async (data) => {
    await api.put('/auth/password', data);
  },

  logout: () => {
    Cookies.remove("adminToken");
    set({ admin: null });
    window.location.href = "/login";
  }
}));