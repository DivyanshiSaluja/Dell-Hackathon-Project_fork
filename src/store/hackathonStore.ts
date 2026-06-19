import { create } from 'zustand';
import type { 
  Hackathon, Registration, Team, Submission, 
  User, ReviewerAssignment, Evaluation 
} from '../types';
import { stitchClient, stitchFunctions } from '../lib/stitch';

interface HackathonState {
  hackathons: Hackathon[];
  activeHackathon: Hackathon | null;
  registrations: Registration[];
  submissions: Submission[];
  reviewers: User[];
  assignments: ReviewerAssignment[];
  evaluations: Evaluation[];
  biasAlerts: any[];
  
  analytics: {
    registrationsOverTime: Array<{ date: string; count: number }>;
    problemPopularity: Array<{ title: string; count: number }>;
    funnelData: Array<{ name: string; value: number }>;
    teamSizeDistribution: Array<{ size: string; count: number }>;
  } | null;

  isLoading: boolean;
  error: string | null;

  loadHackathons: () => Promise<void>;
  loadHackathon: (id: string) => Promise<Hackathon>;
  createHackathon: (hack: Omit<Hackathon, 'id' | 'status' | 'createdAt' | 'createdBy'>, userId: string) => Promise<Hackathon>;
  loadRegistrations: (hackathonId: string) => Promise<void>;
  registerForHackathon: (data: Omit<Registration, 'id' | 'registrationDate' | 'flagStatus' | 'duplicateFields' | 'duplicateMatchesWith'>) => Promise<Registration>;
  loadSubmissions: (hackathonId: string) => Promise<void>;
  loadReviewers: () => Promise<void>;
  loadAssignments: (hackathonId: string) => Promise<void>;
  assignReviewer: (hackathonId: string, reviewerId: string, teamId: string) => Promise<void>;
  unassignReviewer: (hackathonId: string, reviewerId: string, teamId: string) => Promise<void>;
  loadEvaluations: (hackathonId: string) => Promise<void>;
  submitEvaluation: (hackathonId: string, teamId: string, reviewerId: string, rubricScores: Record<string, number>, totalScore: number, feedback?: string) => Promise<void>;
  loadAnalytics: (hackathonId: string) => Promise<void>;
  loadBiasAlerts: (hackathonId: string) => Promise<void>;
}

export const useHackathonStore = create<HackathonState>((set, get) => ({
  hackathons: [],
  activeHackathon: null,
  registrations: [],
  submissions: [],
  reviewers: [],
  assignments: [],
  evaluations: [],
  biasAlerts: [],
  analytics: null,
  isLoading: false,
  error: null,

  loadHackathons: async () => {
    set({ isLoading: true, error: null });
    try {
      const list = await stitchClient.hackathons.list();
      set({ hackathons: list, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  loadHackathon: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const hack = await stitchClient.hackathons.getById(id);
      if (!hack) throw new Error('Hackathon not found');
      set({ activeHackathon: hack, isLoading: false });
      return hack;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  createHackathon: async (hack, userId) => {
    set({ isLoading: true, error: null });
    try {
      const newHack = await stitchClient.hackathons.create(hack, userId);
      // reload
      const list = await stitchClient.hackathons.list();
      set({ hackathons: list, isLoading: false });
      return newHack;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  loadRegistrations: async (hackathonId) => {
    set({ isLoading: true, error: null });
    try {
      const regs = await stitchClient.registrations.list(hackathonId);
      set({ registrations: regs, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  registerForHackathon: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const reg = await stitchClient.registrations.register(data);
      // reload registrations
      const regs = await stitchClient.registrations.list(data.hackathonId);
      set({ registrations: regs, isLoading: false });
      return reg;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  loadSubmissions: async (hackathonId) => {
    set({ isLoading: true, error: null });
    try {
      const subs = await stitchClient.submissions.list(hackathonId);
      set({ submissions: subs, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  loadReviewers: async () => {
    set({ isLoading: true });
    try {
      const revs = await stitchClient.reviewers.listReviewers();
      set({ reviewers: revs, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  loadAssignments: async (hackathonId) => {
    try {
      const list = await stitchClient.reviewers.listAssignments(hackathonId);
      set({ assignments: list });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  assignReviewer: async (hackathonId, reviewerId, teamId) => {
    try {
      await stitchClient.reviewers.assign(hackathonId, reviewerId, teamId);
      const list = await stitchClient.reviewers.listAssignments(hackathonId);
      set({ assignments: list });
      // recalculate bias
      await get().loadBiasAlerts(hackathonId);
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  unassignReviewer: async (hackathonId, reviewerId, teamId) => {
    try {
      await stitchClient.reviewers.unassign(hackathonId, reviewerId, teamId);
      const list = await stitchClient.reviewers.listAssignments(hackathonId);
      set({ assignments: list });
      // recalculate bias
      await get().loadBiasAlerts(hackathonId);
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  loadEvaluations: async (hackathonId) => {
    set({ isLoading: true });
    try {
      const list = await stitchClient.evaluations.list(hackathonId);
      set({ evaluations: list, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  submitEvaluation: async (hackathonId, teamId, reviewerId, rubricScores, totalScore, feedback) => {
    set({ isLoading: true, error: null });
    try {
      await stitchClient.evaluations.submit(hackathonId, teamId, reviewerId, rubricScores, totalScore, feedback);
      const list = await stitchClient.evaluations.list(hackathonId);
      set({ evaluations: list, isLoading: false });
      // recalculate bias and analytics
      await get().loadBiasAlerts(hackathonId);
      await get().loadAnalytics(hackathonId);
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  loadAnalytics: async (hackathonId) => {
    try {
      const stats = await stitchFunctions.getAnalytics(hackathonId);
      set({ analytics: stats });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  loadBiasAlerts: async (hackathonId) => {
    try {
      const alerts = await stitchFunctions.detectBias(hackathonId);
      set({ biasAlerts: alerts });
    } catch (err: any) {
      set({ error: err.message });
    }
  }
}));
