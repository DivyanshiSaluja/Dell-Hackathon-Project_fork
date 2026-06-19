import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, RocketIcon, UsersIcon, CheckCircleIcon, TrendUpIcon } from '../../components/common/CustomIcons';

interface HackathonWorkspace {
  hackathonId: string;
  hackathonName: string;
  teamId: string;
  teamName: string;
  status: 'forming' | 'active' | 'submitted' | 'evaluated';
  registrationStatus: 'approved' | 'pending' | 'rejected';
  teamMembers: number;
  coverageScore: number;
  submissionStatus: 'pending' | 'draft' | 'submitted';
}

export const ParticipantHackathonWorkspace: React.FC<{ hackathonId: string }> = ({ hackathonId }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'team' | 'recruitment' | 'submission' | 'results' | 'appeals'>('overview');
  
  const [workspace] = useState<HackathonWorkspace>({
    hackathonId,
    hackathonName: 'Global AI Summit 2026',
    teamId: '1',
    teamName: 'Neural Knights',
    status: 'active',
    registrationStatus: 'approved',
    teamMembers: 4,
    coverageScore: 92,
    submissionStatus: 'draft'
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-violet-900/30 to-emerald-900/30 border border-violet-700 rounded-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">{workspace.hackathonName}</h1>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-2 px-3 py-1 bg-emerald-950/30 text-emerald-400 rounded-full text-sm font-semibold">
                <CheckCircleIcon className="w-4 h-4" />
                {workspace.registrationStatus === 'approved' && 'Registration Approved'}
              </span>
              <span className="text-neutral-400">Team: {workspace.teamName}</span>
            </div>
          </div>
          <RocketIcon className="w-12 h-12 text-violet-400 opacity-20" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-700">
        {(['overview', 'team', 'recruitment', 'submission', 'results', 'appeals'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-semibold transition-colors border-b-2 capitalize ${
              activeTab === tab
                ? 'text-violet-400 border-violet-600'
                : 'text-neutral-400 border-transparent hover:text-neutral-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
                <p className="text-sm text-neutral-400 mb-2">Registration Status</p>
                <p className="text-2xl font-bold text-emerald-400 capitalize">{workspace.registrationStatus}</p>
              </div>
              <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
                <p className="text-sm text-neutral-400 mb-2">Team Members</p>
                <p className="text-2xl font-bold text-emerald-400">{workspace.teamMembers}</p>
              </div>
              <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
                <p className="text-sm text-neutral-400 mb-2">Coverage Score</p>
                <p className="text-2xl font-bold text-violet-400">{workspace.coverageScore}%</p>
              </div>
            </div>

            <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl space-y-4">
              <h3 className="text-lg font-bold text-white">Problem Statement</h3>
              <p className="text-neutral-400">
                Build an AI-powered screen reader that helps visually impaired users navigate web applications with high accuracy and real-time feedback.
              </p>
              <div className="flex gap-3">
                <span className="px-3 py-1 bg-violet-950/30 text-violet-400 rounded-full text-sm font-semibold">AI/ML</span>
                <span className="px-3 py-1 bg-emerald-950/30 text-emerald-400 rounded-full text-sm font-semibold">Hard</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-4">Team Members</h3>
              <div className="space-y-3">
                {Array.from({ length: workspace.teamMembers }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-neutral-700/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-white">Team Member {i + 1}</p>
                        <p className="text-xs text-neutral-400">{['Backend', 'Frontend', 'AI/ML', 'Design'][i]}</p>
                      </div>
                    </div>
                    <CheckCircleIcon className="w-5 h-5 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-4">Skill Coverage</h3>
              <div className="space-y-3">
                {['Backend', 'Frontend', 'AI/ML', 'Design', 'Cloud', 'DevOps'].map((skill, i) => (
                  <div key={skill} className="flex items-center justify-between">
                    <span className="text-neutral-400">{skill}</span>
                    <div className="h-2 w-32 bg-neutral-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-600 to-emerald-500"
                        style={{ width: `${[100, 90, 85, 75, 60, 45][i]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'submission' && (
          <div className="space-y-6">
            <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-4">Submission Status</h3>
              <p className="text-sm text-neutral-400 mb-4">
                Status: <span className="text-yellow-400 font-semibold">Draft</span>
              </p>
              <p className="text-xs text-neutral-500 mb-4">
                Deadline: June 28, 2026
              </p>
              <Link
                to="#"
                className="inline-block px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold transition-colors"
              >
                Edit Submission
              </Link>
            </div>

            <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
              <h3 className="text-lg font-bold text-white mb-4">Submission Form</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-neutral-300 mb-2">Project Name</label>
                  <input
                    type="text"
                    placeholder="e.g., AI Screen Reader Pro"
                    className="w-full px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-violet-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-300 mb-2">GitHub Repository</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    className="w-full px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-violet-600"
                  />
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 border border-neutral-600 text-neutral-300 rounded-lg hover:bg-neutral-700 transition-colors font-semibold">
                    Save Draft
                  </button>
                  <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors font-semibold">
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl text-center py-12">
            <TrendUpIcon className="w-12 h-12 text-neutral-500 mx-auto mb-4 opacity-50" />
            <p className="text-neutral-400 mb-2">Results will be available after the evaluation period</p>
            <p className="text-sm text-neutral-500">Check back on July 5, 2026</p>
          </div>
        )}

        {activeTab === 'appeals' && (
          <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-xl">
            <h3 className="text-lg font-bold text-white mb-4">Submit an Appeal</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-neutral-300 mb-2">Disputed Criterion</label>
                <select className="w-full px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white focus:outline-none focus:border-violet-600">
                  <option>Innovation</option>
                  <option>Technical Depth</option>
                  <option>Scalability</option>
                  <option>Impact</option>
                  <option>Presentation</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-300 mb-2">Appeal Reason</label>
                <textarea
                  placeholder="Explain why you think the score is incorrect..."
                  className="w-full px-4 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-violet-600 h-24"
                />
              </div>
              <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold transition-colors">
                Submit Appeal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
