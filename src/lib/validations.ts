import { z } from 'zod';

// 1. User Authentication Forms
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const signupStep1Schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});

// 2. Hackathon Step 1 - Basic Info
export const hackathonBasicSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  theme: z.string().min(3, 'Theme must be at least 3 characters'),
  registrationCloseDate: z.string().min(1, 'Registration close date is required'),
  eventStartDate: z.string().min(1, 'Event start date is required'),
  eventEndDate: z.string().min(1, 'Event end date is required'),
  minTeamSize: z.coerce.number().min(1, 'Minimum team size is 1').max(10),
  maxTeamSize: z.coerce.number().min(1).max(10),
  description: z.string().min(10, 'Description must be at least 10 characters').max(250, 'Max 250 characters'),
  bannerImage: z.string().optional()
}).refine(data => {
  const regClose = new Date(data.registrationCloseDate);
  const start = new Date(data.eventStartDate);
  const end = new Date(data.eventEndDate);
  return regClose <= start && start <= end;
}, {
  message: "Registration must close before start date, and start date must be before end date.",
  path: ["eventStartDate"]
}).refine(data => data.minTeamSize <= data.maxTeamSize, {
  message: "Minimum size cannot exceed maximum size",
  path: ["maxTeamSize"]
});

// 3. Hackathon Step 2 - Problem Statement
export const problemStatementSchema = z.object({
  title: z.string().min(3, 'Title is too short'),
  domain: z.string().min(2, 'Domain is required'),
  context: z.string().optional()
});

// 4. Hackathon Step 3 - Rubric Criterion
export const rubricCriterionSchema = z.object({
  name: z.string().min(3, 'Name is too short'),
  weight: z.coerce.number().min(1, 'Weight must be at least 1%').max(100, 'Weight cannot exceed 100%'),
  description: z.string().optional()
});

// 5. Participant Registration Form
export const participantRegisterSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  college: z.string().min(2, 'College / Institution name is required'),
  email: z.string().email('Please enter a valid email address'),
  githubUrl: z.string().url('Please enter a valid URL').or(z.literal('')),
  linkedInUrl: z.string().url('Please enter a valid URL').or(z.literal('')),
  resumeUrl: z.string().optional(),
  faceVerified: z.boolean().refine(val => val === true, {
    message: "Identity verification face scan is required to register."
  })
});

// 6. Team Creation Form
export const teamCreateSchema = z.object({
  name: z.string().min(3, 'Team name must be at least 3 characters'),
  description: z.string().min(10, 'Team description must be at least 10 characters')
});

// 7. Solution Submission Form
export const solutionSubmitSchema = z.object({
  description: z.string().min(30, 'Please describe your solution in detail (min 30 chars)'),
  demoLink: z.string().url('Please enter a valid URL for project demo link (GitHub / YouTube / Vercel)'),
  attachmentName: z.string().optional()
});

// 8. Reviewer Profile Form
export const reviewerProfileSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Please enter a valid email'),
  skills: z.array(z.string()).min(1, 'Please select at least one skill'),
  domainExpertise: z.string().min(2, 'Domain expertise is required'),
  linkedInUrl: z.string().url('Please enter a valid URL').or(z.literal('')),
  githubUrl: z.string().url('Please enter a valid URL').or(z.literal(''))
});
