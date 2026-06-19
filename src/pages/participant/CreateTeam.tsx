import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTeamStore } from '../../store/teamStore';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import { SkillTag } from '../../components/common/SkillTag';
import { AIBadge } from '../../components/common/AIBadge';
import { 
  ArrowLeftIcon, MailIcon, RocketIcon
} from '../../components/common/CustomIcons';

export const CreateTeam: React.FC = () => {
  const navigate = useNavigate();
  const { createTeam, inviteUserByEmail, teamInvites, aiSuggestedMembers, loadAISuggestedMembers } = useTeamStore();
  const { activeHackathon } = useHackathonStore();
  const { currentUser } = useAuthStore();

  const [teamName, setTeamName] = useState('');
  const [description, setDescription] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [isTeamCreated, setIsTeamCreated] = useState(false);
  const [createdTeamId, setCreatedTeamId] = useState<string | null>(null);

  useEffect(() => {
    if (isTeamCreated && createdTeamId) {
      loadAISuggestedMembers(createdTeamId);
    }
  }, [isTeamCreated, createdTeamId]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName || !description || !currentUser || !activeHackathon) {
      toast.error("Please fill in team name and description details!");
      return;
    }

    try {
      const team = await createTeam(teamName, description, activeHackathon.id, currentUser);
      toast.success("Team Formed Successfully!");
      setCreatedTeamId(team.id);
      setIsTeamCreated(true);
    } catch (err: any) {
      toast.error(err.message || 'Failed to construct team');
    }
  };

  const handleSendInvite = async () => {
    if (!createdTeamId || !inviteEmail) return;
    try {
      await inviteUserByEmail(createdTeamId, inviteEmail);
      toast.success(`Invitation dispatched to: ${inviteEmail}`);
      setInviteEmail('');
    } catch (err: any) {
      toast.error(err.message || "Failed to invite user");
    }
  };

  // Pre-configured defaults for limits representation
  const maxLimit = activeHackathon?.maxTeamSize || 5;

  return (
    <div className="space-y-8 text-left pb-16 max-w-4xl mx-auto animate-page-transition-enter">
      
      {/* Navigation */}
      <button 
        onClick={() => navigate('/participant')}
        className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:underline"
      >
        <ArrowLeftIcon className="w-3.5 h-3.5" />
        Cancel and Return
      </button>

      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white">
          Create Your Team
        </h2>
        <p className="text-xs text-neutral-450">
          Setup details and invite other competitors to join.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-start">
        
        {/* LEFT PANEL: Form setup */}
        <div className="md:col-span-2 space-y-6">
          
          <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm">
            {!isTeamCreated ? (
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500">Team Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none"
                    placeholder="e.g. Neural Knights"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-500">Team Description</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none resize-none"
                    placeholder="Describe your project concept, tracks focus, and what skills you are looking for..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-all hover:shadow"
                >
                  Create Team
                </button>
              </form>
            ) : (
              <div className="space-y-6 animate-page-transition-enter">
                <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 rounded-2xl text-emerald-800 dark:text-emerald-400">
                  <RocketIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="text-xs font-bold">Team "{teamName}" formed successfully!</p>
                    <p className="text-[10px] text-neutral-450 mt-0.5">Use the panels below to invite competitors.</p>
                  </div>
                </div>

                {/* Email Invites panel */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-neutral-850 dark:text-white text-xs">Invite Teammates by Email</h4>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Send custom invites to competitor mailboxes</p>
                  </div>

                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                        <MailIcon className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        className="w-full pl-9 pr-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-teal-500"
                        placeholder="coder@college.edu"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                      />
                    </div>
                    <button
                      onClick={handleSendInvite}
                      className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-sm hover:shadow"
                    >
                      Send Invite
                    </button>
                  </div>

                  {/* Invites list */}
                  {teamInvites.length > 0 && (
                    <div className="space-y-2 border-t border-neutral-100 dark:border-neutral-800 pt-4">
                      <span className="text-[10px] uppercase font-bold text-neutral-400 block">Pending Invitations</span>
                      {teamInvites.map((inv, idx) => (
                        <div key={idx} className="p-3 border bg-neutral-50/20 dark:bg-neutral-900/5 rounded-xl flex justify-between items-center text-xs">
                          <span className="font-semibold text-neutral-800 dark:text-neutral-300">{inv.email}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                            inv.status === 'invited' ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-emerald-100 text-emerald-700 border-emerald-250'
                          }`}>
                            {inv.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Return workspace button */}
                <button
                  onClick={() => navigate('/participant')}
                  className="w-full py-2 bg-neutral-100 hover:bg-neutral-205 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded-xl text-xs font-bold border"
                >
                  Return to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Team strength & AI Suggestions */}
        <div className="space-y-6">
          {/* Team Strength metric */}
          <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="font-bold text-neutral-850 dark:text-white text-xs">Team Configuration</h4>
            
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center text-neutral-450 font-semibold">
                <span>Total Size Limits</span>
                <span>1 / {maxLimit} devs</span>
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
                <div className="bg-teal-500 h-full rounded-full transition-all" style={{ width: `${(1 / maxLimit) * 100}%` }}></div>
              </div>

              <p className="text-[10px] text-teal-600 font-bold bg-teal-50 dark:bg-teal-950/20 p-2 rounded-lg text-center mt-1">
                Need {maxLimit - 1} more competitor profiles
              </p>
            </div>
          </div>

          {/* AI Recommended lists */}
          {isTeamCreated && (
            <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 animate-page-transition-enter">
              <div>
                <h4 className="font-bold text-neutral-855 dark:text-white text-xs">AI Suggested Candidates</h4>
                <p className="text-[10px] text-neutral-400 mt-0.5">Top matching competitor profiles looking for teams</p>
              </div>

              <div className="space-y-3">
                {aiSuggestedMembers.map((member) => (
                  <div key={member.id} className="p-4 border border-neutral-150 dark:border-neutral-800 rounded-2xl bg-neutral-50/20 space-y-2.5 text-xs text-left">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-neutral-800 dark:text-white">{member.name}</span>
                      <AIBadge score={member.matchScore} className="px-1.5 py-0.5 text-[9px]" />
                    </div>
                    
                    <p className="text-[10px] text-neutral-400 font-medium truncate">{member.college}</p>
                    
                    <div className="flex flex-wrap gap-1">
                      {member.skills.map((s, idx) => (
                        <SkillTag key={idx} label={s} roleColor="teal" className="px-1.5 py-0.5 text-[9px]" />
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        inviteUserByEmail(createdTeamId!, 'coder@college.edu');
                        toast.success(`Dispatched AI matchmaking invitation to ${member.name}`);
                      }}
                      className="w-full py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 dark:bg-teal-950/20 dark:text-teal-400 font-bold rounded-lg text-[10px] text-center"
                    >
                      Send Match Invite
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
