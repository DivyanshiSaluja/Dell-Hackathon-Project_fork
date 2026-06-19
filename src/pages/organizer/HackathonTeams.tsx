import React, { useState } from 'react';
import { UsersIcon, CheckCircleIcon } from '../../components/common/CustomIcons';

interface Team {
  id: string;
  name: string;
  coverageScore: number;
  problemStatement: string;
  members: number;
  status: 'forming' | 'active' | 'submitted';
}

export const HackathonTeams: React.FC = () => {
  const [teams] = useState<Team[]>([
    {
      id: '1',
      name: 'Neural Knights',
      coverageScore: 92,
      problemStatement: 'AI Screen Reader',
      members: 4,
      status: 'active'
    },
    {
      id: '2',
      name: 'Code Crimson',
      coverageScore: 78,
      problemStatement: 'Eco Tracking App',
      members: 3,
      status: 'active'
    },
    {
      id: '3',
      name: 'Tech Titans',
      coverageScore: 85,
      problemStatement: 'Smart Parking System',
      members: 5,
      status: 'submitted'
    },
  ]);

  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'forming':
        return 'bg-yellow-950/30 text-yellow-400';
      case 'active':
        return 'bg-violet-950/30 text-violet-400';
      case 'submitted':
        return 'bg-emerald-950/30 text-emerald-400';
      default:
        return '';
    }
  };

  const getCoverageColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-rose-400';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Teams</h2>
        <p className="text-neutral-400 mt-1">Monitor team formation and skill coverage</p>
      </div>

      {/* Teams Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div
            key={team.id}
            onClick={() => setSelectedTeam(team)}
            className="p-6 bg-neutral-800 border border-neutral-700 rounded-2xl hover:border-violet-700 hover:shadow-lg transition-all cursor-pointer"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">{team.name}</h3>
                <p className="text-sm text-neutral-400 mt-1">{team.problemStatement}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize whitespace-nowrap ml-2 ${getStatusColor(team.status)}`}>
                {team.status}
              </span>
            </div>

            {/* Coverage Score */}
            <div className="mb-4 pb-4 border-b border-neutral-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-400">Skill Coverage</span>
                <span className={`font-bold ${getCoverageColor(team.coverageScore)}`}>
                  {team.coverageScore}%
                </span>
              </div>
              <div className="h-2 bg-neutral-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-emerald-500 transition-all"
                  style={{ width: `${team.coverageScore}%` }}
                />
              </div>
            </div>

            {/* Members */}
            <div className="flex items-center gap-2 text-neutral-400">
              <UsersIcon className="w-4 h-4" />
              <span className="text-sm">{team.members} Members</span>
            </div>
          </div>
        ))}
      </div>

      {/* Team Details Modal */}
      {selectedTeam && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-800 border border-neutral-700 rounded-2xl max-w-2xl w-full p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">{selectedTeam.name}</h2>
                <p className="text-neutral-400 mt-1">{selectedTeam.problemStatement}</p>
              </div>
              <button
                onClick={() => setSelectedTeam(null)}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Team Info */}
            <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-neutral-700/30 rounded-lg">
              <div>
                <p className="text-2xl font-bold text-violet-400">{selectedTeam.members}</p>
                <p className="text-xs text-neutral-400 mt-1">Members</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">{selectedTeam.coverageScore}%</p>
                <p className="text-xs text-neutral-400 mt-1">Coverage</p>
              </div>
              <div>
                <p className="text-xl font-bold capitalize text-yellow-400">{selectedTeam.status}</p>
                <p className="text-xs text-neutral-400 mt-1">Status</p>
              </div>
            </div>

            {/* Skill Matrix */}
            <div className="bg-neutral-700/30 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-white mb-4">Skill Matrix</h3>
              <div className="grid grid-cols-2 gap-3">
                {['Backend', 'Frontend', 'AI/ML', 'Design', 'Cloud', 'DevOps'].map((skill) => (
                  <div key={skill} className="flex items-center justify-between p-2 bg-neutral-800 rounded">
                    <span className="text-sm text-neutral-300">{skill}</span>
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedTeam(null)}
              className="w-full px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
