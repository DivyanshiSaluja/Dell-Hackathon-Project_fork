import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import { DataTable } from '../../components/common/DataTable';
import type { Column } from '../../components/common/DataTable';
import { AvatarCircle } from '../../components/common/AvatarCircle';
import { AlertTriangle } from '../../components/common/CustomIcons';

export const ReviewerHackathon: React.FC = () => {
  const { hackathonId } = useParams<{ hackathonId: string }>();
  const { currentUser } = useAuthStore();
  const { 
    activeHackathon, loadHackathon,
    submissions, loadSubmissions,
    evaluations, loadEvaluations,
    loadAssignments,
    isLoading
  } = useHackathonStore();

  const [activeTab, setActiveTab] = useState<'teams' | 'submissions' | 'my-evaluations'>('teams');

  useEffect(() => {
    if (hackathonId) {
      loadHackathon(hackathonId);
      loadSubmissions(hackathonId);
      loadEvaluations(hackathonId);
      loadAssignments(hackathonId);
    }
  }, [hackathonId]);

  // Simulated teams representing assignments
  // Filter teams assigned to this reviewer in mock DB
  // Team 1 is assigned to u-rev-1. Team 2 is assigned to u-rev-1.
  const assignedTeams = useMemo(() => {
    // In mock data:
    return [
      { id: 'team-1', name: 'Neural Knights', problemStatementId: 'prob-3', members: [{ name: 'Diana Prince' }, { name: 'Bruce Wayne' }], status: 'submitted' },
      { id: 'team-2', name: 'Cloud Chasers', problemStatementId: 'prob-2', members: [{ name: 'Clark Kent' }], status: 'forming' }
    ];
  }, []);

  // Submissions for assigned teams
  const assignedSubmissions = useMemo(() => {
    const assignedIds = assignedTeams.map(t => t.id);
    return submissions.filter(s => assignedIds.includes(s.teamId));
  }, [submissions, assignedTeams]);

  // My evaluations
  const myEvaluationsList = useMemo(() => {
    return evaluations.filter(e => e.reviewerId === currentUser?.id);
  }, [evaluations, currentUser]);

  if (isLoading && !activeHackathon) {
    return (
      <div className="space-y-6 text-left py-12">
        <div className="h-8 w-1/3 shimmer-bg rounded-lg"></div>
        <div className="h-64 shimmer-bg rounded-3xl" />
      </div>
    );
  }

  if (!activeHackathon) {
    return (
      <div className="text-center py-16 bg-white dark:bg-neutral-850 p-8 border rounded-3xl">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-neutral-850 dark:text-white">Hackathon Not Found</h3>
        <p className="text-xs text-neutral-450 mt-1">Assignments console could not be verified.</p>
      </div>
    );
  }

  // Table Column Definitions
  const teamColumns: Column<any>[] = [
    { key: 'name', label: 'Team Name', sortable: true, render: (t) => (
      <span className="font-bold text-neutral-800 dark:text-white">{t.name}</span>
    )},
    { key: 'members', label: 'Members', render: (t) => (
      <div className="flex -space-x-1.5">
        {t.members.map((m: any, i: number) => (
          <AvatarCircle key={i} name={m.name} size="sm" className="border-2 border-white dark:border-neutral-900" />
        ))}
      </div>
    )},
    { key: 'problem', label: 'Problem Track', render: (t) => {
      const prob = activeHackathon.problemStatements.find(p => p.id === t.problemStatementId);
      return <span className="text-xs font-semibold">{prob?.title || 'Not Selected'}</span>;
    }},
    { key: 'status', label: 'Status', render: (t) => (
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
        t.status === 'submitted' ? 'bg-teal-100 text-teal-700 border-teal-200' : 'bg-neutral-100 text-neutral-500 border-neutral-200'
      }`}>
        {t.status === 'submitted' ? 'Submitted' : 'Awaiting'}
      </span>
    )}
  ];

  const submissionColumns: Column<any>[] = [
    { key: 'teamName', label: 'Team Name', sortable: true, render: (s) => {
      const t = assignedTeams.find(x => x.id === s.teamId);
      return <span className="font-bold text-neutral-800 dark:text-white">{t?.name || 'Neural Knights'}</span>;
    }},
    { key: 'problem', label: 'Problem StatementSelected', render: (s) => {
      const prob = activeHackathon.problemStatements.find(p => p.id === s.problemStatementId);
      return <span className="text-xs font-semibold">{prob?.title || 'Screen Reader Overlay'}</span>;
    }},
    { key: 'submittedAt', label: 'Submitted At', sortable: true, render: (s) => new Date(s.submittedAt).toLocaleString() },
    { key: 'actions', label: 'Grade Scorecard', render: (s) => {
      const alreadyScored = myEvaluationsList.some(e => e.teamId === s.teamId);
      return alreadyScored ? (
        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-450 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1 rounded-lg">
          ✓ Graded
        </span>
      ) : (
        <Link
          to={`/reviewer/${activeHackathon.id}/evaluate/${s.teamId}`}
          className="inline-flex items-center px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all hover:shadow-sm"
        >
          Evaluate
        </Link>
      );
    }}
  ];

  const myEvalColumns: Column<any>[] = [
    { key: 'teamName', label: 'Team', render: (e) => <span className="font-bold text-neutral-808 dark:text-white">Neural Knights</span> },
    { key: 'totalScore', label: 'Weighted Grade', sortable: true, render: (e) => (
      <span className="text-xs font-bold text-amber-700 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400 px-2.5 py-0.5 rounded-lg border border-amber-100">
        {e.totalScore.toFixed(1)} / 10
      </span>
    )},
    { key: 'feedback', label: 'Comments Summary', render: (e) => (
      <span className="text-xs text-neutral-450 truncate block max-w-xs">{e.feedback || '-'}</span>
    )},
    { key: 'evaluatedAt', label: 'Graded On', sortable: true, render: (e) => new Date(e.evaluatedAt).toLocaleDateString() }
  ];

  return (
    <div className="space-y-6 text-left pb-16 animate-page-transition-enter">
      
      {/* Back button */}
      <Link to="/reviewer" className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1">
        ← Back to Assigned List
      </Link>

      {/* Header Panel */}
      <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-250/50 dark:border-neutral-800 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Evaluation Hub</span>
          <h2 className="text-2xl font-extrabold text-neutral-800 dark:text-white mt-1">
            {activeHackathon.name}
          </h2>
          <p className="text-xs text-neutral-450 mt-1">
            Rubric metrics & assigned team listings console.
          </p>
        </div>
        
        {/* Navigation Tabs buttons */}
        <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl self-start sm:self-center border dark:border-neutral-750">
          <button
            onClick={() => setActiveTab('teams')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'teams' ? 'bg-white dark:bg-neutral-700 text-neutral-800 dark:text-white shadow-sm' : 'text-neutral-450'}`}
          >
            Teams Assigned
          </button>
          <button
            onClick={() => setActiveTab('submissions')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'submissions' ? 'bg-white dark:bg-neutral-700 text-neutral-800 dark:text-white shadow-sm' : 'text-neutral-450'}`}
          >
            Submissions
          </button>
          <button
            onClick={() => setActiveTab('my-evaluations')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'my-evaluations' ? 'bg-white dark:bg-neutral-700 text-neutral-800 dark:text-white shadow-sm' : 'text-neutral-450'}`}
          >
            My Evaluations
          </button>
        </div>
      </div>

      {/* Dynamic Tab Body */}
      <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm">
        {activeTab === 'teams' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h4 className="font-bold text-neutral-850 dark:text-white text-sm">Assigned Teams list</h4>
              <p className="text-[11px] text-neutral-400">View team locked members details</p>
            </div>
            <DataTable
              columns={teamColumns}
              rows={assignedTeams}
              searchPlaceholder="Filter assigned teams..."
              searchKey="name"
              roleColor="amber"
            />
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h4 className="font-bold text-neutral-855 dark:text-white text-sm">Competitor Solutions</h4>
              <p className="text-[11px] text-neutral-400">Click evaluate on a solution to open the judging slider panel</p>
            </div>
            <DataTable
              columns={submissionColumns}
              rows={assignedSubmissions}
              searchPlaceholder="Filter submissions..."
              roleColor="amber"
              renderExpandedRow={(row) => (
                <div className="p-4 bg-neutral-50 dark:bg-neutral-900/20 border rounded-2xl text-xs text-left space-y-2.5 animate-page-transition-enter">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 block font-semibold">Solution Description Pitch</span>
                    <p className="p-3 border rounded-xl bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-350 leading-relaxed">
                      {row.description}
                    </p>
                  </div>
                  <div className="flex gap-4">
                    {row.demoLink && (
                      <div className="p-2 border bg-white dark:bg-neutral-850 rounded-xl max-w-xs truncate flex-1">
                        <span className="text-[9px] uppercase font-bold text-neutral-400 block">Repository Demo Link</span>
                        <a href={row.demoLink} target="_blank" rel="noreferrer" className="text-amber-600 font-semibold hover:underline mt-0.5 block truncate">
                          {row.demoLink}
                        </a>
                      </div>
                    )}
                    {row.attachmentName && (
                      <div className="p-2 border bg-white dark:bg-neutral-850 rounded-xl max-w-xs truncate flex-1">
                        <span className="text-[9px] uppercase font-bold text-neutral-400 block">Presentation Attachment</span>
                        <span className="font-semibold text-neutral-800 dark:text-white block mt-0.5 truncate">
                          📎 {row.attachmentName}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            />
          </div>
        )}

        {activeTab === 'my-evaluations' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h4 className="font-bold text-neutral-855 dark:text-white text-sm">Graded Evaluation History</h4>
              <p className="text-[11px] text-neutral-400">Historical summary logs of grades submitted by you</p>
            </div>
            <DataTable
              columns={myEvalColumns}
              rows={myEvaluationsList}
              roleColor="amber"
              renderExpandedRow={(row) => (
                <div className="p-4 bg-neutral-50 dark:bg-neutral-900/20 border rounded-2xl text-left space-y-3 animate-page-transition-enter">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block font-semibold">Rubric Breakdown Scores</span>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {activeHackathon.evaluationRubrics.map(r => (
                      <div key={r.id} className="p-2.5 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-100 dark:border-neutral-700/60 flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold text-neutral-700 dark:text-white">{r.name}</span>
                          <span className="text-[9px] text-neutral-400 block">weight: {r.weight}%</span>
                        </div>
                        <span className="font-extrabold text-neutral-800 dark:text-white">{row.rubricScores[r.id] || 0} / 10</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            />
          </div>
        )}
      </div>

    </div>
  );
};
