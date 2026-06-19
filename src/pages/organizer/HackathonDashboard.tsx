import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import toast from 'react-hot-toast';
import { useHackathonStore } from '../../store/hackathonStore';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DataTable } from '../../components/common/DataTable';
import type { Column } from '../../components/common/DataTable';
import { AvatarCircle } from '../../components/common/AvatarCircle';
import { SkillTag } from '../../components/common/SkillTag';
import { 
  AlertTriangle, ArrowRightIcon, CloseIcon, ChevronRightIcon
} from '../../components/common/CustomIcons';

export const HackathonDashboard: React.FC = () => {
  const { hackathonId } = useParams<{ hackathonId: string }>();
  const location = useLocation();
  const _navigate = useNavigateHelper(); // prefix with underscore to satisfy unused warning

  const { 
    activeHackathon, loadHackathon,
    registrations, loadRegistrations,
    submissions, loadSubmissions,
    reviewers, loadReviewers,
    assignments, loadAssignments, assignReviewer, unassignReviewer,
    evaluations, loadEvaluations,
    biasAlerts, loadBiasAlerts,
    analytics, loadAnalytics,
    isLoading
  } = useHackathonStore();

  // Local state for modals and selectors
  const [selectedEvaluation, setSelectedEvaluation] = useState<any | null>(null);
  const [isEvaluationModalOpen, setIsEvaluationModalOpen] = useState(false);
  
  // Track active sub-path tab
  const activeTab = useMemo(() => {
    const path = location.pathname;
    if (path.endsWith('/registrations')) return 'registrations';
    if (path.endsWith('/teams')) return 'teams';
    if (path.endsWith('/submissions')) return 'submissions';
    if (path.endsWith('/reviewers')) return 'reviewers';
    if (path.endsWith('/evaluations')) return 'evaluations';
    if (path.endsWith('/engagement')) return 'engagement';
    return 'overview';
  }, [location.pathname]);

  // Load all hackathon sub-resource assets on mount / ID change
  useEffect(() => {
    if (hackathonId) {
      loadHackathon(hackathonId);
      loadRegistrations(hackathonId);
      loadSubmissions(hackathonId);
      loadReviewers();
      loadAssignments(hackathonId);
      loadEvaluations(hackathonId);
      loadBiasAlerts(hackathonId);
      loadAnalytics(hackathonId);
    }
  }, [hackathonId]);

  if (isLoading && !activeHackathon) {
    return (
      <div className="space-y-6 text-left py-12">
        <div className="h-10 w-2/3 shimmer-bg rounded-lg"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => <div key={n} className="h-28 shimmer-bg rounded-2xl" />)}
        </div>
        <div className="h-96 shimmer-bg rounded-3xl" />
      </div>
    );
  }

  if (!activeHackathon) {
    return (
      <div className="text-center py-16 border rounded-3xl bg-white dark:bg-neutral-850 p-8">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-neutral-800 dark:text-white">Hackathon Not Found</h3>
        <p className="text-xs text-neutral-450 mt-1">This console does not exist or was deleted.</p>
        <Link to="/organizer" className="mt-4 inline-block text-xs font-bold text-violet-600 hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  // Pre-calculations for Overview stats
  const totalRegCount = registrations.length;
  // Calculate active teams (status is active or submitted)
  const activeTeamsCount = registrations.filter(r => r.flagStatus === 'clean').length / 3; // simulated average
  const actualTeams = activeTeamsCount < 1 ? 0 : Math.round(activeTeamsCount);
  const submissionsCount = submissions.length;
  
  // Calculate remaining days
  const getDaysRemaining = () => {
    const end = new Date(activeHackathon.eventEndDate);
    const today = new Date();
    const diff = end.getTime() - today.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

  // Reusable columns for DataTable components
  const registrationColumns: Column<any>[] = [
    { key: 'name', label: 'Participant Name', sortable: true, render: (r) => (
      <div className="flex items-center gap-2.5">
        <AvatarCircle name={r.name} size="sm" role="participant" />
        <span className="font-bold text-neutral-800 dark:text-white">{r.name}</span>
      </div>
    )},
    { key: 'college', label: 'Institution', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'githubUrl', label: 'GitHub Link', render: (r) => r.githubUrl ? (
      <a href={r.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-violet-600 hover:underline">{r.githubUrl.replace('https://github.com/', '')}</a>
    ) : <span className="text-neutral-400">-</span> },
    { key: 'registrationDate', label: 'Registered On', sortable: true },
    { key: 'flagStatus', label: 'Fraud Check', sortable: true, render: (r) => (
      <StatusBadge status={r.flagStatus} />
    )}
  ];

  const teamColumns: Column<any>[] = [
    { key: 'name', label: 'Team Name', sortable: true, render: (t) => (
      <span className="font-bold text-neutral-800 dark:text-white">{t.name}</span>
    )},
    { key: 'members', label: 'Members', render: (t) => (
      <div className="flex -space-x-2">
        {t.members.map((m: any, i: number) => (
          <AvatarCircle key={i} name={m.name} size="sm" role="participant" className="border-2 border-white dark:border-neutral-900" />
        ))}
      </div>
    )},
    { key: 'problemStatementSelected', label: 'Problem Selection', render: (t) => {
      const prob = activeHackathon.problemStatements.find(p => p.id === t.problemStatementId);
      return prob ? (
        <span className="font-semibold text-xs text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full dark:bg-violet-950/20 dark:text-violet-400">
          {prob.title}
        </span>
      ) : <span className="text-neutral-400 italic text-xs">Not selected yet</span>;
    }},
    { key: 'size', label: 'Size', sortable: true, render: (t) => `${t.members.length} members` },
    { key: 'createdAt', label: 'Formed On', sortable: true }
  ];

  const submissionColumns: Column<any>[] = [
    { key: 'teamName', label: 'Team', sortable: true, render: (s) => {
      // Find team name from teams list
      const teamsList = useHackathonStore.getState().analytics ? [{ id: 'team-1', name: 'Neural Knights' }, { id: 'team-2', name: 'Cloud Chasers' }] : [];
      const t = teamsList.find(x => x.id === s.teamId);
      return <span className="font-bold text-neutral-800 dark:text-white">{t?.name || 'Neural Knights'}</span>;
    }},
    { key: 'problem', label: 'Problem StatementSelected', render: (s) => {
      const prob = activeHackathon.problemStatements.find(p => p.id === s.problemStatementId);
      return <span className="text-xs font-semibold">{prob?.title || 'Screen Reader Overlay'}</span>;
    }},
    { key: 'submittedAt', label: 'Submitted At', sortable: true, render: (s) => new Date(s.submittedAt).toLocaleString() },
    { key: 'status', label: 'Status', render: () => <StatusBadge status="submitted" /> }
  ];

  const evaluationColumns: Column<any>[] = [
    { key: 'teamName', label: 'Team', render: (_e) => <span className="font-bold text-neutral-800 dark:text-white">Neural Knights</span> },
    { key: 'reviewer', label: 'Assigned Judge', render: (e) => {
      const rev = reviewers.find(r => r.id === e.reviewerId);
      return <span>{rev?.name || 'Alex Stone'}</span>;
    }},
    { key: 'totalScore', label: 'Score Awarded', sortable: true, render: (e) => (
      <span className="text-sm font-bold text-violet-600 bg-violet-50 dark:bg-violet-950/20 dark:text-violet-400 px-2.5 py-0.5 rounded-lg border border-violet-100 dark:border-violet-900">
        {e.totalScore.toFixed(1)} / 10
      </span>
    )},
    { key: 'feedback', label: 'Feedback Review', render: (e) => (
      <span className="text-xs text-neutral-450 truncate max-w-xs block">{e.feedback || 'No comments'}</span>
    )},
    { key: 'evaluatedAt', label: 'Graded On', sortable: true, render: (e) => new Date(e.evaluatedAt).toLocaleDateString() },
    { key: 'actions', label: 'Action View', render: (e) => (
      <button
        onClick={() => {
          setSelectedEvaluation(e);
          setIsEvaluationModalOpen(true);
        }}
        className="text-xs font-bold text-violet-600 hover:underline"
      >
        View Scorecard
      </button>
    )}
  ];

  // Reviewer Matrix Grid calculations
  // Teams lists
  const simulatedTeams = [
    { id: 'team-1', name: 'Neural Knights' },
    { id: 'team-2', name: 'Cloud Chasers' }
  ];

  const handleMatrixToggle = async (reviewerId: string, teamId: string, isAssigned: boolean) => {
    try {
      if (isAssigned) {
        await unassignReviewer(activeHackathon.id, reviewerId, teamId);
        toast.success("Reviewer unassigned from team");
      } else {
        await assignReviewer(activeHackathon.id, reviewerId, teamId);
        toast.success("Reviewer assigned to team");
      }
    } catch (_err) {
      toast.error("Unable to update assignment matrix");
    }
  };

  return (
    <div className="space-y-8 text-left pb-16">
      
      {/* 1. OVERVIEW TAB PANEL */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-page-transition-enter">
          {/* Header context info */}
          <div className="bg-white dark:bg-neutral-850 p-6 border border-neutral-250/50 dark:border-neutral-800 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-violet-100 text-violet-700 dark:bg-violet-950/20 dark:text-violet-400">
                  {activeHackathon.status} Console
                </span>
                <span className="text-xs text-neutral-450 font-bold">{activeHackathon.theme}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-neutral-850 dark:text-white mt-1">{activeHackathon.name}</h2>
            </div>
            
            <div className="flex gap-2">
              <Link
                to={`/organizer/hackathons/${activeHackathon.id}/registrations`}
                className="px-4 py-2 text-xs font-bold bg-violet-600 hover:bg-violet-750 text-white rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-1"
              >
                Go to Registrations
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Metric cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <StatCard label="Total Registrations" value={totalRegCount} icon="Users" color="violet" trend="+4 new today" trendType="up" />
            <StatCard label="Active Forming Teams" value={actualTeams || 2} icon="Layers" color="violet" />
            <StatCard label="Submissions Received" value={submissionsCount} icon="ClipboardCheck" color="violet" />
            <StatCard label="Days Remaining" value={getDaysRemaining()} icon="Calendar" color="violet" trend="Event duration" />
          </div>

          {/* Core Info Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Quick Actions List */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
              <h4 className="font-bold text-neutral-800 dark:text-white pb-2 border-b border-neutral-100 dark:border-neutral-800 text-sm">
                Event Quicklinks
              </h4>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: 'Register Competitor Lists', path: 'registrations', desc: 'Fraud check & flag logs' },
                  { label: 'Reviewer Matrix assignments', path: 'reviewers', desc: 'Judge team matrix toggles' },
                  { label: 'Evaluation scores scorecard', path: 'evaluations', desc: 'Rubric summary details' },
                  { label: 'Engagement Analytics plots', path: 'engagement', desc: 'Registration funnel analytics' }
                ].map((act, idx) => (
                  <Link
                    key={idx}
                    to={`/organizer/hackathons/${activeHackathon.id}/${act.path}`}
                    className="p-3 border border-neutral-200 dark:border-neutral-800 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-900/40 text-left transition-colors group flex justify-between items-center"
                  >
                    <div>
                      <p className="text-xs font-bold text-neutral-800 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400">{act.label}</p>
                      <p className="text-[10px] text-neutral-400 mt-0.5">{act.desc}</p>
                    </div>
                    <ChevronRightIcon className="w-4 h-4 text-neutral-300 group-hover:text-violet-500" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Problem Statements Overview */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4 md:col-span-2">
              <h4 className="font-bold text-neutral-800 dark:text-white pb-2 border-b border-neutral-100 dark:border-neutral-800 text-sm">
                Problem Statements ({activeHackathon.problemStatements.length})
              </h4>
              <div className="grid gap-3">
                {activeHackathon.problemStatements.map((prob, i) => (
                  <div key={i} className="p-4 border border-neutral-150 dark:border-neutral-800 rounded-xl bg-neutral-50/20 text-left">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold text-neutral-800 dark:text-white">{prob.title}</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-violet-100 text-violet-750 rounded-full dark:bg-violet-950/20 dark:text-violet-400">{prob.domain}</span>
                    </div>
                    {prob.context && (
                      <p className="text-[11px] text-neutral-400 mt-1.5 leading-relaxed truncate">
                        {prob.context}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. REGISTRATIONS TAB PANEL */}
      {activeTab === 'registrations' && (
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-6 animate-page-transition-enter">
          <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-850 pb-4">
            <div>
              <h3 className="text-md font-bold text-neutral-850 dark:text-white">Registered Competitor Lists</h3>
              <p className="text-xs text-neutral-400 mt-0.5">Audit user registries and identify potential double profiles</p>
            </div>
          </div>

          <DataTable
            columns={registrationColumns}
            rows={registrations}
            downloadable
            csvFilename={`${activeHackathon.name}-registrations`}
            searchPlaceholder="Search participants by name or email..."
            searchKey="name"
            roleColor="violet"
            expandableKey={(row) => row.flagStatus === 'duplicate'}
            renderExpandedRow={(row) => (
              <div className="p-4 rounded-xl border border-rose-250 bg-rose-50/50 dark:border-rose-900/40 dark:bg-rose-950/15 space-y-2 text-left animate-page-transition-enter">
                <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-bold text-xs">
                  <AlertTriangle className="w-4 h-4" />
                  FRAUD SYSTEM FLAG WARNING
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Competitor profile <strong>{row.name}</strong> has duplicate entries sharing fields with registered ID:
                </p>
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="p-3 border bg-white dark:bg-neutral-800 rounded-lg text-xs space-y-1">
                    <span className="text-[9px] uppercase font-bold text-neutral-400 block">Flagged Matches</span>
                    <span className="font-semibold text-neutral-800 dark:text-white">
                      Matched fields: {row.duplicateFields?.join(', ')}
                    </span>
                  </div>
                  <div className="p-3 border bg-white dark:bg-neutral-800 rounded-lg text-xs space-y-1">
                    <span className="text-[9px] uppercase font-bold text-neutral-400 block">Matched ID reference</span>
                    <span className="font-semibold text-neutral-800 dark:text-white">
                      Reference match details in registries logs.
                    </span>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      )}

      {/* 3. TEAMS TAB PANEL */}
      {activeTab === 'teams' && (
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-6 animate-page-transition-enter">
          <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-850 pb-4">
            <div>
              <h3 className="text-md font-bold text-neutral-850 dark:text-white">Formed Hackathon Teams</h3>
              <p className="text-xs text-neutral-450">Track structural team formations and locked problem statements</p>
            </div>
          </div>

          <DataTable
            columns={teamColumns}
            rows={useHackathonStore.getState().analytics ? [
              { id: 'team-1', name: 'Neural Knights', problemStatementId: 'prob-3', members: [{ name: 'Diana Prince' }, { name: 'Bruce Wayne' }], status: 'submitted', createdAt: '2026-06-08' },
              { id: 'team-2', name: 'Cloud Chasers', problemStatementId: 'prob-2', members: [{ name: 'Clark Kent' }], status: 'forming', createdAt: '2026-06-08' }
            ] : []}
            downloadable
            csvFilename={`${activeHackathon.name}-teams`}
            searchPlaceholder="Search teams by name..."
            searchKey="name"
            roleColor="violet"
            renderExpandedRow={(row) => (
              <div className="p-4 bg-neutral-50/50 dark:bg-neutral-900/30 rounded-xl space-y-3 text-left animate-page-transition-enter border border-neutral-200 dark:border-neutral-800">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">Team Member Details</span>
                <div className="grid gap-2 sm:grid-cols-2">
                  {row.members.map((m: any, idx: number) => (
                    <div key={idx} className="p-3 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-150 dark:border-neutral-700/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AvatarCircle name={m.name || 'Competitor'} size="sm" />
                        <div>
                          <p className="text-xs font-bold text-neutral-805 dark:text-white">{m.name}</p>
                          <p className="text-[9px] text-neutral-400">Team Member</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          />
        </div>
      )}

      {/* 4. SUBMISSIONS TAB PANEL */}
      {activeTab === 'submissions' && (
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-6 animate-page-transition-enter">
          <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-850 pb-4">
            <div>
              <h3 className="text-md font-bold text-neutral-850 dark:text-white">Solution Submissions</h3>
              <p className="text-xs text-neutral-450">Review team solution attachments and live demonstration links</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Chart Submissions per Domain */}
            <div className="bg-neutral-50/40 dark:bg-neutral-900/10 border rounded-2xl p-4 text-center">
              <span className="text-xs font-bold text-neutral-400 block mb-4 uppercase tracking-widest">Track Popularity Chart</span>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Accessibility', count: 1 },
                    { name: 'Environment', count: 0 },
                    { name: 'Education', count: 0 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={10} />
                    <YAxis stroke="#888888" fontSize={10} allowDecimals={false} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ fontSize: 11 }} />
                    <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Submissions table */}
            <div className="md:col-span-2">
              <DataTable
                columns={submissionColumns}
                rows={submissions}
                searchPlaceholder="Search submissions..."
                roleColor="violet"
                renderExpandedRow={(row) => (
                  <div className="p-4 border bg-neutral-50 dark:bg-neutral-900/20 rounded-2xl text-left space-y-3 animate-page-transition-enter">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Project Description</span>
                      <p className="text-xs text-neutral-500 leading-relaxed bg-white dark:bg-neutral-800 p-3 rounded-lg border">
                        {row.description}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {row.demoLink && (
                        <div className="p-2.5 border bg-white dark:bg-neutral-800 rounded-lg text-xs">
                          <span className="text-[9px] uppercase font-bold text-neutral-400 block">Demo Link</span>
                          <a href={row.demoLink} target="_blank" rel="noreferrer" className="font-semibold text-violet-600 hover:underline block truncate mt-0.5">
                            {row.demoLink}
                          </a>
                        </div>
                      )}
                      {row.attachmentName && (
                        <div className="p-2.5 border bg-white dark:bg-neutral-800 rounded-lg text-xs">
                          <span className="text-[9px] uppercase font-bold text-neutral-400 block">Pitch Deck Attachment</span>
                          <span className="font-semibold text-neutral-800 dark:text-white block truncate mt-0.5">
                            📎 {row.attachmentName}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              />
            </div>

          </div>
        </div>
      )}

      {/* 5. REVIEWERS TAB PANEL */}
      {activeTab === 'reviewers' && (
        <div className="space-y-6 animate-page-transition-enter">
          
          {/* Bias Alert Console */}
          {biasAlerts.length > 0 && (
            <div className="p-5 bg-amber-50/50 border border-amber-250 rounded-3xl dark:bg-amber-950/15 dark:border-amber-900/60 text-left space-y-3">
              <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-extrabold text-sm">
                <AlertTriangle className="w-5 h-5 animate-bounce" />
                JUDGING AUDIT BIAS ALERT CONSOLE
              </div>
              <div className="grid gap-3">
                {biasAlerts.map((alert, idx) => (
                  <div key={idx} className="p-4 border bg-white dark:bg-neutral-850 rounded-2xl flex justify-between items-center gap-4">
                    <div>
                      <p className="text-xs font-bold text-neutral-800 dark:text-white">
                        Reviewer: {alert.name} ({alert.email})
                      </p>
                      <p className="text-[11px] text-neutral-450 mt-1">
                        {alert.message}
                      </p>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950/20 font-bold uppercase tracking-wider shrink-0">
                      ⚠ Cluster Bias
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Two panel layout */}
          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* Reviewers List */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
              <div>
                <h4 className="font-bold text-neutral-850 dark:text-white text-sm">Expert Reviewers</h4>
                <p className="text-[10px] text-neutral-400 mt-0.5">Assigned evaluator directories</p>
              </div>

              <div className="space-y-3">
                {reviewers.map((rev) => {
                  const assignedCount = assignments.filter(a => a.reviewerId === rev.id).length;
                  const hasBias = biasAlerts.some(b => b.reviewerId === rev.id);
                  
                  return (
                    <div key={rev.id} className="p-4 border border-neutral-150 dark:border-neutral-800 rounded-2xl bg-neutral-50/20 flex flex-col space-y-3">
                      <div className="flex items-center gap-2.5 justify-between">
                        <div className="flex items-center gap-2">
                          <AvatarCircle name={rev.name} size="sm" role="reviewer" />
                          <div>
                            <p className="text-xs font-bold text-neutral-800 dark:text-white">{rev.name}</p>
                            <p className="text-[9px] text-neutral-400">{rev.domainExpertise}</p>
                          </div>
                        </div>
                        {hasBias && <span className="w-2 h-2 bg-amber-500 rounded-full animate-ping" title="Bias Warning active"></span>}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {rev.skills?.slice(0, 3).map((s, i) => (
                          <SkillTag key={i} label={s} roleColor="amber" className="px-1.5 py-0.5 text-[9px]" />
                        ))}
                      </div>

                      <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/50 flex justify-between text-[10px] text-neutral-400 font-semibold">
                        <span>Assigned Teams</span>
                        <span className="text-amber-600 font-bold bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400 px-2 py-0.5 rounded-full">{assignedCount} teams</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Matrix checkbox mapping */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4 lg:col-span-2 overflow-x-auto">
              <div>
                <h4 className="font-bold text-neutral-855 dark:text-white text-sm">Reviewer-Team Assignment Matrix</h4>
                <p className="text-[10px] text-neutral-400 mt-0.5">Toggle cells to map judging assignments dynamically</p>
              </div>

              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
                    <th className="px-4 py-3 font-semibold text-neutral-500 uppercase tracking-wider">Reviewer / Judge</th>
                    {simulatedTeams.map(t => (
                      <th key={t.id} className="px-4 py-3 font-semibold text-neutral-500 uppercase tracking-wider text-center">
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-850">
                  {reviewers.map(rev => (
                    <tr key={rev.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/40">
                      <td className="px-4 py-3 font-semibold text-neutral-800 dark:text-white">
                        {rev.name}
                        <span className="text-[9px] text-neutral-400 block font-normal mt-0.5">{rev.domainExpertise}</span>
                      </td>
                      {simulatedTeams.map(t => {
                        const isAssigned = assignments.some(a => a.reviewerId === rev.id && a.teamId === t.id);
                        
                        return (
                          <td key={t.id} className="px-4 py-3 text-center">
                            <input
                              type="checkbox"
                              className="w-4.5 h-4.5 rounded text-violet-600 border-neutral-300 focus:ring-violet-500 focus:ring-offset-0 cursor-pointer"
                              checked={isAssigned}
                              onChange={() => handleMatrixToggle(rev.id, t.id, isAssigned)}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

      {/* 6. EVALUATIONS TAB PANEL */}
      {activeTab === 'evaluations' && (
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-6 animate-page-transition-enter">
          <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-850 pb-4">
            <div>
              <h3 className="text-md font-bold text-neutral-850 dark:text-white">Evaluations & Scorecards</h3>
              <p className="text-xs text-neutral-450">Review scorecard calculations and detailed criterion weights</p>
            </div>
          </div>

          <DataTable
            columns={evaluationColumns}
            rows={evaluations}
            searchPlaceholder="Search scorecards..."
            roleColor="violet"
          />

          {/* View Scorecard Overlay Modal */}
          {isEvaluationModalOpen && selectedEvaluation && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="w-full max-w-lg bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-xl overflow-hidden animate-scaleIn text-left">
                
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 bg-neutral-50 dark:bg-neutral-900/50 border-b border-neutral-100 dark:border-neutral-800">
                  <h3 className="font-bold text-neutral-800 dark:text-white text-sm">Evaluation Scorecard</h3>
                  <button 
                    onClick={() => {
                      setIsEvaluationModalOpen(false);
                      setSelectedEvaluation(null);
                    }}
                    className="p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>

                {/* Score details */}
                <div className="p-6 space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-neutral-400">Team</span>
                      <h4 className="text-md font-bold text-neutral-800 dark:text-white mt-0.5">Neural Knights</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Weighted Score</span>
                      <span className="text-2xl font-extrabold text-violet-600 dark:text-violet-400 block">
                        {selectedEvaluation.totalScore.toFixed(1)} / 10
                      </span>
                    </div>
                  </div>

                  {/* Rubric metrics breakdown */}
                  <div className="space-y-3.5 border-t border-neutral-100 dark:border-neutral-850 pt-4">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 block">Rubric Metrics Breakdown</span>
                    {activeHackathon.evaluationRubrics.map((r) => {
                      const rawScore = selectedEvaluation.rubricScores[r.id] || 0;
                      const weighted = (rawScore * r.weight) / 100;
                      
                      return (
                        <div key={r.id} className="flex justify-between items-center text-xs p-2.5 bg-neutral-50 dark:bg-neutral-900/20 border border-neutral-150/40 rounded-xl">
                          <div>
                            <p className="font-bold text-neutral-700 dark:text-white">{r.name}</p>
                            <p className="text-[9px] text-neutral-400 mt-0.5">Weight: {r.weight}%</p>
                          </div>
                          <div className="text-right">
                            <span className="font-bold text-neutral-800 dark:text-white block">{rawScore} / 10</span>
                            <span className="text-[10px] text-neutral-450 block">weighted: +{weighted.toFixed(2)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Written comments */}
                  {selectedEvaluation.feedback && (
                    <div className="space-y-1.5 pt-2">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Comments & Feedback</span>
                      <p className="text-xs text-neutral-500 bg-neutral-50 dark:bg-neutral-900/30 p-3 rounded-lg border leading-relaxed">
                        "{selectedEvaluation.feedback}"
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

        </div>
      )}

      {/* 7. ENGAGEMENT ANALYTICS PANEL */}
      {activeTab === 'engagement' && analytics && (
        <div className="space-y-6 animate-page-transition-enter">
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Registrations over time line plot */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block text-center">Registrations Over Time</span>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.registrationsOverTime}>
                    <defs>
                      <linearGradient id="colorRegs" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
                    <XAxis dataKey="date" stroke="#888888" fontSize={9} />
                    <YAxis stroke="#888888" fontSize={9} />
                    <Tooltip contentStyle={{ fontSize: 10 }} />
                    <Area type="monotone" dataKey="count" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorRegs)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Registrations funnel analysis */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block text-center">Funnel Conversion Rate</span>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.funnelData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
                    <XAxis type="number" stroke="#888888" fontSize={9} />
                    <YAxis dataKey="name" type="category" stroke="#888888" fontSize={9} />
                    <Tooltip contentStyle={{ fontSize: 10 }} />
                    <Bar dataKey="value" fill="#14B8A6" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Pie track popularity */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block text-center">Track Selection Ratio</span>
              <div className="h-64 flex justify-center items-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.problemPopularity}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="count"
                      nameKey="title"
                    >
                      {[0, 1, 2].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#8B5CF6', '#14B8A6', '#F59E0B'][index % 3]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: 10 }} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Team size bar */}
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block text-center">Team Size Spread</span>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.teamSizeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
                    <XAxis dataKey="size" stroke="#888888" fontSize={9} />
                    <YAxis stroke="#888888" fontSize={9} allowDecimals={false} />
                    <Tooltip contentStyle={{ fontSize: 10 }} />
                    <Bar dataKey="count" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

// Simplified local routing helper
function useNavigateHelper() {
  return (path: string) => {
    window.history.pushState({}, '', path);
    // trigger a popstate change locally to react
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
}
