import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout & Guards
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { DashboardLayout } from './components/layouts/DashboardLayout';
import { RAGChatbotWidget } from './components/common/RAGChatbotWidget';

// Public Pages
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

// Organizer Pages
import { OrganizerHome } from './pages/organizer/OrganizerHome';
import { CreateHackathon } from './pages/organizer/CreateHackathon';
import { HackathonDashboard } from './pages/organizer/HackathonDashboard';
import { GlobalAnalytics } from './pages/organizer/GlobalAnalytics';
import { ViewHackathons } from './pages/organizer/ViewHackathons';
import { HackathonRegistrations } from './pages/organizer/HackathonRegistrations';
import { HackathonTeams } from './pages/organizer/HackathonTeams';

// Reviewer Pages
import { ReviewerProfile } from './components/reviewer/ReviewerProfile';
import { ReviewerHome } from './pages/reviewer/ReviewerHome';
import { ReviewerHackathon } from './pages/reviewer/ReviewerHackathon';
import { EvaluateSubmission } from './pages/reviewer/EvaluateSubmission';
import { ReviewerDashboard } from './pages/reviewer/ReviewerDashboard';
import { EvaluationScreenEnhanced } from './pages/reviewer/ReviewEvaluationScreen';

// Participant Pages
import { ParticipantHome } from './pages/participant/ParticipantHome';
import { RegisterForm } from './pages/participant/RegisterForm';
import { CreateTeam } from './pages/participant/CreateTeam';
import { JoinTeam } from './pages/participant/JoinTeam';
import { TeamWorkspace } from './pages/participant/TeamWorkspace';
import { BrowseHackathons } from './pages/participant/BrowseHackathons';
import { ParticipantHackathonWorkspace } from './pages/participant/HackathonWorkspace';
import { RecruitmentMarketplace } from './pages/participant/RecruitmentMarketplace';

export default function App() {
  return (
    <BrowserRouter>
      {/* Toast Notification Container Provider */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            background: '#1f2937',
            color: '#f3f4f6',
            fontSize: '13px',
            fontWeight: '600',
            border: '1px solid #374151',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)'
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#f3f4f6'
            }
          }
        }}
      />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Organizer Routes */}
        <Route 
          path="/organizer" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <OrganizerHome />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/create" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <CreateHackathon />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/hackathons" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <ViewHackathons />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/analytics" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <GlobalAnalytics />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        
        {/* Organizer Hackathon Sub-Console routes */}
        <Route 
          path="/organizer/hackathons/:hackathonId" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <HackathonDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/hackathons/:hackathonId/registrations" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <HackathonDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/hackathons/:hackathonId/teams" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <HackathonDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/hackathons/:hackathonId/submissions" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <HackathonDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/hackathons/:hackathonId/reviewers" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <HackathonDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/hackathons/:hackathonId/evaluations" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <HackathonDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organizer/hackathons/:hackathonId/engagement" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout>
                <HackathonDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />

        {/* Reviewer Routes */}
        <Route 
          path="/reviewer/profile" 
          element={
            <ProtectedRoute allowedRoles={['reviewer']}>
              <ReviewerProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reviewer" 
          element={
            <ProtectedRoute allowedRoles={['reviewer']}>
              <DashboardLayout>
                <ReviewerDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reviewer/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['reviewer']}>
              <DashboardLayout>
                <ReviewerDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reviewer/:hackathonId" 
          element={
            <ProtectedRoute allowedRoles={['reviewer']}>
              <DashboardLayout>
                <ReviewerHackathon />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reviewer/:hackathonId/evaluate/:teamId" 
          element={
            <ProtectedRoute allowedRoles={['reviewer']}>
              <DashboardLayout>
                <EvaluationScreenEnhanced teamId={''} />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reviewer/evaluate/:teamId" 
          element={
            <ProtectedRoute allowedRoles={['reviewer']}>
              <DashboardLayout>
                <EvaluationScreenEnhanced teamId={''} />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />

        {/* Participant Routes */}
        <Route 
          path="/participant" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <DashboardLayout>
                <ParticipantHome />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/participant/browse" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <DashboardLayout>
                <BrowseHackathons />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/participant/hackathon/:hackathonId" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <DashboardLayout>
                <ParticipantHackathonWorkspace hackathonId={''} />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/participant/recruitment" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <DashboardLayout>
                <RecruitmentMarketplace />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/participant/register/:hackathonId" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <RegisterForm />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/participant/team/create" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <DashboardLayout>
                <CreateTeam />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/participant/team/join" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <DashboardLayout>
                <JoinTeam />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/participant/workspace/:teamId" 
          element={
            <ProtectedRoute allowedRoles={['participant']}>
              <DashboardLayout>
                <TeamWorkspace />
              </DashboardLayout>
            </ProtectedRoute>
          } 
        />

        {/* 404 Fallback routing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
