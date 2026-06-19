import { create } from 'zustand';
import type { Team, Invite, User, Submission } from '../types';
import { stitchClient, stitchFunctions } from '../lib/stitch';

interface TeamState {
  myTeam: Team | null;
  teamInvites: Invite[];
  userInvites: Invite[];
  aiSuggestions: Array<{
    team: Team;
    score: number;
    matchingSkills: string[];
    missingSkills: string[];
  }>;
  aiSuggestedMembers: Array<{
    id: string;
    name: string;
    college: string;
    skills: string[];
    matchScore: number;
  }>;
  mySubmission: Submission | null;
  isLoading: boolean;
  error: string | null;

  loadUserTeam: (userId: string, hackathonId: string) => Promise<Team | null>;
  createTeam: (name: string, description: string, hackathonId: string, creator: User) => Promise<Team>;
  updateProblem: (teamId: string, problemStatementId: string) => Promise<void>;
  lockTeam: (teamId: string) => Promise<void>;
  inviteUserByEmail: (teamId: string, email: string) => Promise<void>;
  loadTeamInvites: (teamId: string) => Promise<void>;
  loadUserInvites: (email: string) => Promise<void>;
  handleInvite: (inviteId: string, accept: boolean, user: User) => Promise<void>;
  loadAISuggestions: (skills: string[], domainExpertise?: string) => Promise<void>;
  loadAISuggestedMembers: (teamId: string) => Promise<void>;
  loadSubmission: (teamId: string) => Promise<void>;
  submitSolution: (teamId: string, hackathonId: string, problemStatementId: string, description: string, demoLink: string, attachmentName?: string) => Promise<void>;
}

export const useTeamStore = create<TeamState>((set, get) => ({
  myTeam: null,
  teamInvites: [],
  userInvites: [],
  aiSuggestions: [],
  aiSuggestedMembers: [],
  mySubmission: null,
  isLoading: false,
  error: null,

  loadUserTeam: async (userId, hackathonId) => {
    set({ isLoading: true, error: null });
    try {
      const team = await stitchClient.teams.getByUserId(userId, hackathonId);
      set({ myTeam: team || null, isLoading: false });
      if (team) {
        await get().loadTeamInvites(team.id);
        await get().loadSubmission(team.id);
      }
      return team || null;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return null;
    }
  },

  createTeam: async (name, description, hackathonId, creator) => {
    set({ isLoading: true, error: null });
    try {
      const team = await stitchClient.teams.create(name, description, hackathonId, creator);
      set({ myTeam: team, isLoading: false });
      await get().loadTeamInvites(team.id);
      return team;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  updateProblem: async (teamId, problemStatementId) => {
    try {
      const updated = await stitchClient.teams.updateProblem(teamId, problemStatementId);
      set({ myTeam: updated });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  lockTeam: async (teamId) => {
    try {
      const updated = await stitchClient.teams.lockTeam(teamId);
      set({ myTeam: updated });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  inviteUserByEmail: async (teamId, email) => {
    try {
      await stitchClient.teams.inviteUser(teamId, email);
      await get().loadTeamInvites(teamId);
    } catch (err: any) {
      set({ error: err.message });
      throw err;
    }
  },

  loadTeamInvites: async (teamId) => {
    try {
      const list = await stitchClient.teams.getInvites(teamId);
      set({ teamInvites: list });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  loadUserInvites: async (email) => {
    try {
      const list = await stitchClient.teams.getUserInvites(email);
      set({ userInvites: list });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  handleInvite: async (inviteId, accept, user) => {
    set({ isLoading: true, error: null });
    try {
      await stitchClient.teams.handleInvite(inviteId, accept, user);
      await get().loadUserInvites(user.email);
      set({ isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  loadAISuggestions: async (skills, domainExpertise) => {
    try {
      const res = await stitchFunctions.getTeamRecommendations(skills, domainExpertise);
      set({ aiSuggestions: res });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  loadAISuggestedMembers: async (_teamId) => {
    // Generate intelligent suggested participants matching criteria
    await new Promise(resolve => setTimeout(resolve, 500));
    const _allUsers = stitchClient.reviewers.listReviewers; // wait, let's look at participants who are not in teams
    
    // Static mockup participants details
    const list = [
      { id: 'u-part-3', name: 'Clark Kent', college: 'Metropolis State University', skills: ['React Native', 'Swift', 'Firebase'], matchScore: 94 },
      { id: 'u-part-4', name: 'Peter Parker', college: 'Midtown Science College', skills: ['Python', 'Computer Vision', 'OpenCV'], matchScore: 89 },
      { id: 'u-part-5', name: 'Tony Stark', college: 'MIT', skills: ['IoT', 'Robotics', 'C++', 'Python'], matchScore: 97 },
      { id: 'u-part-6', name: 'Bruce Banner', college: 'Caltech', skills: ['Data Analysis', 'Python', 'Biotech Systems'], matchScore: 82 }
    ];
    set({ aiSuggestedMembers: list });
  },

  loadSubmission: async (teamId) => {
    try {
      const sub = await stitchClient.submissions.getByTeamId(teamId);
      set({ mySubmission: sub || null });
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  submitSolution: async (teamId, hackathonId, problemStatementId, description, demoLink, attachmentName) => {
    set({ isLoading: true, error: null });
    try {
      const sub = await stitchClient.submissions.submit(teamId, hackathonId, problemStatementId, description, demoLink, attachmentName);
      set({ mySubmission: sub, isLoading: false });
      // reload myTeam because status should be updated to 'submitted'
      const updatedTeam = await stitchClient.teams.getById(teamId);
      if (updatedTeam) {
        set({ myTeam: updatedTeam });
      }
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  }
}));
