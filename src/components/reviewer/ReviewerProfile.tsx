import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { reviewerProfileSchema } from '../../lib/validations';
import { useAuthStore } from '../../store/authStore';
import { ResumeUpload } from '../../components/common/ResumeUpload';
import { SkillTag } from '../../components/common/SkillTag';
import { LightningBoltIcon, UserIcon, MailIcon } from '../../components/common/CustomIcons';

type ProfileFormFields = typeof reviewerProfileSchema['_input'];

export const ReviewerProfile: React.FC = () => {
  const { currentUser, updateProfile, isLoading } = useAuthStore();
  const navigate = useNavigate();

  // Local state for tracking skills tags
  const [skills, setSkills] = useState<string[]>(currentUser?.skills || []);
  const [newSkillInput, setNewSkillInput] = useState('');

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<ProfileFormFields>({
    resolver: zodResolver(reviewerProfileSchema),
    defaultValues: {
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      skills: currentUser?.skills || [],
      domainExpertise: currentUser?.domainExpertise || '',
      githubUrl: currentUser?.githubUrl || '',
      linkedInUrl: currentUser?.linkedInUrl || ''
    }
  });

  // Callback when resume parser finishes parsing details
  const handleResumeParsed = (parsedData: {
    skills: string[];
    domainExpertise: string;
    githubUrl: string;
    linkedInUrl: string;
  }) => {
    toast.success("AI parsed details! Autofilling fields...");
    
    // Update local state
    setSkills(parsedData.skills);
    
    // Sync React Hook Form
    setValue('skills', parsedData.skills);
    setValue('domainExpertise', parsedData.domainExpertise);
    setValue('githubUrl', parsedData.githubUrl);
    setValue('linkedInUrl', parsedData.linkedInUrl);
  };

  const handleAddSkill = () => {
    if (!newSkillInput.trim()) return;
    if (skills.includes(newSkillInput.trim())) return;
    
    const updated = [...skills, newSkillInput.trim()];
    setSkills(updated);
    setValue('skills', updated);
    setNewSkillInput('');
  };

  const handleDeleteSkill = (skill: string) => {
    const updated = skills.filter(s => s !== skill);
    setSkills(updated);
    setValue('skills', updated);
  };

  const onSubmit = async (data: ProfileFormFields) => {
    try {
      await updateProfile({
        name: data.name,
        skills: data.skills,
        domainExpertise: data.domainExpertise,
        githubUrl: data.githubUrl,
        linkedInUrl: data.linkedInUrl
      });
      toast.success("Reviewer profile saved successfully!");
      navigate('/reviewer');
    } catch (err: any) {
      toast.error(err.message || 'Failed to complete profile.');
    }
  };

  return (
    <div className="min-h-screen bg-violet-50 dark:bg-neutral-900 flex items-center justify-center p-6 transition-colors duration-200">
      <div className="w-full max-w-2xl bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-lg p-8 space-y-6 text-left">
        
        {/* Header */}
        <div className="space-y-1.5 border-b border-neutral-100 dark:border-neutral-800 pb-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-extrabold text-neutral-900 dark:text-white flex items-center gap-1.5">
              <LightningBoltIcon className="w-5 h-5 text-amber-500" />
              Complete Reviewer Profile
            </h2>
            <p className="text-xs text-neutral-450 mt-0.5">
              Specify your expertise domain and skills to enable team assignment matching.
            </p>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400">
            Reviewer Onboarding
          </span>
        </div>

        {/* AI Resume Upload zone */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">AI Resume Parser</label>
          <ResumeUpload onParsed={handleResumeParsed} roleColor="amber" />
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                  <UserIcon className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl outline-none"
                  {...register('name')}
                />
              </div>
              {errors.name && <p className="text-[10px] text-rose-500 font-medium">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Email (Read Only)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-450">
                  <MailIcon className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  disabled
                  className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 dark:border-neutral-750 dark:bg-neutral-800 dark:text-neutral-500 rounded-xl outline-none cursor-not-allowed bg-neutral-50"
                  {...register('email')}
                />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Domain Expertise</label>
              <select
                className="w-full px-4 py-2 text-sm border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                {...register('domainExpertise')}
              >
                <option value="">Select Domain Sector...</option>
                <option value="AI / Machine Learning">AI / Machine Learning</option>
                <option value="Full-Stack Web Development">Full-Stack Web Development</option>
                <option value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                <option value="Web3 & Smart Contracts">Web3 & Smart Contracts</option>
              </select>
              {errors.domainExpertise && <p className="text-[10px] text-rose-500 font-medium">{errors.domainExpertise.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Skills Tags (Press enter to add)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="flex-1 px-4 py-2 text-sm border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl outline-none"
                  placeholder="e.g. React"
                  value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 border dark:border-neutral-700 text-xs font-bold rounded-xl"
                >
                  Add
                </button>
              </div>
              {errors.skills && <p className="text-[10px] text-rose-500 font-medium">{errors.skills.message}</p>}
            </div>
          </div>

          {/* Render Skills badges list */}
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 p-3.5 bg-neutral-50 dark:bg-neutral-900/10 border dark:border-neutral-800 rounded-2xl">
              {skills.map((skill, index) => (
                <SkillTag 
                  key={index} 
                  label={skill} 
                  roleColor="amber" 
                  onDelete={() => handleDeleteSkill(skill)} 
                />
              ))}
            </div>
          )}

          {/* Social Links */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">LinkedIn URL</label>
              <input
                type="text"
                className="w-full px-4 py-2 text-sm border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl outline-none"
                placeholder="https://linkedin.com/in/username"
                {...register('linkedInUrl')}
              />
              {errors.linkedInUrl && <p className="text-[10px] text-rose-500 font-medium">{errors.linkedInUrl.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">GitHub URL</label>
              <input
                type="text"
                className="w-full px-4 py-2 text-sm border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl outline-none"
                placeholder="https://github.com/username"
                {...register('githubUrl')}
              />
              {errors.githubUrl && <p className="text-[10px] text-rose-500 font-medium">{errors.githubUrl.message}</p>}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white font-bold rounded-xl transition-all hover:shadow-md active:scale-[0.98] mt-4"
          >
            {isLoading ? 'Saving profile...' : 'Complete Profile & Continue'}
          </button>
        </form>

      </div>
    </div>
  );
};
