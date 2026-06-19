import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import { AlertTriangle, CheckCircleIcon } from '../../components/common/CustomIcons';

export const EvaluateSubmission: React.FC = () => {
  const { hackathonId, teamId } = useParams<{ hackathonId: string; teamId: string }>();
  const navigate = useNavigate();
  
  const { currentUser } = useAuthStore();
  const { 
    activeHackathon, loadHackathon,
    submissions, loadSubmissions,
    submitEvaluation,
    isLoading
  } = useHackathonStore();

  // Local state for scores
  const [scores, setScores] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (hackathonId) {
      loadHackathon(hackathonId);
      loadSubmissions(hackathonId);
    }
  }, [hackathonId]);

  // Find team details
  const team = useMemo(() => {
    const mockTeams = [
      { id: 'team-1', name: 'Neural Knights', problemStatementId: 'prob-3', description: 'Building an AI screen reader overlay.' }
    ];
    return mockTeams.find(t => t.id === teamId);
  }, [teamId]);

  // Find submission details
  const submission = useMemo(() => {
    return submissions.find(s => s.teamId === teamId);
  }, [submissions, teamId]);

  // Initialize scores state once rubric loads
  useEffect(() => {
    if (activeHackathon && Object.keys(scores).length === 0) {
      const initial: Record<string, number> = {};
      activeHackathon.evaluationRubrics.forEach(r => {
        initial[r.id] = 0; // default 0, but must be explicitly adjusted or validated
      });
      setScores(initial);
    }
  }, [activeHackathon]);

  const handleScoreChange = (rubricId: string, val: number) => {
    // clamp between 0 and 10
    const clamped = Math.max(0, Math.min(10, val));
    setScores(prev => ({
      ...prev,
      [rubricId]: clamped
    }));
  };

  // Live total weighted score calculation
  const totalWeightedScore = useMemo(() => {
    if (!activeHackathon) return 0;
    
    let sum = 0;
    activeHackathon.evaluationRubrics.forEach(r => {
      const scoreVal = scores[r.id] || 0;
      sum += (scoreVal * r.weight) / 100;
    });
    return sum;
  }, [scores, activeHackathon]);

  const isAllScoresFilled = useMemo(() => {
    if (!activeHackathon) return false;
    return activeHackathon.evaluationRubrics.every(r => scores[r.id] !== undefined);
  }, [scores, activeHackathon]);

  const onSubmitScorecard = async () => {
    if (!activeHackathon || !currentUser || !teamId) return;

    try {
      await submitEvaluation(
        activeHackathon.id,
        teamId,
        currentUser.id,
        scores,
        totalWeightedScore,
        feedback
      );
      toast.success("Scorecard Evaluation Submitted!");
      navigate(`/reviewer/${activeHackathon.id}`);
    } catch (e: any) {
      toast.error(e.message || "Failed to submit evaluation");
    }
  };

  if (isLoading && !activeHackathon) {
    return (
      <div className="space-y-6 text-left py-12">
        <div className="h-8 w-1/4 shimmer-bg rounded-lg"></div>
        <div className="h-96 shimmer-bg rounded-3xl" />
      </div>
    );
  }

  if (!activeHackathon || !team || !submission) {
    return (
      <div className="text-center py-16 bg-white dark:bg-neutral-850 p-8 border rounded-3xl text-left">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-neutral-855 dark:text-white">Submission Review Not Found</h3>
        <p className="text-xs text-neutral-450 mt-1">This solution submission does not exist or has not been uploaded yet.</p>
        <Link to="/reviewer" className="text-xs font-bold text-amber-700 hover:underline mt-4 inline-block">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const problem = activeHackathon.problemStatements.find(p => p.id === submission.problemStatementId);

  return (
    <div className="space-y-8 text-left pb-16 max-w-4xl mx-auto animate-page-transition-enter">
      
      {/* Navigation */}
      <Link to={`/reviewer/${activeHackathon.id}`} className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline">
        ← Cancel and Return
      </Link>

      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white">
          Grade Team Submission
        </h2>
        <p className="text-xs text-neutral-450">
          Scoring team <strong>{team.name}</strong> for track theme: <strong>{activeHackathon.name}</strong>
        </p>
      </div>

      {/* Solutions overview */}
      <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl space-y-4 shadow-sm">
        <div>
          <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Solution Topic / Problem Track</span>
          <h3 className="font-bold text-md text-neutral-850 dark:text-white mt-1">
            {problem?.title || 'Screen Reader Overlay'}
          </h3>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold text-neutral-400 block">Project Description Summary</span>
          <p className="p-4 border rounded-2xl bg-neutral-50/50 dark:bg-neutral-900/10 text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed">
            {submission.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 pt-1 text-xs">
          {submission.demoLink && (
            <div className="p-3 border rounded-xl bg-white dark:bg-neutral-800 flex-1 min-w-[200px]">
              <span className="text-[9px] uppercase font-bold text-neutral-450 block">Live Demo Repository URL</span>
              <a href={submission.demoLink} target="_blank" rel="noreferrer" className="text-amber-700 font-bold hover:underline block truncate mt-0.5">
                {submission.demoLink}
              </a>
            </div>
          )}
          {submission.attachmentName && (
            <div className="p-3 border rounded-xl bg-white dark:bg-neutral-800 flex-1 min-w-[200px]">
              <span className="text-[9px] uppercase font-bold text-neutral-450 block">Pitch Deck Attachment</span>
              <span className="font-bold text-neutral-800 dark:text-white mt-0.5 block truncate">
                📎 {submission.attachmentName}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Scorecard Slider inputs */}
      <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6">
        <div>
          <h3 className="text-md font-bold text-neutral-850 dark:text-white pb-3 border-b border-neutral-100 dark:border-neutral-850">
            Rubric Evaluation Parameters
          </h3>
          <p className="text-[11px] text-neutral-400 mt-1">Adjust sliders between 0 and 10 for each criterion.</p>
        </div>

        <div className="space-y-6">
          {activeHackathon.evaluationRubrics.map((r) => {
            const currentVal = scores[r.id] || 0;
            const weightedVal = (currentVal * r.weight) / 100;
            
            return (
              <div 
                key={r.id} 
                className="p-5 border border-neutral-150 dark:border-neutral-800 rounded-2xl bg-neutral-50/20 text-left space-y-4 hover:border-amber-350 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-neutral-800 dark:text-white">{r.name}</h4>
                    {r.description && <p className="text-[10px] text-neutral-400 mt-0.5">{r.description}</p>}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-705 dark:bg-amber-950/20 dark:text-amber-400 rounded border">
                    Weight: {r.weight}%
                  </span>
                </div>

                {/* Slider inputs row */}
                <div className="flex items-center gap-6">
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    className="flex-1 accent-amber-600 bg-neutral-200 rounded-lg cursor-pointer h-2"
                    value={currentVal}
                    onChange={(e) => handleScoreChange(r.id, Number(e.target.value))}
                  />
                  
                  {/* Score box */}
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.5"
                      className="w-16 px-2.5 py-1 text-center border border-neutral-250 dark:border-neutral-700 dark:bg-neutral-800 rounded-lg text-xs font-extrabold outline-none"
                      value={currentVal}
                      onChange={(e) => handleScoreChange(r.id, Number(e.target.value))}
                    />
                    <span className="text-xs text-neutral-400 font-semibold">/10</span>
                  </div>
                </div>

                {/* Weighted score info */}
                <div className="text-right text-[10px] font-bold text-neutral-400">
                  Weighted impact: <span className="text-amber-600 font-extrabold dark:text-amber-400">+{weightedVal.toFixed(2)} pts</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live weighted total */}
        <div className="flex justify-between items-center p-5 rounded-2xl border border-dashed border-amber-250 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/15">
          <span className="text-xs font-extrabold text-neutral-500">Live Total Score scorecard</span>
          <div className="flex items-center gap-2 text-xl font-extrabold text-amber-700 dark:text-amber-400">
            <span>{totalWeightedScore.toFixed(2)} / 10</span>
            <CheckCircleIcon className="w-5 h-5 text-amber-500" />
          </div>
        </div>

        {/* Comments text */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between items-center text-xs font-semibold text-neutral-500">
            <label>Judging Comments & Feedback (Optional)</label>
            <span>{feedback.length} characters</span>
          </div>
          <textarea
            rows={4}
            className="w-full px-4 py-2.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-xs outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-none"
            placeholder="Provide constructive feedback for the team..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button
          onClick={onSubmitScorecard}
          disabled={!isAllScoresFilled}
          className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 disabled:bg-neutral-200 disabled:text-neutral-400 text-white font-extrabold rounded-xl transition-all hover:shadow-md active:scale-[0.98]"
        >
          Submit Scorecard
        </button>
      </div>

    </div>
  );
};
