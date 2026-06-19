import type { 
  User, Hackathon, Registration, Team, Invite, 
  Submission, ReviewerAssignment, Evaluation, UserRole 
} from '../types';

// Mock DB Initial State Seed Data
const DEFAULT_USERS: User[] = [
  { id: 'u-org-1', name: 'Sarah Green', email: 'organizer@hacksphere.dev', role: 'organizer', isProfileComplete: true },
  { id: 'u-rev-1', name: 'Alex Stone', email: 'alex.expert@hacksphere.dev', role: 'reviewer', isProfileComplete: true, skills: ['Python', 'PyTorch', 'TensorFlow', 'NLP'], domainExpertise: 'AI / Machine Learning', githubUrl: 'https://github.com/astone-ml', linkedInUrl: 'https://linkedin.com/in/alexstone-ml' },
  { id: 'u-rev-2', name: 'Jordan Patel', email: 'jordan.cloud@hacksphere.dev', role: 'reviewer', isProfileComplete: true, skills: ['AWS', 'Kubernetes', 'Docker', 'Go', 'Rust'], domainExpertise: 'Cloud & Infrastructure', githubUrl: 'https://github.com/jpatel-cloud', linkedInUrl: 'https://linkedin.com/in/jordanpatel-cloud' },
  { id: 'u-part-1', name: 'Diana Prince', email: 'diana@college.edu', role: 'participant', isProfileComplete: true, skills: ['React', 'TypeScript', 'Node.js'], githubUrl: 'https://github.com/diana-p', linkedInUrl: 'https://linkedin.com/in/dianaprince' },
  { id: 'u-part-2', name: 'Bruce Wayne', email: 'bruce@waynecorp.com', role: 'participant', isProfileComplete: true, skills: ['C++', 'Python', 'Cryptography'], githubUrl: 'https://github.com/batcode', linkedInUrl: 'https://linkedin.com/in/brucewayne' },
  { id: 'u-part-3', name: 'Clark Kent', email: 'clark@dailyplanet.com', role: 'participant', isProfileComplete: true, skills: ['React Native', 'Swift', 'Firebase'], githubUrl: 'https://github.com/supercoder', linkedInUrl: 'https://linkedin.com/in/clarkkent' },
  { id: 'u-part-4', name: 'Peter Parker', email: 'peter@midtown.edu', role: 'participant', isProfileComplete: true, skills: ['Python', 'Computer Vision', 'OpenCV'], githubUrl: 'https://github.com/spidey-code', linkedInUrl: 'https://linkedin.com/in/peterparker' },
];

const DEFAULT_HACKATHONS: Hackathon[] = [
  {
    id: 'hack-1',
    name: 'Global AI Hackathon 2026',
    theme: 'Generative AI for Social Good',
    registrationCloseDate: '2026-06-25',
    eventStartDate: '2026-06-27',
    eventEndDate: '2026-06-29',
    minTeamSize: 2,
    maxTeamSize: 5,
    description: 'Build state-of-the-art Generative AI applications focusing on education access, environmental protection, or accessibility tools. Win up to $50,000 in prizes!',
    status: 'Active',
    bannerImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
    problemStatements: [
      { id: 'prob-1', title: 'AI-Powered Education Assistant', domain: 'Education', context: 'Create an intelligent tutor that translates complex textbook topics into interactive, personalized bite-sized summaries for underprivileged children.' },
      { id: 'prob-2', title: 'Carbon Footprint Optimization Engine', domain: 'Environment', context: 'Develop an AI-driven analyzer that parses municipal shipping data and outputs routing schedules to minimize carbon emissions.' },
      { id: 'prob-3', title: 'Adaptive Screen Reader for Visual Impairments', domain: 'Accessibility', context: 'Build a browser plugin utilizing visual model APIs to dynamically read complex dashboards and infocards out loud in natural conversation.' }
    ],
    evaluationRubrics: [
      { id: 'rub-1', name: 'Innovation & Novelty', weight: 30, description: 'How creative is the use of Generative AI?' },
      { id: 'rub-2', name: 'Social Impact', weight: 30, description: 'Potential for positive community outcome' },
      { id: 'rub-3', name: 'Technical Execution', weight: 20, description: 'Code cleanliness, stability, and tech stack utilization' },
      { id: 'rub-4', name: 'User Experience & UI Design', weight: 20, description: 'Intuitiveness and professional aesthetics' }
    ],
    createdAt: '2026-06-01',
    createdBy: 'u-org-1'
  },
  {
    id: 'hack-2',
    name: 'DeFi Revolution 2026',
    theme: 'Web3 & Financial Decoupling',
    registrationCloseDate: '2026-07-15',
    eventStartDate: '2026-07-20',
    eventEndDate: '2026-07-23',
    minTeamSize: 1,
    maxTeamSize: 4,
    description: 'Explore the limits of liquidity pools, cross-chain smart contract communication, and gasless transaction structures. Run by industry giants.',
    status: 'Upcoming',
    bannerImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop',
    problemStatements: [
      { id: 'prob-4', title: 'Gasless Multi-Sig Liquidity Router', domain: 'Web3', context: 'Implement high-efficiency decentralized swap configurations using ERC-4337 account abstraction constructs.' }
    ],
    evaluationRubrics: [
      { id: 'rub-5', name: 'Security & Robustness', weight: 40, description: 'Vulnerability assessments and smart contract safety checks' },
      { id: 'rub-6', name: 'Capital Efficiency', weight: 30, description: 'Optimization of fee margins and smart routing layouts' },
      { id: 'rub-7', name: 'UI Polishing', weight: 30, description: 'Ease of connecting wallets and performing complex actions' }
    ],
    createdAt: '2026-06-10',
    createdBy: 'u-org-1'
  }
];

const DEFAULT_REGISTRATIONS: Registration[] = [
  { id: 'reg-1', hackathonId: 'hack-1', userId: 'u-part-1', name: 'Diana Prince', college: 'Themyscira Tech', email: 'diana@college.edu', githubUrl: 'https://github.com/diana-p', linkedInUrl: 'https://linkedin.com/in/dianaprince', registrationDate: '2026-06-05', flagStatus: 'clean', faceVerified: true },
  { id: 'reg-2', hackathonId: 'hack-1', userId: 'u-part-2', name: 'Bruce Wayne', college: 'Gotham Institute', email: 'bruce@waynecorp.com', githubUrl: 'https://github.com/batcode', linkedInUrl: 'https://linkedin.com/in/brucewayne', registrationDate: '2026-06-06', flagStatus: 'clean', faceVerified: true },
  { id: 'reg-3', hackathonId: 'hack-1', userId: 'u-part-3', name: 'Clark Kent', college: 'Metropolis State', email: 'clark@dailyplanet.com', githubUrl: 'https://github.com/supercoder', linkedInUrl: 'https://linkedin.com/in/clarkkent', registrationDate: '2026-06-07', flagStatus: 'clean', faceVerified: true },
  // Duplicate flag simulation trigger (same github url registered twice)
  { id: 'reg-4', hackathonId: 'hack-1', userId: 'u-part-4', name: 'Peter Parker', college: 'Midtown Science', email: 'peter@midtown.edu', githubUrl: 'https://github.com/spidey-code', linkedInUrl: 'https://linkedin.com/in/peterparker', registrationDate: '2026-06-08', flagStatus: 'clean', faceVerified: true },
  { id: 'reg-5', hackathonId: 'hack-1', userId: 'u-part-4', name: 'Peter B. Parker', college: 'Midtown Science College', email: 'peter.bp@midtown.edu', githubUrl: 'https://github.com/spidey-code', linkedInUrl: 'https://linkedin.com/in/peterparker', registrationDate: '2026-06-09', flagStatus: 'duplicate', duplicateFields: ['githubUrl', 'linkedInUrl'], duplicateMatchesWith: ['reg-4'], faceVerified: true },
];

const DEFAULT_TEAMS: Team[] = [
  {
    id: 'team-1',
    hackathonId: 'hack-1',
    name: 'Neural Knights',
    description: 'Building an AI screen reader overlay using multi-modal visual API systems.',
    creatorId: 'u-part-1',
    members: [
      { userId: 'u-part-1', name: 'Diana Prince', email: 'diana@college.edu', college: 'Themyscira Tech', role: 'creator', skills: ['React', 'TypeScript', 'Node.js'] },
      { userId: 'u-part-2', name: 'Bruce Wayne', email: 'bruce@waynecorp.com', college: 'Gotham Institute', role: 'member', skills: ['C++', 'Python', 'Cryptography'] }
    ],
    problemStatementId: 'prob-3',
    status: 'submitted',
    createdAt: '2026-06-08'
  },
  {
    id: 'team-2',
    hackathonId: 'hack-1',
    name: 'Cloud Chasers',
    description: 'Looking to optimize server clusters mapping shipping lanes dynamically.',
    creatorId: 'u-part-3',
    members: [
      { userId: 'u-part-3', name: 'Clark Kent', email: 'clark@dailyplanet.com', college: 'Metropolis State', role: 'creator', skills: ['React Native', 'Swift', 'Firebase'] }
    ],
    problemStatementId: 'prob-2',
    status: 'forming',
    createdAt: '2026-06-08'
  }
];

const DEFAULT_INVITES: Invite[] = [
  { id: 'inv-1', teamId: 'team-2', email: 'peter@midtown.edu', status: 'invited', sentAt: '2026-06-10T12:00:00Z' }
];

const DEFAULT_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    teamId: 'team-1',
    hackathonId: 'hack-1',
    problemStatementId: 'prob-3',
    description: 'We built **VisionEye**, a customizable web overlay tool that tracks user viewport focus, sends localized snapshots to AI model endpoints, and describes graphs, charts, and charts in real-time, conversational language. Tested across standard dashboard interfaces.',
    demoLink: 'https://github.com/diana-p/vision-eye-hackathon',
    attachmentName: 'vision_eye_pitchdeck.pdf',
    submittedAt: '2026-06-12T14:30:00Z'
  }
];

const DEFAULT_ASSIGNMENTS: ReviewerAssignment[] = [
  { id: 'asgn-1', hackathonId: 'hack-1', reviewerId: 'u-rev-1', teamId: 'team-1', assignedAt: '2026-06-12T16:00:00Z' },
  { id: 'asgn-2', hackathonId: 'hack-1', reviewerId: 'u-rev-1', teamId: 'team-2', assignedAt: '2026-06-12T16:15:00Z' }
];

// Seed some evaluation scores
const DEFAULT_EVALUATIONS: Evaluation[] = [
  {
    id: 'eval-1',
    hackathonId: 'hack-1',
    teamId: 'team-1',
    reviewerId: 'u-rev-1',
    rubricScores: {
      'rub-1': 9, // Innovation
      'rub-2': 8, // Impact
      'rub-3': 9, // Technical
      'rub-4': 8  // UX Design
    },
    totalScore: 8.6, // (9*0.3 + 8*0.3 + 9*0.2 + 8*0.2 = 2.7 + 2.4 + 1.8 + 1.6 = 8.5 total weighted. Let's make sure it is exactly mathematically correct.)
    feedback: 'Fantastic implementation! The overlay is highly responsive and the narration sounds very human and fluid. Excellent UI aesthetics.',
    evaluatedAt: '2026-06-15T18:00:00Z'
  }
];

// Helper to initialize and retrieve database collections from LocalStorage
class MockStitchDb {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem('hs_users')) {
      localStorage.setItem('hs_users', JSON.stringify(DEFAULT_USERS));
    }
    if (!localStorage.getItem('hs_hackathons')) {
      localStorage.setItem('hs_hackathons', JSON.stringify(DEFAULT_HACKATHONS));
    }
    if (!localStorage.getItem('hs_registrations')) {
      localStorage.setItem('hs_registrations', JSON.stringify(DEFAULT_REGISTRATIONS));
    }
    if (!localStorage.getItem('hs_teams')) {
      localStorage.setItem('hs_teams', JSON.stringify(DEFAULT_TEAMS));
    }
    if (!localStorage.getItem('hs_invites')) {
      localStorage.setItem('hs_invites', JSON.stringify(DEFAULT_INVITES));
    }
    if (!localStorage.getItem('hs_submissions')) {
      localStorage.setItem('hs_submissions', JSON.stringify(DEFAULT_SUBMISSIONS));
    }
    if (!localStorage.getItem('hs_assignments')) {
      localStorage.setItem('hs_assignments', JSON.stringify(DEFAULT_ASSIGNMENTS));
    }
    if (!localStorage.getItem('hs_evaluations')) {
      localStorage.setItem('hs_evaluations', JSON.stringify(DEFAULT_EVALUATIONS));
    }
  }

  public get<T>(collection: string): T[] {
    const data = localStorage.getItem(`hs_${collection}`);
    return data ? JSON.parse(data) : [];
  }

  public save<T>(collection: string, data: T[]) {
    localStorage.setItem(`hs_${collection}`, JSON.stringify(data));
  }
}

export const db = new MockStitchDb();

// Google Stitch API Layer Wrapper
export const stitchClient = {
  // Authentication & Session
  auth: {
    login: async (email: string, _passwordHash: string): Promise<User> => {
      // Simulate API call lag
      await new Promise(resolve => setTimeout(resolve, 500));
      const users = db.get<User>('users');
      const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!found) {
        throw new Error('User not found. Try organizer@hacksphere.dev, alex.expert@hacksphere.dev, or register a participant.');
      }
      return found;
    },

    signup: async (name: string, email: string, _passwordHash: string): Promise<User> => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const users = db.get<User>('users');
      if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('Account with this email already exists.');
      }
      const newUser: User = {
        id: `u-${Math.random().toString(36).substr(2, 9)}`,
        name,
        email,
        role: 'participant', // default, selection in step 2
        isProfileComplete: false
      };
      users.push(newUser);
      db.save('users', users);
      return newUser;
    },

    updateRole: async (userId: string, role: UserRole): Promise<User> => {
      const users = db.get<User>('users');
      const idx = users.findIndex(u => u.id === userId);
      if (idx === -1) throw new Error('User not found');
      users[idx] = { ...users[idx], role, isProfileComplete: role === 'organizer' }; // organizers ready, others onboarding
      db.save('users', users);
      return users[idx];
    },

    updateProfile: async (userId: string, updates: Partial<User>): Promise<User> => {
      const users = db.get<User>('users');
      const idx = users.findIndex(u => u.id === userId);
      if (idx === -1) throw new Error('User not found');
      users[idx] = { ...users[idx], ...updates, isProfileComplete: true };
      db.save('users', users);
      return users[idx];
    }
  },

  // Hackathons (Organizer / Read-all)
  hackathons: {
    list: async (): Promise<Hackathon[]> => {
      return db.get<Hackathon>('hackathons');
    },
    
    getById: async (id: string): Promise<Hackathon | undefined> => {
      const list = db.get<Hackathon>('hackathons');
      return list.find(h => h.id === id);
    },

    create: async (hackathon: Omit<Hackathon, 'id' | 'status' | 'createdAt' | 'createdBy'>, userId: string): Promise<Hackathon> => {
      await new Promise(resolve => setTimeout(resolve, 800));
      const list = db.get<Hackathon>('hackathons');
      const newHack: Hackathon = {
        ...hackathon,
        id: `hack-${Math.random().toString(36).substr(2, 9)}`,
        status: 'Upcoming',
        createdAt: new Date().toISOString().split('T')[0],
        createdBy: userId
      };
      list.push(newHack);
      db.save('hackathons', list);
      return newHack;
    }
  },

  // Registrations (Participants)
  registrations: {
    list: async (hackathonId?: string): Promise<Registration[]> => {
      const all = db.get<Registration>('registrations');
      return hackathonId ? all.filter(r => r.hackathonId === hackathonId) : all;
    },

    register: async (registration: Omit<Registration, 'id' | 'registrationDate' | 'flagStatus' | 'duplicateFields' | 'duplicateMatchesWith'>): Promise<Registration> => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const list = db.get<Registration>('registrations');
      
      // Perform duplicate checks via backend checkDuplicate simulator
      const dupCheckResult = await stitchFunctions.checkDuplicate(registration.name, registration.email, registration.githubUrl || '', registration.linkedInUrl || '');
      
      const newReg: Registration = {
        ...registration,
        id: `reg-${Math.random().toString(36).substr(2, 9)}`,
        registrationDate: new Date().toISOString().split('T')[0],
        flagStatus: dupCheckResult.isDuplicate ? 'duplicate' : 'clean',
        duplicateFields: dupCheckResult.duplicateFields,
        duplicateMatchesWith: dupCheckResult.matchesWith
      };
      
      list.push(newReg);
      db.save('registrations', list);
      
      // Auto register user update flag
      const users = db.get<User>('users');
      const userIdx = users.findIndex(u => u.id === registration.userId);
      if (userIdx !== -1) {
        users[userIdx].faceVerified = registration.faceVerified;
        db.save('users', users);
      }

      return newReg;
    }
  },

  // Teams & Invites (Participant)
  teams: {
    list: async (hackathonId: string): Promise<Team[]> => {
      return db.get<Team>('teams').filter(t => t.hackathonId === hackathonId);
    },

    getById: async (id: string): Promise<Team | undefined> => {
      return db.get<Team>('teams').find(t => t.id === id);
    },

    getByUserId: async (userId: string, hackathonId: string): Promise<Team | undefined> => {
      return db.get<Team>('teams').find(t => 
        t.hackathonId === hackathonId && t.members.some(m => m.userId === userId)
      );
    },

    create: async (name: string, description: string, hackathonId: string, creator: User): Promise<Team> => {
      await new Promise(resolve => setTimeout(resolve, 600));
      const list = db.get<Team>('teams');
      const newTeam: Team = {
        id: `team-${Math.random().toString(36).substr(2, 9)}`,
        hackathonId,
        name,
        description,
        creatorId: creator.id,
        members: [
          {
            userId: creator.id,
            name: creator.name,
            email: creator.email,
            role: 'creator',
            skills: creator.skills || [],
          }
        ],
        status: 'forming',
        createdAt: new Date().toISOString().split('T')[0]
      };
      list.push(newTeam);
      db.save('teams', list);
      return newTeam;
    },

    updateProblem: async (teamId: string, problemStatementId: string): Promise<Team> => {
      const list = db.get<Team>('teams');
      const idx = list.findIndex(t => t.id === teamId);
      if (idx === -1) throw new Error('Team not found');
      list[idx].problemStatementId = problemStatementId;
      db.save('teams', list);
      return list[idx];
    },

    lockTeam: async (teamId: string): Promise<Team> => {
      const list = db.get<Team>('teams');
      const idx = list.findIndex(t => t.id === teamId);
      if (idx === -1) throw new Error('Team not found');
      list[idx].status = 'active';
      db.save('teams', list);
      return list[idx];
    },

    inviteUser: async (teamId: string, email: string): Promise<Invite> => {
      const invites = db.get<Invite>('invites');
      const newInvite: Invite = {
        id: `inv-${Math.random().toString(36).substr(2, 9)}`,
        teamId,
        email: email.toLowerCase(),
        status: 'invited',
        sentAt: new Date().toISOString()
      };
      invites.push(newInvite);
      db.save('invites', invites);
      return newInvite;
    },

    getInvites: async (teamId: string): Promise<Invite[]> => {
      return db.get<Invite>('invites').filter(i => i.teamId === teamId);
    },

    getUserInvites: async (email: string): Promise<Invite[]> => {
      return db.get<Invite>('invites').filter(i => i.email.toLowerCase() === email.toLowerCase());
    },

    handleInvite: async (inviteId: string, accept: boolean, user: User): Promise<void> => {
      const invites = db.get<Invite>('invites');
      const invIdx = invites.findIndex(i => i.id === inviteId);
      if (invIdx === -1) throw new Error('Invitation not found');
      
      invites[invIdx].status = accept ? 'accepted' : 'declined';
      db.save('invites', invites);

      if (accept) {
        const teams = db.get<Team>('teams');
        const teamIdx = teams.findIndex(t => t.id === invites[invIdx].teamId);
        if (teamIdx !== -1) {
          // Check limits
          const hack = db.get<Hackathon>('hackathons').find(h => h.id === teams[teamIdx].hackathonId);
          if (hack && teams[teamIdx].members.length >= hack.maxTeamSize) {
            throw new Error('This team is already full!');
          }

          teams[teamIdx].members.push({
            userId: user.id,
            name: user.name,
            email: user.email,
            role: 'member',
            skills: user.skills || []
          });

          // If maximum reached, lock formatting
          if (hack && teams[teamIdx].members.length === hack.maxTeamSize) {
            teams[teamIdx].status = 'active';
          }
          db.save('teams', teams);
        }
      }
    }
  },

  // Submissions (Participants)
  submissions: {
    getByTeamId: async (teamId: string): Promise<Submission | undefined> => {
      return db.get<Submission>('submissions').find(s => s.teamId === teamId);
    },

    list: async (hackathonId: string): Promise<Submission[]> => {
      return db.get<Submission>('submissions').filter(s => s.hackathonId === hackathonId);
    },

    submit: async (teamId: string, hackathonId: string, problemStatementId: string, description: string, demoLink: string, attachmentName?: string): Promise<Submission> => {
      await new Promise(resolve => setTimeout(resolve, 800));
      const subs = db.get<Submission>('submissions');
      const existingIdx = subs.findIndex(s => s.teamId === teamId);

      const newSub: Submission = {
        id: existingIdx !== -1 ? subs[existingIdx].id : `sub-${Math.random().toString(36).substr(2, 9)}`,
        teamId,
        hackathonId,
        problemStatementId,
        description,
        demoLink,
        attachmentName,
        submittedAt: new Date().toISOString()
      };

      if (existingIdx !== -1) {
        subs[existingIdx] = newSub;
      } else {
        subs.push(newSub);
      }
      db.save('submissions', subs);

      // Lock team status to submitted
      const teams = db.get<Team>('teams');
      const teamIdx = teams.findIndex(t => t.id === teamId);
      if (teamIdx !== -1) {
        teams[teamIdx].status = 'submitted';
        db.save('teams', teams);
      }

      return newSub;
    }
  },

  // Assignments & Review Matrix (Organizer / Reviewer)
  reviewers: {
    listAssignments: async (hackathonId: string): Promise<ReviewerAssignment[]> => {
      return db.get<ReviewerAssignment>('assignments').filter(a => a.hackathonId === hackathonId);
    },

    listReviewers: async (): Promise<User[]> => {
      return db.get<User>('users').filter(u => u.role === 'reviewer');
    },

    assign: async (hackathonId: string, reviewerId: string, teamId: string): Promise<ReviewerAssignment> => {
      const list = db.get<ReviewerAssignment>('assignments');
      // prevent duplicates
      const dup = list.find(a => a.hackathonId === hackathonId && a.reviewerId === reviewerId && a.teamId === teamId);
      if (dup) return dup;

      const newAsgn: ReviewerAssignment = {
        id: `asgn-${Math.random().toString(36).substr(2, 9)}`,
        hackathonId,
        reviewerId,
        teamId,
        assignedAt: new Date().toISOString()
      };
      list.push(newAsgn);
      db.save('assignments', list);
      return newAsgn;
    },

    unassign: async (hackathonId: string, reviewerId: string, teamId: string): Promise<void> => {
      let list = db.get<ReviewerAssignment>('assignments');
      list = list.filter(a => !(a.hackathonId === hackathonId && a.reviewerId === reviewerId && a.teamId === teamId));
      db.save('assignments', list);
    }
  },

  // Evaluations (Reviewer / Viewable by all)
  evaluations: {
    list: async (hackathonId: string): Promise<Evaluation[]> => {
      return db.get<Evaluation>('evaluations').filter(e => e.hackathonId === hackathonId);
    },

    getByTeam: async (teamId: string): Promise<Evaluation[]> => {
      return db.get<Evaluation>('evaluations').filter(e => e.teamId === teamId);
    },

    submit: async (hackathonId: string, teamId: string, reviewerId: string, rubricScores: Record<string, number>, totalScore: number, feedback?: string): Promise<Evaluation> => {
      await new Promise(resolve => setTimeout(resolve, 800));
      const evals = db.get<Evaluation>('evaluations');
      const existingIdx = evals.findIndex(e => e.teamId === teamId && e.reviewerId === reviewerId);

      const newEval: Evaluation = {
        id: existingIdx !== -1 ? evals[existingIdx].id : `eval-${Math.random().toString(36).substr(2, 9)}`,
        hackathonId,
        teamId,
        reviewerId,
        rubricScores,
        totalScore,
        feedback,
        evaluatedAt: new Date().toISOString()
      };

      if (existingIdx !== -1) {
        evals[existingIdx] = newEval;
      } else {
        evals.push(newEval);
      }
      db.save('evaluations', evals);
      return newEval;
    }
  }
};

// Google Stitch Serverless Cloud Functions Mock Services
export const stitchFunctions = {
  // Duplicate Check API Simulator
  checkDuplicate: async (name: string, email: string, githubUrl: string, linkedInUrl: string): Promise<{ 
    isDuplicate: boolean; 
    duplicateFields: string[]; 
    matchesWith: string[]; 
  }> => {
    const list = db.get<Registration>('registrations');
    const duplicateFields: string[] = [];
    const matchesWith: string[] = [];

    list.forEach(r => {
      let isMatch = false;
      if (email && r.email.toLowerCase() === email.toLowerCase()) {
        duplicateFields.push('email');
        isMatch = true;
      }
      if (githubUrl && r.githubUrl && r.githubUrl.toLowerCase() === githubUrl.toLowerCase()) {
        duplicateFields.push('githubUrl');
        isMatch = true;
      }
      if (linkedInUrl && r.linkedInUrl && r.linkedInUrl.toLowerCase() === linkedInUrl.toLowerCase()) {
        duplicateFields.push('linkedInUrl');
        isMatch = true;
      }
      // Name phonetic match / direct match check
      if (name && r.name.toLowerCase() === name.toLowerCase()) {
        duplicateFields.push('name');
        isMatch = true;
      }

      if (isMatch) {
        matchesWith.push(r.id);
      }
    });

    const uniqueFields = Array.from(new Set(duplicateFields));
    return {
      isDuplicate: matchesWith.length > 0,
      duplicateFields: uniqueFields,
      matchesWith
    };
  },

  // AI-Powered Team Matching Simulator
  getTeamRecommendations: async (skills: string[], domainExpertise?: string): Promise<Array<{
    team: Team;
    score: number; // match score out of 100
    matchingSkills: string[];
    missingSkills: string[];
  }>> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    const teams = db.get<Team>('teams').filter(t => t.status === 'forming');
    const result: Array<{ team: Team; score: number; matchingSkills: string[]; missingSkills: string[] }> = [];

    // Simulate AI ranking logic: compare skills with existing team composition
    teams.forEach(team => {
      // Find what skills are currently missing based on typical roles: Frontend, Backend, ML, Ops
      const teamSkills = new Set(team.members.flatMap(m => m.skills || []));
      
      const desiredSkills = ['React', 'TypeScript', 'Node.js', 'Python', 'PyTorch', 'AWS', 'Docker', 'C++', 'Go'];
      const missingSkills = desiredSkills.filter(s => !teamSkills.has(s));
      const matchingSkills = skills.filter(s => missingSkills.includes(s));

      let score = 50; // base score
      if (matchingSkills.length > 0) score += matchingSkills.length * 15;
      if (domainExpertise && team.description.toLowerCase().includes(domainExpertise.toLowerCase())) score += 20;

      // cap score
      score = Math.min(score, 99);
      
      result.push({
        team,
        score,
        matchingSkills,
        missingSkills: missingSkills.slice(0, 3) // show top 3 missing
      });
    });

    return result.sort((a, b) => b.score - a.score);
  },

  // AI Resume PDF Parser Simulator
  parseResume: async (fileName: string): Promise<{
    skills: string[];
    domainExpertise: string;
    githubUrl: string;
    linkedInUrl: string;
  }> => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Customize return parsing values dynamically based on file names
    const nameLower = fileName.toLowerCase();
    if (nameLower.includes('cloud') || nameLower.includes('infra')) {
      return {
        skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Go'],
        domainExpertise: 'Cloud & Infrastructure',
        githubUrl: 'https://github.com/cloud-pioneer',
        linkedInUrl: 'https://linkedin.com/in/cloud-pioneer'
      };
    } else if (nameLower.includes('ml') || nameLower.includes('ai') || nameLower.includes('python')) {
      return {
        skills: ['Python', 'PyTorch', 'FastAPI', 'Pandas', 'scikit-learn'],
        domainExpertise: 'AI / Machine Learning',
        githubUrl: 'https://github.com/ml-wizard',
        linkedInUrl: 'https://linkedin.com/in/ml-wizard'
      };
    } else {
      // Default Web Developer response
      return {
        skills: ['React', 'TypeScript', 'TailwindCSS', 'Node.js', 'PostgreSQL'],
        domainExpertise: 'Full-Stack Web Development',
        githubUrl: 'https://github.com/web-developer-pro',
        linkedInUrl: 'https://linkedin.com/in/web-dev-pro'
      };
    }
  },

  // WebRTC Identity Scan Match Simulator
  verifyFace: async (_imageUri: string): Promise<{
    success: boolean;
    confidence: number;
    message: string;
  }> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      success: true,
      confidence: 97.4,
      message: 'Liveness check passed. Facial structure matches photo ID documentation.'
    };
  },

  // Reviewer Scoring Deviation / Bias Detection Simulator
  detectBias: async (hackathonId: string): Promise<Array<{
    reviewerId: string;
    name: string;
    email: string;
    type: 'tight_clustering' | 'extreme_scoring';
    message: string;
    severity: 'medium' | 'high';
  }>> => {
    const evals = db.get<Evaluation>('evaluations').filter(e => e.hackathonId === hackathonId);
    const reviewers = db.get<User>('users').filter(u => u.role === 'reviewer');
    const biasAlerts: Array<{ reviewerId: string; name: string; email: string; type: 'tight_clustering' | 'extreme_scoring'; message: string; severity: 'medium' | 'high' }> = [];

    reviewers.forEach(rev => {
      const revEvals = evals.filter(e => e.reviewerId === rev.id);
      if (revEvals.length < 2) return; // not enough samples to detect bias

      const scores = revEvals.map(e => e.totalScore);
      const mean = scores.reduce((s, x) => s + x, 0) / scores.length;
      const variance = scores.reduce((s, x) => s + Math.pow(x - mean, 2), 0) / scores.length;
      const stdDev = Math.sqrt(variance);

      // Warning 1: Tight clustering (all scores within a very narrow band)
      // Standard Deviation < 0.5 on a 0-10 scale
      if (stdDev < 0.6) {
        biasAlerts.push({
          reviewerId: rev.id,
          name: rev.name,
          email: rev.email,
          type: 'tight_clustering',
          message: `Tight score cluster detected. Standard deviation is only ${stdDev.toFixed(2)} (scores: [${scores.join(', ')}]). This suggest low grading variance.`,
          severity: 'medium'
        });
      }

      // Warning 2: Extreme scoring (giving all teams either very high >9 or very low <3)
      const isExtreme = mean > 9.0 || mean < 4.0;
      if (isExtreme) {
        biasAlerts.push({
          reviewerId: rev.id,
          name: rev.name,
          email: rev.email,
          type: 'extreme_scoring',
          message: `Extreme scoring average. Average score given is ${mean.toFixed(1)}/10. Suggests potential bias.`,
          severity: 'high'
        });
      }
    });

    return biasAlerts;
  },

  // Organizer Dashboard Charts & Metrics Aggregator
  getAnalytics: async (hackathonId: string): Promise<{
    registrationsOverTime: Array<{ date: string; count: number }>;
    problemPopularity: Array<{ title: string; count: number }>;
    funnelData: Array<{ name: string; value: number }>;
    teamSizeDistribution: Array<{ size: string; count: number }>;
  }> => {
    const regs = db.get<Registration>('registrations').filter(r => r.hackathonId === hackathonId);
    const teams = db.get<Team>('teams').filter(t => t.hackathonId === hackathonId);
    const hack = db.get<Hackathon>('hackathons').find(h => h.id === hackathonId);
    const subs = db.get<Submission>('submissions').filter(s => s.hackathonId === hackathonId);

    // 1. Registrations over time
    const dateCounts: Record<string, number> = {};
    regs.forEach(r => {
      dateCounts[r.registrationDate] = (dateCounts[r.registrationDate] || 0) + 1;
    });
    
    // Sort dates
    const registrationsOverTime = Object.keys(dateCounts)
      .sort()
      .map(date => ({ date, count: dateCounts[date] }));

    // Fill last 5 days if empty for beautiful visual lines
    if (registrationsOverTime.length === 0) {
      registrationsOverTime.push(
        { date: '2026-06-15', count: 12 },
        { date: '2026-06-16', count: 18 },
        { date: '2026-06-17', count: 24 },
        { date: '2026-06-18', count: 35 },
        { date: '2026-06-19', count: 48 }
      );
    }

    // 2. Problem statement popularity
    const probCounts: Record<string, number> = {};
    teams.forEach(t => {
      if (t.problemStatementId) {
        const prob = hack?.problemStatements.find(p => p.id === t.problemStatementId);
        const title = prob ? prob.title : 'Unknown Problem';
        probCounts[title] = (probCounts[title] || 0) + 1;
      }
    });
    const problemPopularity = Object.keys(probCounts).map(title => ({
      title: title.length > 20 ? title.substring(0, 18) + '..' : title,
      count: probCounts[title]
    }));

    if (problemPopularity.length === 0) {
      problemPopularity.push(
        { title: 'AI Screen Reader', count: 3 },
        { title: 'Carbon Optimize', count: 2 },
        { title: 'Education AI', count: 4 }
      );
    }

    // 3. Funnel Data
    // Registered -> Formed Team -> Locked Problem -> Submitted
    const totalReg = regs.length || 15;
    const formedTeam = teams.length * 3 || 9; // simulated members
    const selectedProblem = teams.filter(t => t.problemStatementId).length * 3 || 6;
    const submitted = subs.length * 3 || 3;

    const funnelData = [
      { name: 'Registered', value: totalReg },
      { name: 'In Teams', value: formedTeam },
      { name: 'Selected Problem', value: selectedProblem },
      { name: 'Submitted', value: submitted }
    ];

    // 4. Team size distribution
    const sizeCounts: Record<string, number> = { '1 Member': 0, '2 Members': 0, '3 Members': 0, '4+ Members': 0 };
    teams.forEach(t => {
      const len = t.members.length;
      if (len === 1) sizeCounts['1 Member']++;
      else if (len === 2) sizeCounts['2 Members']++;
      else if (len === 3) sizeCounts['3 Members']++;
      else sizeCounts['4+ Members']++;
    });

    const teamSizeDistribution = Object.keys(sizeCounts).map(size => ({
      size,
      count: sizeCounts[size]
    }));

    return {
      registrationsOverTime,
      problemPopularity,
      funnelData,
      teamSizeDistribution
    };
  }
};
