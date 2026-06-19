import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import { StatCard } from '../../components/common/StatCard';
import { RoleBadge } from '../../components/common/RoleBadge';
import { PlusIcon, ChevronRightIcon } from '../../components/common/CustomIcons';

export const OrganizerHome: React.FC = () => {
  const { hackathons, loadHackathons, isLoading } = useHackathonStore();
  const { currentUser } = useAuthStore();

  useEffect(() => {
    loadHackathons();
  }, []);

  const totalHackathons = hackathons.length;
  const activeHackathons = hackathons.filter(h => h.status === 'Active').length;
  const upcomingHackathons = hackathons.filter(h => h.status === 'Upcoming').length;

  return (
    <div className="space-y-8 text-left">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-violet-600 to-violet-750 p-6 md:p-8 rounded-3xl text-white shadow-md">
        <div className="space-y-1.5">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Welcome, {currentUser?.name || 'Organizer'}!
          </h2>
          <p className="text-violet-100 text-xs md:text-sm">
            Launch registrations, manage team compositions, and run rubric scoring matrix.
          </p>
        </div>
        <RoleBadge role="organizer" className="bg-white/20 text-white border-white/25 px-4 py-1.5 text-xs font-bold" />
      </div>

      {/* Metrics Summary Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard 
          label="Hosted Hackathons" 
          value={isLoading ? '...' : totalHackathons} 
          icon="Layers" 
          color="violet" 
        />
        <StatCard 
          label="Active Running Events" 
          value={isLoading ? '...' : activeHackathons} 
          icon="Zap" 
          color="violet" 
          trend={activeHackathons > 0 ? '✓ Event Active' : 'No running events'}
          trendType={activeHackathons > 0 ? 'up' : 'neutral'}
        />
        <StatCard 
          label="Upcoming Calendars" 
          value={isLoading ? '...' : upcomingHackathons} 
          icon="Calendar" 
          color="violet" 
        />
      </div>

      {/* Hackathons Directory Cards Container */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-neutral-850 dark:text-white">
            Your Hackathons
          </h3>
          <Link 
            to="/organizer/create" 
            className="text-xs font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400 flex items-center gap-0.5"
          >
            Create New Event
            <ChevronRightIcon className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-44 rounded-2xl shimmer-bg border border-neutral-200 dark:border-neutral-800" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* CTA DASHED CREATE CARD */}
            <Link 
              to="/organizer/create"
              className="group border-2 border-dashed border-neutral-300 dark:border-neutral-800 hover:border-violet-500 rounded-3xl p-6 bg-white/50 dark:bg-neutral-850/50 hover:bg-violet-50/10 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-3 h-52 min-h-full"
            >
              <div className="p-3 bg-violet-50 dark:bg-violet-950/20 text-violet-600 dark:text-violet-400 rounded-2xl group-hover:scale-110 transition-transform">
                <PlusIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-sm text-neutral-800 dark:text-white">Create Hackathon</p>
                <p className="text-xs text-neutral-450 mt-1 max-w-[180px] mx-auto leading-relaxed">
                  Start a new event wizard with tracks and custom evaluation rules.
                </p>
              </div>
            </Link>

            {/* HACKATHON CARDS */}
            {hackathons.map((hack) => (
              <div 
                key={hack.id}
                className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden h-52 justify-between"
              >
                <div className="p-5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                      hack.status === 'Active' 
                        ? 'bg-emerald-100 text-emerald-700 border-emerald-200' 
                        : 'bg-neutral-100 text-neutral-500 border-neutral-200'
                    }`}>
                      {hack.status}
                    </span>
                    <span className="text-[10px] font-bold text-neutral-400">{hack.eventStartDate}</span>
                  </div>
                  <h4 className="font-bold text-sm text-neutral-850 dark:text-white truncate">
                    {hack.name}
                  </h4>
                  <p className="text-xs text-neutral-450 line-clamp-2 leading-relaxed">
                    {hack.description}
                  </p>
                </div>

                <div className="px-5 py-3.5 border-t border-neutral-100 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-900/10 flex items-center justify-between">
                  <span className="text-[10px] text-neutral-400 font-medium">
                    {hack.problemStatements.length} Tracks • {hack.evaluationRubrics.length} Rubrics
                  </span>
                  
                  <Link
                    to={`/organizer/hackathons/${hack.id}`}
                    className="text-xs font-bold text-violet-600 dark:text-violet-400 flex items-center gap-0.5 hover:underline"
                  >
                    Manage Console
                    <ChevronRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};
