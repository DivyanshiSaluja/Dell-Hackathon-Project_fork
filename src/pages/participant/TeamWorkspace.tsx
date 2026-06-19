import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTeamStore } from '../../store/teamStore';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import { ConfirmModal } from '../../components/common/ConfirmModal';
import { AvatarCircle } from '../../components/common/AvatarCircle';
import { 
  RocketIcon, ShieldAlertIcon, CheckCircleIcon, ArrowLeftIcon, 
  AwardIcon
} from '../../components/common/CustomIcons';

export const TeamWorkspace: React.FC = () => {
  const { teamId: _teamId } = useParams<{ teamId: string }>();
  const navigate = useNavigate();

  const { currentUser } = useAuthStore();
  const { 
    myTeam, loadUserTeam, 
    updateProblem, lockTeam, 
    mySubmission, submitSolution,
    isLoading
  } = useTeamStore();

  const { activeHackathon, loadHackathon, evaluations, loadEvaluations } = useHackathonStore();

  // Local state for controls
  const [selectedProblemId, setSelectedProblemId] = useState('');
  const [solutionDesc, setSolutionDesc] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [attachment, setAttachment] = useState('vision_eye_pitchdeck.pdf');

  // Confirmation modal triggers
  const [isProblemLockModalOpen, setIsProblemLockModalOpen] = useState(false);
  const [isSolutionSubmitModalOpen, setIsSolutionSubmitModalOpen] = useState(false);

  useEffect(() => {
    if (currentUser) {
      loadUserTeam(currentUser.id, 'hack-1').then(team => {
        if (team) {
          loadEvaluations(team.hackathonId);
          loadHackathon(team.hackathonId);
        }
      });
    }
  }, [currentUser]);

  // Sync state once myTeam and mySubmission load
  useEffect(() => {
    if (myTeam) {
      setSelectedProblemId(myTeam.problemStatementId || '');
    }
    if (mySubmission) {
      setSolutionDesc(mySubmission.description || '');
      setDemoUrl(mySubmission.demoLink || '');
      setAttachment(mySubmission.attachmentName || 'vision_eye_pitchdeck.pdf');
    }
  }, [myTeam, mySubmission]);

  // Find evaluations details for this team
  const myEvaluation = useMemo(() => {
    if (!myTeam) return null;
    return evaluations.find(e => e.teamId === myTeam.id);
  }, [evaluations, myTeam]);

  const handleLockProblem = async () => {
    if (!myTeam || !selectedProblemId) return;
    try {
      await updateProblem(myTeam.id, selectedProblemId);
      // lock team composition too
      await lockTeam(myTeam.id);
      toast.success("Problem statement locked successfully! Team workspace initialized.");
    } catch (err: any) {
      toast.error(err.message || "Failed to lock track");
    }
  };

  const handleSolutionSubmit = async () => {
    if (!myTeam || !myTeam.problemStatementId) return;
    if (!solutionDesc || !demoUrl) {
      toast.error("Please fill in project description and demo URLs!");
      return;
    }

    try {
      await submitSolution(
        myTeam.id,
        myTeam.hackathonId,
        myTeam.problemStatementId,
        solutionDesc,
        demoUrl,
        attachment
      );
      toast.success("Solution Submitted Successfully! Reviewers notified.");
    } catch (e: any) {
      toast.error(e.message || "Unable to submit project");
    }
  };

  if (isLoading && !myTeam) {
    return (
      <div className="space-y-6 text-left py-12">
        <div className="h-8 w-1/4 shimmer-bg rounded-lg"></div>
        <div className="h-64 shimmer-bg rounded-3xl" />
      </div>
    );
  }

  if (!myTeam) {
    return (
      <div className="text-center py-16 bg-white dark:bg-neutral-850 p-8 border rounded-3xl text-left">
        <ShieldAlertIcon className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-neutral-850 dark:text-white">Workspace Access Denied</h3>
        <p className="text-xs text-neutral-450 mt-1">You are not a verified member of this team.</p>
        <button onClick={() => navigate('/participant')} className="text-xs font-bold text-teal-600 hover:underline mt-4">
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Pre-configured problem tracking
  const lockedProblem = activeHackathon?.problemStatements.find(p => p.id === myTeam.problemStatementId);

  return (
    <div className="space-y-8 text-left pb-16 animate-page-transition-enter">
      
      {/* Back navigation */}
      <button 
        onClick={() => navigate('/participant')}
        className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:underline"
      >
        <ArrowLeftIcon className="w-3.5 h-3.5" />
        Back to Dashboard
      </button>

      {/* Header Panel */}
      <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-250/50 dark:border-neutral-800 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Active Workspace</span>
          <h2 className="text-2xl font-extrabold text-neutral-800 dark:text-white mt-1">
            Team Console: {myTeam.name}
          </h2>
          <p className="text-xs text-neutral-450 mt-1">
            Build and submit solution specifications below.
          </p>
        </div>
        
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${
          myEvaluation ? 'bg-amber-100 text-amber-705 border-amber-200 animate-pulse' : 'bg-teal-100 text-teal-700 border-teal-200'
        }`}>
          {myEvaluation ? '✦ Scored scorecard' : myTeam.status === 'submitted' ? 'Solution Submitted' : 'Event Active'}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        
        {/* LEFT PANEL: Workspace forms */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Post-Evaluation state View Scorecard */}
          {myEvaluation ? (
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6 animate-page-transition-enter">
              
              <div className="flex justify-between items-end border-b border-neutral-100 dark:border-neutral-850 pb-4">
                <div className="flex items-center gap-2">
                  <AwardIcon className="w-6 h-6 text-amber-505" />
                  <div>
                    <h3 className="font-extrabold text-sm text-neutral-850 dark:text-white">Graded Evaluation Results</h3>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Weighted rubric scorecard awarded by judges</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block font-semibold">Total Score</span>
                  <span className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 block">
                    {myEvaluation.totalScore.toFixed(1)} / 10
                  </span>
                </div>
              </div>

              {/* Rubric scores breakdown table */}
              <div className="space-y-3.5">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block">Rubric Parameters Breakdown</span>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 font-semibold uppercase tracking-wider">
                      <th className="py-2.5">Criterion</th>
                      <th className="py-2.5 text-center">Weight</th>
                      <th className="py-2.5 text-right">Awarded</th>
                      <th className="py-2.5 text-right">Weighted score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-150 dark:divide-neutral-850">
                    {activeHackathon?.evaluationRubrics.map((r) => {
                      const scoreVal = myEvaluation.rubricScores[r.id] || 0;
                      const weighted = (scoreVal * r.weight) / 100;
                      return (
                        <tr key={r.id}>
                          <td className="py-3 font-semibold text-neutral-800 dark:text-white">{r.name}</td>
                          <td className="py-3 text-center text-neutral-450 font-bold">{r.weight}%</td>
                          <td className="py-3 text-right font-extrabold text-neutral-800 dark:text-white">{scoreVal} / 10</td>
                          <td className="py-3 text-right text-amber-600 font-extrabold dark:text-amber-400">+{weighted.toFixed(2)} pts</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Judge comments feedback block */}
              {myEvaluation.feedback && (
                <div className="space-y-1.5 border-t border-neutral-100 dark:border-neutral-850 pt-4">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block">Reviewer Feedback Remarks</span>
                  <p className="p-4 border rounded-2xl bg-neutral-50/50 dark:bg-neutral-900/10 text-xs leading-relaxed text-neutral-600 dark:text-neutral-350 italic">
                    "{myEvaluation.feedback}"
                  </p>
                </div>
              )}

            </div>
          ) : (
            /* Active hackathon state form workspace */
            <div className="space-y-6">
              
              {/* Problem track setup panel */}
              <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-md font-bold text-neutral-850 dark:text-white pb-3 border-b border-neutral-100 dark:border-neutral-800">
                  Select Problem Statement Track
                </h3>

                {lockedProblem ? (
                  /* Case: Track locked in */
                  <div className="space-y-3 animate-page-transition-enter text-left">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold text-neutral-805 dark:text-white">{lockedProblem.title}</span>
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-teal-100 text-teal-700 dark:bg-teal-950/20 dark:text-teal-400 rounded-full border">
                        {lockedProblem.domain}
                      </span>
                    </div>
                    {lockedProblem.context && (
                      <p className="text-xs text-neutral-450 leading-relaxed bg-neutral-50 dark:bg-neutral-900/5 p-3.5 rounded-xl border border-neutral-100">
                        {lockedProblem.context}
                      </p>
                    )}
                  </div>
                ) : (
                  /* Case: Dropdown selectors open */
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500">Problem Tracks</label>
                      <select
                        className="w-full px-4 py-2 text-sm border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl outline-none focus:border-teal-500"
                        value={selectedProblemId}
                        onChange={(e) => setSelectedProblemId(e.target.value)}
                      >
                        <option value="">Choose your track concept...</option>
                        {activeHackathon?.problemStatements.map(p => (
                          <option key={p.id} value={p.id}>{p.title} ({p.domain})</option>
                        ))}
                      </select>
                    </div>

                    <button
                      onClick={() => setIsProblemLockModalOpen(true)}
                      disabled={!selectedProblemId}
                      className="w-full py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-neutral-200 text-white font-bold rounded-xl text-xs transition-all hover:shadow"
                    >
                      Lock in Problem Statement
                    </button>
                  </div>
                )}
              </div>

              {/* Solution Submission Workspace */}
              {lockedProblem && (
                <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 animate-page-transition-enter">
                  <h3 className="text-md font-bold text-neutral-855 dark:text-white pb-3 border-b border-neutral-100 dark:border-neutral-800">
                    Solution Submission Workspace
                  </h3>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-500">Project Description Summary (Markdown Supported)</label>
                      <textarea
                        rows={6}
                        className="w-full px-4 py-2.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none resize-none"
                        placeholder="Provide details about vision, tech complexity, libraries, ML frameworks utilized..."
                        value={solutionDesc}
                        onChange={(e) => setSolutionDesc(e.target.value)}
                        disabled={myTeam.status === 'submitted'}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-500">Repository Demo Link (GitHub / YouTube)</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none"
                          placeholder="https://github.com/username/project"
                          value={demoUrl}
                          onChange={(e) => setDemoUrl(e.target.value)}
                          disabled={myTeam.status === 'submitted'}
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-neutral-500">Pitch Deck Attachment</label>
                        <input
                          type="text"
                          disabled
                          className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-750 dark:bg-neutral-800 dark:text-neutral-500 rounded-xl text-sm outline-none bg-neutral-50 cursor-not-allowed"
                          value={attachment}
                        />
                      </div>
                    </div>

                    {myTeam.status === 'submitted' ? (
                      <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 p-3 rounded-2xl border border-emerald-100">
                        <CheckCircleIcon className="w-4 h-4" />
                        Project Solution locked and submitted successfully!
                      </div>
                    ) : (
                      <button
                        onClick={() => setIsSolutionSubmitModalOpen(true)}
                        className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-all hover:shadow active:scale-[0.98]"
                      >
                        Submit Solution
                      </button>
                    )}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* RIGHT PANEL: Team members circle badges */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="font-bold text-neutral-850 dark:text-white text-xs">Teammate Roster</h4>
            
            <div className="space-y-3.5">
              {myTeam.members.map((m, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 border dark:border-neutral-800 rounded-xl hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors">
                  <AvatarCircle name={m.name} size="sm" role="participant" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-neutral-805 dark:text-white">{m.name}</p>
                    <p className="text-[9px] text-neutral-450 capitalize">{m.role} • {m.college || 'Competitor'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Confirmation Modals */}
      <ConfirmModal
        isOpen={isProblemLockModalOpen}
        title="Lock Problem statement track?"
        message="This operation is irreversible. Locking problem track closes team membership edit modifications."
        onConfirm={handleLockProblem}
        onCancel={() => setIsProblemLockModalOpen(false)}
        roleColor="teal"
      />

      <ConfirmModal
        isOpen={isSolutionSubmitModalOpen}
        title="Lock Solution Submission?"
        message="Submitting locking edits locks project parameters. Verify code links are functional."
        onConfirm={handleSolutionSubmit}
        onCancel={() => setIsSolutionSubmitModalOpen(false)}
        roleColor="teal"
      />

    </div>
  );
};
