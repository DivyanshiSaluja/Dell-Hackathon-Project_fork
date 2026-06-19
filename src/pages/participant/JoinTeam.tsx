import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTeamStore } from '../../store/teamStore';
import { useAuthStore } from '../../store/authStore';
import { useHackathonStore } from '../../store/hackathonStore';
import { SkillTag } from '../../components/common/SkillTag';
import { AvatarCircle } from '../../components/common/AvatarCircle';
import { AIBadge } from '../../components/common/AIBadge';
import { 
  ArrowLeftIcon, SparklesIcon, SearchIcon
} from '../../components/common/CustomIcons';

export const JoinTeam: React.FC = () => {
  const navigate = useNavigate();
  
  const { currentUser } = useAuthStore();
  const { activeHackathon } = useHackathonStore();
  const { aiSuggestions, loadAISuggestions } = useTeamStore();

  const [activeSubTab, setActiveSubTab] = useState<'teams' | 'participants'>('teams');
  const [skillFilter, setSkillFilter] = useState('');
  const [requestedTeamId, setRequestedTeamId] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      loadAISuggestions(currentUser.skills || [], 'AI');
    }
  }, [currentUser]);

  // Request join mock click handler
  const handleJoinRequest = (teamId: string, teamName: string) => {
    setRequestedTeamId(teamId);
    toast.success(`Request to join sent to creator of: ${teamName}`);
    setTimeout(() => {
      // simulate auto acceptance for demonstration ease
      toast('Your request was accepted by team creator!', { icon: '🎉' });
      if (currentUser) {
        // reload team details and route
        navigate('/participant');
      }
    }, 1800);
  };

  // Filter available teams by tags
  const filteredSuggestions = useMemo(() => {
    if (!skillFilter.trim()) return aiSuggestions;
    
    return aiSuggestions.filter(item => 
      item.team.name.toLowerCase().includes(skillFilter.toLowerCase()) ||
      item.team.description.toLowerCase().includes(skillFilter.toLowerCase()) ||
      item.matchingSkills.some(s => s.toLowerCase().includes(skillFilter.toLowerCase()))
    );
  }, [aiSuggestions, skillFilter]);

  const openParticipants = [
    { id: 'part-u-3', name: 'Clark Kent', college: 'Metropolis State', skills: ['React Native', 'Firebase', 'Swift'], match: 94 },
    { id: 'part-u-4', name: 'Peter Parker', college: 'Midtown Science College', skills: ['Python', 'OpenCV', 'Computer Vision'], match: 89 }
  ];

  return (
    <div className="space-y-8 text-left pb-16 max-w-5xl mx-auto animate-page-transition-enter">
      
      {/* Navigation */}
      <button 
        onClick={() => navigate('/participant')}
        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline"
      >
        <ArrowLeftIcon className="w-3.5 h-3.5" />
        Return to Dashboard
      </button>

      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white">
          Find Your Team
        </h2>
        <p className="text-xs text-neutral-450">
          Match with active hackathon teams looking for your skills profile.
        </p>
      </div>

      {/* 1. AI PICK PRIORITY MATCH BANNER */}
      {aiSuggestions.length > 0 && (
        <div className="p-6 bg-gradient-to-r from-violet-600 to-violet-750 rounded-3xl text-white space-y-4 shadow-md relative overflow-hidden">
          <div className="absolute w-64 h-64 bg-white/5 rounded-full -top-12 -right-12 blur-2xl"></div>
          
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-violet-300 animate-pulse" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-violet-100">
              AI Priority Matches
            </h3>
          </div>

          <p className="text-xs text-violet-100 max-w-xl leading-relaxed">
            Based on your skills profile (<strong>{currentUser?.skills?.join(', ')}</strong>), the system suggests these top-matching forming teams.
          </p>

          <div className="grid md:grid-cols-3 gap-4 pt-2">
            {aiSuggestions.slice(0, 3).map((item, idx) => (
              <div 
                key={item.team.id}
                className="p-4 bg-white/95 dark:bg-neutral-850/95 border border-violet-300 dark:border-violet-850 rounded-2xl text-neutral-800 dark:text-white space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-neutral-100 dark:border-neutral-850">
                    <span className="font-bold text-xs truncate max-w-[120px]">{item.team.name}</span>
                    <AIBadge score={item.score} className="px-1.5 py-0.5 text-[9px]" />
                  </div>
                  
                  <p className="text-[10px] text-neutral-450 mt-2 line-clamp-2 leading-relaxed">
                    {item.team.description}
                  </p>
                </div>

                <button
                  onClick={() => handleJoinRequest(item.team.id, item.team.name)}
                  disabled={requestedTeamId === item.team.id}
                  className="w-full py-1.5 bg-violet-600 hover:bg-violet-750 text-white font-bold rounded-xl text-[10px] text-center"
                >
                  {requestedTeamId === item.team.id ? 'Requested' : 'Request to Join'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. FILTER CONTROLS & SUB-TABS */}
      <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-6">
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          
          <div className="relative w-full max-w-sm">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-450">
              <SearchIcon className="w-4 h-4" />
            </span>
            <input
              type="text"
              className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-250 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl outline-none"
              placeholder="Search skills, team titles..."
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
            />
          </div>

          {/* Sub-tab selection */}
          <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl border dark:border-neutral-750">
            <button
              onClick={() => setActiveSubTab('teams')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'teams' ? 'bg-white dark:bg-neutral-700 text-neutral-800 dark:text-white shadow-sm' : 'text-neutral-450'}`}
            >
              Available Teams
            </button>
            <button
              onClick={() => setActiveSubTab('participants')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'participants' ? 'bg-white dark:bg-neutral-700 text-neutral-800 dark:text-white shadow-sm' : 'text-neutral-450'}`}
            >
              Open Participants
            </button>
          </div>

        </div>

        {/* Dynamic lists container */}
        {activeSubTab === 'teams' ? (
          /* Sub Tab: Available Teams */
          <div className="grid md:grid-cols-2 gap-6">
            {filteredSuggestions.map((item) => (
              <div 
                key={item.team.id}
                className="p-6 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/15 dark:bg-neutral-900/5 rounded-3xl flex flex-col justify-between h-56 hover:border-emerald-350 transition-colors text-left"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm text-neutral-800 dark:text-white">{item.team.name}</h4>
                      <span className="text-[10px] text-neutral-400 font-semibold">{item.team.members.length} members present</span>
                    </div>
                    <AIBadge score={item.score} />
                  </div>

                  <p className="text-xs text-neutral-450 line-clamp-2 leading-relaxed">
                    {item.team.description}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {item.matchingSkills.slice(0, 3).map((s, i) => (
                      <span key={i} className="text-[10px] font-semibold px-2 py-0.5 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 rounded border">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800/60 mt-3">
                  {/* Current Member Avatars */}
                  <div className="flex -space-x-1.5">
                    {item.team.members.map((m, idx) => (
                      <AvatarCircle key={idx} name={m.name} size="sm" className="border-2 border-white dark:border-neutral-900" />
                    ))}
                  </div>

                  <button
                    onClick={() => handleJoinRequest(item.team.id, item.team.name)}
                    disabled={requestedTeamId === item.team.id}
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-neutral-200 text-white rounded-xl text-xs font-bold shadow-sm"
                  >
                    {requestedTeamId === item.team.id ? 'Request Sent' : 'Request to Join'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Sub Tab: Open Participants */
          <div className="grid md:grid-cols-2 gap-6 animate-page-transition-enter">
            {openParticipants.map((part) => (
              <div 
                key={part.id}
                className="p-6 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/15 dark:bg-neutral-900/5 rounded-3xl flex flex-col justify-between h-48 hover:border-violet-350 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <AvatarCircle name={part.name} size="sm" />
                      <div>
                        <h4 className="font-bold text-sm text-neutral-800 dark:text-white">{part.name}</h4>
                        <p className="text-[10px] text-neutral-400 truncate max-w-[150px]">{part.college}</p>
                      </div>
                    </div>
                    <AIBadge score={part.match} />
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {part.skills.map((s, i) => (
                      <SkillTag key={i} label={s} roleColor="teal" className="px-1.5 py-0.5 text-[9px]" />
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    toast.success(`Connection invite sent to: ${part.name}`);
                  }}
                  className="w-full py-2 border border-teal-200 hover:border-teal-300 text-teal-750 rounded-xl text-xs font-bold hover:bg-teal-50/10 transition-colors mt-4 text-center block"
                >
                  Connect
                </button>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};
