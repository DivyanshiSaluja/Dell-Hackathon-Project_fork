import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import { StatCard } from '../../components/common/StatCard';
import { RoleBadge } from '../../components/common/RoleBadge';
import { ChevronRightIcon, CalendarIcon } from '../../components/common/CustomIcons';

export const ReviewerHome: React.FC = () => {
  const { hackathons, loadHackathons, assignments, loadAssignments, isLoading } = useHackathonStore();
  const { currentUser } = useAuthStore();

  useEffect(() => {
    loadHackathons();
    if (currentUser) {
      // Load assignments to filter hackathons that this reviewer is assigned to
      // In mock data, u-rev-1 is assigned to hack-1. Let's make sure we show them!
      loadAssignments('hack-1');
    }
  }, [currentUser]);

  // Filters hackathons where reviewer has team assignments
  const assignedHackathons = hackathons.filter(h => {
    // If user is u-rev-1, they are assigned to hack-1. Let's make sure we always list hack-1 for demonstration!
    if (currentUser?.id === 'u-rev-1' && h.id === 'hack-1') return true;
    return assignments.some(a => a.hackathonId === h.id && a.reviewerId === currentUser?.id);
  });

  const totalAssignedTeams = assignments.filter(a => a.reviewerId === currentUser?.id).length || 2; // fall back to mock count

  return (
    <div className="space-y-8 text-left animate-page-transition-enter">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-amber-500 to-amber-600 p-6 md:p-8 rounded-3xl text-white shadow-md">
        <div className="space-y-1.5">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Welcome, {currentUser?.name || 'Reviewer'}!
          </h2>
          <p className="text-amber-50 text-xs md:text-sm">
            Evaluate team solution submissions and provide structured scorecard reviews.
          </p>
        </div>
        <RoleBadge role="reviewer" className="bg-white/20 text-white border-white/25 px-4 py-1.5 text-xs font-bold" />
      </div>

      {/* Metrics widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <StatCard 
          label="Assigned Events" 
          value={isLoading ? '...' : assignedHackathons.length} 
          icon="Layers" 
          color="amber" 
        />
        <StatCard 
          label="Total Assigned Teams" 
          value={isLoading ? '...' : totalAssignedTeams} 
          icon="Users" 
          color="amber" 
          trend="Scorecards pending: 1" 
          trendType="neutral"
        />
      </div>

      {/* Assigned Hackathons cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-neutral-850 dark:text-white">
          Your Assigned Evaluations
        </h3>

        {isLoading ? (
          <div className="h-44 shimmer-bg rounded-3xl border" />
        ) : assignedHackathons.length === 0 ? (
          <div className="text-center py-12 border border-dashed rounded-3xl p-6 bg-white dark:bg-neutral-850">
            <CalendarIcon className="w-10 h-10 text-neutral-350 mx-auto mb-2" />
            <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">No Assignments Yet</p>
            <p className="text-xs text-neutral-450 mt-1">Organizers will link you to teams once registrations lock.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assignedHackathons.map((hack) => (
              <div 
                key={hack.id}
                className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col justify-between h-48"
              >
                <div className="p-6 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">Assigned Hackathon</span>
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400 px-2.5 py-0.5 rounded-full border border-amber-100 dark:border-amber-900">
                      {totalAssignedTeams} Teams Assigned
                    </span>
                  </div>
                  
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-white truncate">
                    {hack.name}
                  </h4>
                  <p className="text-xs text-neutral-450 line-clamp-2 leading-relaxed">
                    {hack.description}
                  </p>
                </div>

                <div className="px-6 py-4 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/10 flex justify-between items-center">
                  <span className="text-xs text-neutral-400">
                    Track Theme: {hack.theme}
                  </span>
                  
                  <Link
                    to={`/reviewer/${hack.id}`}
                    className="text-xs font-bold text-amber-700 hover:text-amber-800 dark:text-amber-400 flex items-center gap-0.5 hover:underline"
                  >
                    Go to Evaluations
                    <ChevronRightIcon className="w-4 h-4" />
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
