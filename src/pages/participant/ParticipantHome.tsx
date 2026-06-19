import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useHackathonStore } from '../../store/hackathonStore';
import { useTeamStore } from '../../store/teamStore';
import { useAuthStore } from '../../store/authStore';
import { RoleBadge } from '../../components/common/RoleBadge';
import { 
  RocketIcon, UsersIcon, ChevronRightIcon, 
  SparklesIcon, ArrowRightIcon 
} from '../../components/common/CustomIcons';

export const ParticipantHome: React.FC = () => {
  const { hackathons, loadHackathons, registrations, loadRegistrations, isLoading } = useHackathonStore();
  const { myTeam, loadUserTeam } = useTeamStore();
  const { currentUser } = useAuthStore();

  useEffect(() => {
    loadHackathons();
    if (currentUser) {
      loadRegistrations('hack-1');
      loadUserTeam(currentUser.id, 'hack-1');
    }
  }, [currentUser]);

  // Check if current user is registered for the active hackathon (hack-1)
  const isRegisteredForActive = registrations.some(r => r.userId === currentUser?.id);

  return (
    <div className="space-y-8 text-left animate-page-transition-enter">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-teal-500 to-teal-600 p-6 md:p-8 rounded-3xl text-white shadow-md">
        <div className="space-y-1.5">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Welcome, {currentUser?.name || 'Competitor'}!
          </h2>
          <p className="text-teal-50 text-xs md:text-sm">
            Find teams with AI tools, build innovative code tracks, and submit solution demos.
          </p>
        </div>
        <RoleBadge role="participant" className="bg-white/20 text-white border-white/25 px-4 py-1.5 text-xs font-bold" />
      </div>

      {/* Dynamic Team Formation State */}
      {isRegisteredForActive ? (
        myTeam ? (
          /* Case: User has a team -> redirect to workspace */
          <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-teal-300 transition-all">
            <div className="flex items-center gap-4 text-left">
              <div className="p-3 bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 rounded-2xl">
                <RocketIcon className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-teal-500 block">Active Team Joined</span>
                <h4 className="font-extrabold text-sm text-neutral-800 dark:text-white">Team: {myTeam.name}</h4>
                <p className="text-xs text-neutral-450 mt-0.5">Problem Statement: {myTeam.problemStatementId ? 'Locked' : 'Not locked yet'} • {myTeam.members.length} Members</p>
              </div>
            </div>
            
            <Link
              to={`/participant/workspace/${myTeam.id}`}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs flex items-center gap-1 shadow-sm transition-all hover:shadow"
            >
              Go to Workspace
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          /* Case: User registered but NO team -> Show Create vs Join selectors */
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-neutral-850 dark:text-white">
              <SparklesIcon className="w-4 h-4 text-teal-500" />
              <h3 className="text-lg font-bold">Team Formation Hub</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Card 1: Create Team */}
              <div className="p-8 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm space-y-4 hover:border-teal-350 transition-all flex flex-col justify-between h-56 group">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-450 flex items-center justify-center">
                    <RocketIcon className="w-6 h-6 group-hover:animate-bounce" />
                  </div>
                  <h4 className="font-bold text-neutral-850 dark:text-white text-sm">Create Your Own Team</h4>
                  <p className="text-xs text-neutral-450 leading-relaxed">
                    Start a new team, author a project title, invite friends via emails, and select domain tracks.
                  </p>
                </div>
                <Link
                  to="/participant/team/create"
                  className="text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400 group-hover:underline flex items-center gap-1"
                >
                  Create Team →
                </Link>
              </div>

              {/* Card 2: Join Team */}
              <div className="p-8 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm space-y-4 hover:border-violet-350 transition-all flex flex-col justify-between h-56 group">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-violet-50 dark:bg-violet-950/20 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                    <UsersIcon className="w-6 h-6 group-hover:scale-105 transition-transform" />
                  </div>
                  <h4 className="font-bold text-neutral-850 dark:text-white text-sm">Join an Available Team</h4>
                  <p className="text-xs text-neutral-450 leading-relaxed">
                    Let the system scan your resume profile skills and match you with forming teams.
                  </p>
                </div>
                <Link
                  to="/participant/team/join"
                  className="text-xs font-bold text-violet-600 hover:text-violet-750 dark:text-violet-400 group-hover:underline flex items-center gap-1"
                >
                  Find a Team →
                </Link>
              </div>
            </div>
          </div>
        )
      ) : null}

      {/* List of Available Hackathons */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-neutral-850 dark:text-white">
          Active & Upcoming Calendars
        </h3>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-44 shimmer-bg rounded-3xl border" />
            <div className="h-44 shimmer-bg rounded-3xl border" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hackathons.map((hack) => {
              const userReg = registrations.some(r => r.hackathonId === hack.id && r.userId === currentUser?.id);
              
              return (
                <div 
                  key={hack.id}
                  className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden justify-between h-48"
                >
                  <div className="p-6 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                        hack.status === 'Active' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-neutral-100 text-neutral-500 border-neutral-200'
                      }`}>
                        {hack.status}
                      </span>
                      <span className="text-[10px] text-neutral-400 font-semibold">{hack.eventStartDate}</span>
                    </div>

                    <h4 className="font-bold text-sm text-neutral-850 dark:text-white truncate">
                      {hack.name}
                    </h4>
                    <p className="text-xs text-neutral-450 line-clamp-2 leading-relaxed">
                      {hack.description}
                    </p>
                  </div>

                  <div className="px-6 py-4 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/10 flex items-center justify-between">
                    <span className="text-[10px] text-neutral-405 font-bold uppercase tracking-wider">
                      Limits: {hack.minTeamSize}-{hack.maxTeamSize} devs
                    </span>

                    {userReg ? (
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full border border-emerald-100">
                        ✓ Registered
                      </span>
                    ) : (
                      <Link
                        to={`/participant/register/${hack.id}`}
                        className="text-xs font-bold text-teal-600 hover:text-teal-700 dark:text-teal-400 flex items-center gap-0.5 hover:underline"
                      >
                        Register for Hackathon
                        <ChevronRightIcon className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
