export type UserRole = 'organizer' | 'participant' | 'reviewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  isProfileComplete?: boolean;
  skills?: string[];
  domainExpertise?: string;
  githubUrl?: string;
  linkedInUrl?: string;
  faceVerified?: boolean;
  facePhoto?: string;
}

export interface ProblemStatement {
  id: string;
  title: string;
  domain: string;
  context?: string;
}

export interface EvaluationCriterion {
  id: string;
  name: string;
  weight: number; // 0 to 100
  description?: string;
}

export interface Hackathon {
  id: string;
  name: string;
  theme: string;
  registrationCloseDate: string;
  eventStartDate: string;
  eventEndDate: string;
  minTeamSize: number;
  maxTeamSize: number;
  description: string;
  bannerImage?: string;
  problemStatements: ProblemStatement[];
  evaluationRubrics: EvaluationCriterion[];
  status: 'Upcoming' | 'Active' | 'Ended';
  createdAt: string;
  createdBy: string;
}

export interface Registration {
  id: string;
  hackathonId: string;
  userId: string;
  name: string;
  college: string;
  email: string;
  githubUrl?: string;
  linkedInUrl?: string;
  registrationDate: string;
  flagStatus: 'clean' | 'duplicate';
  duplicateFields?: string[];
  duplicateMatchesWith?: string[]; // registration IDs
  resumeUrl?: string;
  faceVerified?: boolean;
}

export interface TeamMember {
  userId: string;
  name: string;
  email: string;
  college?: string;
  role: 'creator' | 'member';
  skills?: string[];
}

export interface Invite {
  id: string;
  teamId: string;
  email: string;
  status: 'invited' | 'accepted' | 'declined';
  sentAt: string;
}

export interface Team {
  id: string;
  hackathonId: string;
  name: string;
  description: string;
  creatorId: string;
  members: TeamMember[];
  problemStatementId?: string; // locked problem statement
  status: 'forming' | 'active' | 'submitted';
  createdAt: string;
}

export interface Submission {
  id: string;
  teamId: string;
  hackathonId: string;
  problemStatementId: string;
  description: string;
  demoLink: string;
  attachmentName?: string;
  submittedAt: string;
}

export interface ReviewerAssignment {
  id: string;
  hackathonId: string;
  reviewerId: string;
  teamId: string;
  assignedAt: string;
}

export interface Evaluation {
  id: string;
  hackathonId: string;
  teamId: string;
  reviewerId: string;
  rubricScores: Record<string, number>; // criterionId -> score (0-10)
  totalScore: number; // weighted sum
  feedback?: string;
  evaluatedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}
