import React, { useState } from 'react';
import { StarIcon } from '../../components/common/CustomIcons';

interface Team {
  id: string;
  name: string;
  problemStatement: string;
  repositoryUrl: string;
  demoUrl: string;
  techStack: string[];
}

export const EvaluationScreenEnhanced: React.FC<{ teamId: string }> = ({ teamId }) => {
  const [team] = useState<Team>({
    id: teamId,
    name: 'Neural Knights',
    problemStatement: 'AI Screen Reader',
    repositoryUrl: 'https://github.com/neuralknight...',
    demoUrl: 'https://demo.neuralknight...',
    techStack: ['Python', 'React', 'TensorFlow', 'FastAPI']
  });

  const [scores, setScores] = useState<Record<string, number>>({
    innovation: 0,
    technicalDepth: 0,
    scalability: 0,
    impact: 0,
    presentation: 0
  });

  const [comments, setComments] = useState('');

  const criteria = [
    { key: 'innovation', label: 'Innovation', weight: 20 },
    { key: 'technicalDepth', label: 'Technical Depth', weight: 25 },
    { key: 'scalability', label: 'Scalability', weight: 20 },
    { key: 'impact', label: 'Impact', weight: 20 },
    { key: 'presentation', label: 'Presentation', weight: 15 }
  ];

  const handleScoreChange = (key: string, value: number) => {
    setScores(prev => ({ ...prev, [key]: value }));
  };

  const totalScore = Object.values(scores).reduce((sum, val) => sum + val, 0) / Object.keys(scores).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-violet-900/30 to-emerald-900/30 border border-violet-700 rounded-2xl">
        <h1 className="text-2xl font-bold text-white">Evaluate Submission</h1>
        <p className="text-neutral-400 mt-2">Team: {team.name}</p>
      </div>

      {/* Team Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl space-y-4">
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Team Name</p>
            <h3 className="text-xl font-bold text-white">{team.name}</h3>
          </div>
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Problem Statement</p>
            <p className="text-neutral-300">{team.problemStatement}</p>
          </div>
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-2">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {team.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-violet-950/30 text-violet-400 rounded-full text-xs font-semibold">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl space-y-4">
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Repository</p>
            <a href={team.repositoryUrl} target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 break-all">
              {team.repositoryUrl}
            </a>
          </div>
          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Demo Link</p>
            <a href={team.demoUrl} target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-violet-300 break-all">
              {team.demoUrl}
            </a>
          </div>
        </div>
      </div>

      {/* Rubric Scoring */}
      <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-2xl space-y-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Evaluation Rubric</h2>
          <div className="p-3 bg-violet-950/30 border border-violet-800 rounded-lg">
            <p className="text-xs text-violet-400 font-semibold mb-1">Overall Score</p>
            <p className="text-2xl font-bold text-violet-300">{totalScore.toFixed(1)}</p>
          </div>
        </div>

        <div className="space-y-6">
          {criteria.map((criterion) => (
            <div key={criterion.key} className="space-y-3 pb-6 border-b border-neutral-700 last:border-0">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-white">{criterion.label}</h3>
                  <p className="text-xs text-neutral-500 mt-1">Weight: {criterion.weight}%</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-emerald-400">{scores[criterion.key]}</p>
                  <p className="text-xs text-neutral-400">/ 10</p>
                </div>
              </div>

              {/* Slider */}
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={scores[criterion.key]}
                  onChange={(e) => handleScoreChange(criterion.key, parseInt(e.target.value))}
                  className="flex-1 h-2 bg-neutral-700 rounded-lg appearance-none accent-violet-600 cursor-pointer"
                />
              </div>

              {/* Score Indicators */}
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>Poor</span>
                <span>Good</span>
                <span>Excellent</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comments */}
      <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl space-y-4">
        <h3 className="text-lg font-bold text-white">Feedback (Optional)</h3>
        <textarea
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Provide constructive feedback for the team..."
          className="w-full px-4 py-3 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-violet-600 h-24 resize-none"
        />
        <p className="text-xs text-neutral-400">{comments.length} / 500 characters</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button className="flex-1 px-6 py-3 border border-neutral-600 text-neutral-300 rounded-lg hover:bg-neutral-700 transition-colors font-semibold">
          Save Draft
        </button>
        <button className="flex-1 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
          <StarIcon className="w-5 h-5" />
          Submit Evaluation
        </button>
      </div>
    </div>
  );
};
