import React, { useState } from 'react';
import { ArrowRightIcon, SparklesIcon } from '../../components/common/CustomIcons';
import { Link } from 'react-router-dom';

interface Hackathon {
  id: string;
  name: string;
  theme: string;
  openSpots: number;
  registrationDeadline: string;
  aiMatch: number;
  description: string;
  startDate: string;
}

export const BrowseHackathons: React.FC = () => {
  const [hackathons] = useState<Hackathon[]>([
    {
      id: '1',
      name: 'Global AI Summit 2026',
      theme: 'AI/ML Innovation',
      openSpots: 45,
      registrationDeadline: 'Jun 25, 2026',
      aiMatch: 94,
      description: 'Build the next generation of AI-powered applications. Collaborate with leading AI researchers.',
      startDate: 'Jun 20, 2026'
    },
    {
      id: '2',
      name: 'Web Dev Championship',
      theme: 'Full Stack Web',
      openSpots: 32,
      registrationDeadline: 'Jul 10, 2026',
      aiMatch: 87,
      description: 'Create stunning web applications with modern frameworks and best practices.',
      startDate: 'Jul 15, 2026'
    },
    {
      id: '3',
      name: 'Mobile App Sprint',
      theme: 'Mobile Development',
      openSpots: 28,
      registrationDeadline: 'Aug 01, 2026',
      aiMatch: 78,
      description: 'Develop high-performance mobile apps for iOS and Android.',
      startDate: 'Aug 10, 2026'
    },
  ]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Browse Hackathons</h1>
        <p className="text-neutral-400 mt-1">Find your perfect hackathon match</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 p-4 bg-neutral-800 border border-neutral-700 rounded-xl">
        <button className="px-4 py-2 bg-violet-600/20 text-violet-400 border border-violet-700 rounded-lg hover:bg-violet-600/30 transition-colors text-sm font-semibold">
          All Events
        </button>
        <button className="px-4 py-2 bg-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-600 transition-colors text-sm font-semibold">
          Upcoming
        </button>
        <button className="px-4 py-2 bg-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-600 transition-colors text-sm font-semibold">
          AI/ML
        </button>
        <button className="px-4 py-2 bg-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-600 transition-colors text-sm font-semibold">
          Web Dev
        </button>
        <button className="px-4 py-2 bg-neutral-700 text-neutral-300 rounded-lg hover:bg-neutral-600 transition-colors text-sm font-semibold">
          Mobile
        </button>
      </div>

      {/* Hackathons Grid */}
      <div className="space-y-4">
        {hackathons.map((hackathon) => (
          <div key={hackathon.id} className="p-6 bg-neutral-800 border border-neutral-700 rounded-2xl hover:border-violet-700 transition-all group">
            <div className="grid md:grid-cols-3 gap-6 items-start">
              {/* Info */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-violet-400 transition-colors">
                    {hackathon.name}
                  </h3>
                  <span className="inline-block mt-2 px-3 py-1 bg-violet-950/30 text-violet-400 rounded-full text-xs font-semibold">
                    {hackathon.theme}
                  </span>
                </div>

                <p className="text-neutral-400 leading-relaxed">
                  {hackathon.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider">Registration Deadline</p>
                    <p className="text-sm font-semibold text-white mt-1">{hackathon.registrationDeadline}</p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider">Event Starts</p>
                    <p className="text-sm font-semibold text-white mt-1">{hackathon.startDate}</p>
                  </div>
                </div>
              </div>

              {/* Right Side */}
              <div className="space-y-4">
                {/* AI Match */}
                <div className="p-4 bg-violet-950/30 border border-violet-800 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <SparklesIcon className="w-4 h-4 text-violet-400" />
                    <p className="text-xs text-violet-400 font-semibold">AI Match Score</p>
                  </div>
                  <p className="text-3xl font-bold text-violet-300">{hackathon.aiMatch}%</p>
                </div>

                {/* Open Spots */}
                <div className="p-4 bg-emerald-950/30 border border-emerald-800 rounded-xl">
                  <p className="text-xs text-emerald-400 font-semibold mb-2">OPEN SPOTS</p>
                  <p className="text-3xl font-bold text-emerald-300">{hackathon.openSpots}</p>
                </div>

                {/* Register Button */}
                <Link
                  to={`/participant/register/${hackathon.id}`}
                  className="w-full px-4 py-3 bg-gradient-to-r from-violet-600 to-emerald-600 hover:from-violet-700 hover:to-emerald-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group"
                >
                  Register Now
                  <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
