import React, { useState } from 'react';
import { UsersIcon, SparklesIcon, ArrowRightIcon } from '../../components/common/CustomIcons';

interface Team {
  id: string;
  name: string;
  problemStatement: string;
  coverageScore: number;
  missingSkills: string[];
  currentMembers: number;
  compatibilityScore: number;
  description: string;
}

export const RecruitmentMarketplace: React.FC = () => {
  const [teams] = useState<Team[]>([
    {
      id: '1',
      name: 'Neural Knights',
      problemStatement: 'AI Screen Reader',
      coverageScore: 68,
      missingSkills: ['Backend'],
      currentMembers: 3,
      compatibilityScore: 94,
      description: 'Building an accessible AI-powered screen reader for the web'
    },
    {
      id: '2',
      name: 'Code Crimson',
      problemStatement: 'Eco Tracking App',
      coverageScore: 55,
      missingSkills: ['AI/ML', 'Cloud'],
      currentMembers: 2,
      compatibilityScore: 82,
      description: 'Track and reduce carbon footprint with machine learning'
    },
    {
      id: '3',
      name: 'Tech Titans',
      problemStatement: 'Smart Parking System',
      coverageScore: 75,
      missingSkills: ['Design'],
      currentMembers: 4,
      compatibilityScore: 88,
      description: 'IoT-based smart parking solution with real-time availability'
    },
  ]);

  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Join a Team</h1>
        <p className="text-neutral-400 mt-1">Find teams that match your skills and interests</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 p-4 bg-neutral-800 border border-neutral-700 rounded-xl">
        <input
          type="text"
          placeholder="Search teams..."
          className="flex-1 min-w-48 px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-violet-600"
        />
        <select className="px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white focus:outline-none focus:border-violet-600">
          <option>All Problem Statements</option>
          <option>AI/ML</option>
          <option>Web Dev</option>
          <option>Mobile</option>
        </select>
        <select className="px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white focus:outline-none focus:border-violet-600">
          <option>All Sizes</option>
          <option>Small (2-3)</option>
          <option>Medium (3-5)</option>
          <option>Large (5+)</option>
        </select>
      </div>

      {/* Teams Grid */}
      <div className="space-y-4">
        {teams.map((team) => (
          <div
            key={team.id}
            onClick={() => setSelectedTeam(team)}
            className="p-6 bg-neutral-800 border border-neutral-700 rounded-2xl hover:border-violet-700 transition-all cursor-pointer group"
          >
            <div className="grid md:grid-cols-4 gap-6 items-start">
              {/* Team Info */}
              <div className="md:col-span-2 space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors">
                    {team.name}
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1">{team.problemStatement}</p>
                </div>

                <p className="text-neutral-400 text-sm leading-relaxed">
                  {team.description}
                </p>

                {/* Missing Skills */}
                <div className="flex flex-wrap gap-2">
                  {team.missingSkills.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-rose-950/30 text-rose-400 rounded text-xs font-semibold">
                      Needs: {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3">
                <div className="p-3 bg-violet-950/30 border border-violet-800 rounded-lg">
                  <p className="text-xs text-violet-400 font-semibold mb-1">Coverage Score</p>
                  <p className="text-2xl font-bold text-violet-300">{team.coverageScore}%</p>
                </div>

                <div className="p-3 bg-teal-950/30 border border-teal-800 rounded-lg">
                  <p className="text-xs text-teal-400 font-semibold mb-1">Compatibility</p>
                  <p className="text-2xl font-bold text-teal-300">{team.compatibilityScore}%</p>
                </div>

                <div className="p-3 bg-neutral-700/50 border border-neutral-600 rounded-lg">
                  <p className="text-xs text-neutral-400 font-semibold mb-1">Members</p>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="w-4 h-4 text-neutral-400" />
                    <p className="font-bold text-white">{team.currentMembers}</p>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="flex flex-col gap-2">
                <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold transition-colors text-sm">
                  Request Join
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTeam(team);
                  }}
                  className="px-4 py-2 border border-neutral-600 text-neutral-300 rounded-lg hover:bg-neutral-700 transition-colors text-sm"
                >
                  View Details
                </button>
              </div>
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
                className="text-neutral-400 hover:text-white transition-colors text-2xl"
              >
                ✕
              </button>
            </div>

            <p className="text-neutral-300 mb-6">{selectedTeam.description}</p>

            {/* Compatibility Analysis */}
            <div className="bg-neutral-700/30 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-white mb-4">Why This Match?</h3>
              <p className="text-neutral-300 text-sm">
                Joining this team increases their skill coverage from {selectedTeam.coverageScore}% to 92%. 
                Your expertise in {selectedTeam.missingSkills[0]} perfectly fills their critical gap.
              </p>
            </div>

            {/* Team Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-3 bg-neutral-700/50 rounded-lg">
                <p className="text-xs text-neutral-400 mb-1">Current Members</p>
                <p className="text-lg font-bold text-white">{selectedTeam.currentMembers}</p>
              </div>
              <div className="p-3 bg-neutral-700/50 rounded-lg">
                <p className="text-xs text-neutral-400 mb-1">Coverage Score</p>
                <p className="text-lg font-bold text-violet-300">{selectedTeam.coverageScore}%</p>
              </div>
              <div className="p-3 bg-neutral-700/50 rounded-lg">
                <p className="text-xs text-neutral-400 mb-1">Your Match %</p>
                <p className="text-lg font-bold text-teal-300">{selectedTeam.compatibilityScore}%</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedTeam(null)}
                className="flex-1 px-4 py-2 border border-neutral-600 text-neutral-300 rounded-lg hover:bg-neutral-700 transition-colors"
              >
                Close
              </button>
              <button className="flex-1 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold transition-colors">
                Request to Join
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
