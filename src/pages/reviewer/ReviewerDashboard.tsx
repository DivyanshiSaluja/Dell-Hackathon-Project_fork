import React, { useState } from 'react';
import { ArrowRightIcon, StarIcon, UsersIcon, TrendUpIcon } from '../../components/common/CustomIcons';

interface Assignment {
  id: string;
  hackathonName: string;
  teamsAssigned: number;
  pendingReviews: number;
  completedReviews: number;
  evaluationProgress: number;
}

export const ReviewerDashboard: React.FC = () => {
  const [assignments] = useState<Assignment[]>([
    {
      id: '1',
      hackathonName: 'Global AI Summit 2026',
      teamsAssigned: 8,
      pendingReviews: 3,
      completedReviews: 5,
      evaluationProgress: 62
    },
    {
      id: '2',
      hackathonName: 'Web Dev Championship',
      teamsAssigned: 6,
      pendingReviews: 2,
      completedReviews: 4,
      evaluationProgress: 67
    },
  ]);

  const [consistencyScore] = useState(94);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Reviewer Dashboard</h1>
        <p className="text-neutral-400 mt-1">Manage your hackathon assignments and evaluations</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
          <p className="text-sm text-neutral-400 mb-2">Assigned Hackathons</p>
          <p className="text-3xl font-bold text-violet-400">{assignments.length}</p>
        </div>
        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
          <p className="text-sm text-neutral-400 mb-2">Total Assigned Teams</p>
          <p className="text-3xl font-bold text-emerald-400">{assignments.reduce((sum, a) => sum + a.teamsAssigned, 0)}</p>
        </div>
        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
          <p className="text-sm text-neutral-400 mb-2">Pending Reviews</p>
          <p className="text-3xl font-bold text-yellow-400">{assignments.reduce((sum, a) => sum + a.pendingReviews, 0)}</p>
        </div>
        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
          <p className="text-sm text-neutral-400 mb-2">Consistency Score</p>
          <p className="text-3xl font-bold text-emerald-400">{consistencyScore}%</p>
        </div>
      </div>

      {/* Assigned Hackathons */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Assigned Hackathons</h2>
        {assignments.map((assignment) => (
          <div key={assignment.id} className="p-6 bg-neutral-800 border border-neutral-700 rounded-2xl hover:border-violet-700 transition-all group">
            <div className="grid md:grid-cols-4 gap-6 items-start">
              {/* Info */}
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors">
                  {assignment.hackathonName}
                </h3>
                <p className="text-sm text-neutral-400 mt-2">Review teams and submit evaluations</p>
              </div>

              {/* Stats */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-400">Teams Assigned</span>
                  <span className="text-lg font-bold text-teal-400">{assignment.teamsAssigned}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-neutral-400">Completed</span>
                  <span className="text-lg font-bold text-emerald-400">{assignment.completedReviews}</span>
                </div>
              </div>

              {/* Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-neutral-400">Progress</span>
                  <span className="text-sm font-bold text-neutral-300">{assignment.evaluationProgress}%</span>
                </div>
                <div className="h-2 bg-neutral-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-violet-600 to-teal-500 transition-all"
                    style={{ width: `${assignment.evaluationProgress}%` }}
                  />
                </div>
              </div>

              {/* Action */}
              <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold transition-colors w-full">
                View Teams
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <TrendUpIcon className="w-5 h-5 text-violet-400" />
            Reviewer Insights
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-neutral-700/50 rounded-lg">
              <span className="text-neutral-400">Average Score</span>
              <span className="font-bold text-white">7.8 / 10</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-700/50 rounded-lg">
              <span className="text-neutral-400">Peer Average</span>
              <span className="font-bold text-white">7.5 / 10</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-700/50 rounded-lg">
              <span className="text-neutral-400">Consistency Trend</span>
              <span className="font-bold text-emerald-400">↑ Improving</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <StarIcon className="w-5 h-5 text-amber-400" />
            Profile Completion
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-neutral-400">Profile Status</span>
              <span className="text-sm font-bold text-emerald-400">Complete</span>
            </div>
            <div className="h-2 bg-neutral-700 rounded-full overflow-hidden">
              <div className="h-full w-full bg-emerald-500" />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <span className="text-emerald-400">✓ Expertise Set</span>
              <span className="text-emerald-400">✓ Experience Added</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
