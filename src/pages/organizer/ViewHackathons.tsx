import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ClipboardDocumentCheckIcon, UsersIcon, CheckCircleIcon } from '../../components/common/CustomIcons';

interface Hackathon {
  id: string;
  name: string;
  status: 'upcoming' | 'active' | 'completed';
  registrations: number;
  teams: number;
  submissions: number;
  reviewProgress: number;
  theme: string;
  startDate: string;
}

export const ViewHackathons: React.FC = () => {
  const [hackathons] = useState<Hackathon[]>([
    {
      id: '1',
      name: 'Global AI Summit 2026',
      status: 'active',
      registrations: 120,
      teams: 24,
      submissions: 18,
      reviewProgress: 65,
      theme: 'AI/ML Innovation',
      startDate: 'Jun 20, 2026'
    },
    {
      id: '2',
      name: 'Web Dev Championship',
      status: 'upcoming',
      registrations: 85,
      teams: 15,
      submissions: 0,
      reviewProgress: 0,
      theme: 'Full Stack Web',
      startDate: 'Jul 15, 2026'
    },
    {
      id: '3',
      name: 'Mobile App Sprint',
      status: 'completed',
      registrations: 200,
      teams: 45,
      submissions: 45,
      reviewProgress: 100,
      theme: 'Mobile Development',
      startDate: 'May 01, 2026'
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-950/30 text-emerald-400 border-emerald-800';
      case 'upcoming':
        return 'bg-violet-950/30 text-violet-400 border-violet-800';
      case 'completed':
        return 'bg-neutral-700 text-neutral-300 border-neutral-600';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">My Hackathons</h1>
          <p className="text-neutral-400 mt-1">Manage and view all your hosted hackathons</p>
        </div>
        <Link
          to="/organizer/create"
          className="px-6 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-semibold transition-all"
        >
          Create New
        </Link>
      </div>

      {/* Hackathons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hackathons.map((hackathon) => (
          <Link
            key={hackathon.id}
            to={`/organizer/hackathons/${hackathon.id}`}
            className="group p-6 bg-neutral-800 border border-neutral-700 rounded-2xl hover:border-violet-700 hover:shadow-lg transition-all"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors">
                  {hackathon.name}
                </h3>
                <p className="text-sm text-neutral-400 mt-1">{hackathon.theme}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(hackathon.status)} capitalize`}>
                {hackathon.status}
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4 py-4 border-y border-neutral-700">
              <div>
                <p className="text-2xl font-bold text-violet-400">{hackathon.registrations}</p>
                <p className="text-xs text-neutral-400">Registrations</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-400">{hackathon.teams}</p>
                <p className="text-xs text-neutral-400">Teams</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-400">{hackathon.submissions}</p>
                <p className="text-xs text-neutral-400">Submissions</p>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-neutral-400">Review Progress</span>
                <span className="text-sm font-semibold text-neutral-300">{hackathon.reviewProgress}%</span>
              </div>
              <div className="h-2 bg-neutral-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-emerald-500 transition-all"
                  style={{ width: `${hackathon.reviewProgress}%` }}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-400">Starts {hackathon.startDate}</span>
              <ArrowRightIcon className="w-4 h-4 text-neutral-400 group-hover:text-violet-400 transition-colors" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
