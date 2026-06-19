import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { signupStep1Schema } from '../lib/validations';
import { useAuthStore } from '../store/authStore';
import type { UserRole } from '../types';
import { 
  LightningBoltIcon, MegaphoneIcon, RocketIcon, 
  ClipboardDocumentCheckIcon, LockIcon, MailIcon, 
  UserIcon, EyeOpenIcon, EyeClosedIcon, CheckCircleIcon
} from '../components/common/CustomIcons';

type SignupStep1Fields = typeof signupStep1Schema['_input'];

export const Signup: React.FC = () => {
  const { signup, setRole, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SignupStep1Fields>({
    resolver: zodResolver(signupStep1Schema)
  });

  const onStep1Submit = async (data: SignupStep1Fields) => {
    try {
      await signup(data.name, data.email, data.password);
      toast.success("Details saved! Let's choose your role.");
      setStep(2);
    } catch (err: any) {
      toast.error(err.message || 'Registration failed.');
    }
  };

  const onStep2Submit = async () => {
    if (!selectedRole) {
      toast.error("Please select a role to continue!");
      return;
    }

    try {
      await setRole(selectedRole);
      toast.success(`Registered as ${selectedRole}!`);
      
      // Route based on selected role
      if (selectedRole === 'organizer') {
        navigate('/organizer');
      } else if (selectedRole === 'reviewer') {
        navigate('/reviewer/profile'); // complete reviewer profile
      } else {
        navigate('/participant'); // participant landing
      }
    } catch (err: any) {
      toast.error(err.message || 'Unable to update role.');
    }
  };

  return (
    <div className="min-h-screen bg-violet-50 dark:bg-neutral-900 flex items-center justify-center p-6 transition-colors duration-200">
      <div className="w-full max-w-xl bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-lg p-8 space-y-6">
        
        {/* Header Branding */}
        <div className="text-center space-y-1">
          <Link to="/" className="inline-flex items-center gap-1.5 text-violet-700 dark:text-violet-400 font-extrabold text-2xl">
            <LightningBoltIcon className="w-6 h-6" />
            <span>HackSphere</span>
          </Link>
          
          <div className="pt-2 flex justify-center items-center gap-2">
            <span className={`h-1.5 w-8 rounded-full transition-all duration-300 ${step === 1 ? 'bg-violet-600' : 'bg-neutral-200 dark:bg-neutral-700'}`}></span>
            <span className={`h-1.5 w-8 rounded-full transition-all duration-300 ${step === 2 ? 'bg-violet-600' : 'bg-neutral-200 dark:bg-neutral-700'}`}></span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">Step {step} of 2</span>
          </div>
        </div>

        {/* STEP 1: Basic Info Form */}
        {step === 1 && (
          <div className="space-y-4 animate-page-transition-enter">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Create Your Account</h2>
              <p className="text-xs text-neutral-450">Let's start with your baseline profile credentials</p>
            </div>

            <form onSubmit={handleSubmit(onStep1Submit)} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold text-neutral-500">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                    <UserIcon className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    className={`
                      w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-xl bg-white outline-none transition-all
                      dark:bg-neutral-800 dark:border-neutral-700 dark:text-white focus:border-violet-500 focus:ring-violet-500
                      ${errors.name ? 'border-rose-350 focus:border-rose-500' : ''}
                    `}
                    placeholder="John Doe"
                    {...register('name')}
                  />
                </div>
                {errors.name && <p className="text-[10px] text-rose-500 font-medium">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold text-neutral-500">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                    <MailIcon className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    className={`
                      w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-xl bg-white outline-none transition-all
                      dark:bg-neutral-800 dark:border-neutral-700 dark:text-white focus:border-violet-500 focus:ring-violet-500
                      ${errors.email ? 'border-rose-350 focus:border-rose-500' : ''}
                    `}
                    placeholder="you@example.com"
                    {...register('email')}
                  />
                </div>
                {errors.email && <p className="text-[10px] text-rose-500 font-medium">{errors.email.message}</p>}
              </div>

              {/* Password */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-neutral-500">Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                      <LockIcon className="w-4 h-4" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className={`
                        w-full pl-9 pr-10 py-2 text-sm border border-neutral-200 rounded-xl bg-white outline-none transition-all
                        dark:bg-neutral-800 dark:border-neutral-700 dark:text-white focus:border-violet-500 focus:ring-violet-500
                        ${errors.password ? 'border-rose-350 focus:border-rose-500' : ''}
                      `}
                      placeholder="••••••••"
                      {...register('password')}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 hover:text-neutral-600"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeClosedIcon className="w-4 h-4" /> : <EyeOpenIcon className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-[10px] text-rose-500 font-medium">{errors.password.message}</p>}
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-neutral-500">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                      <LockIcon className="w-4 h-4" />
                    </span>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      className={`
                        w-full pl-9 pr-10 py-2 text-sm border border-neutral-200 rounded-xl bg-white outline-none transition-all
                        dark:bg-neutral-800 dark:border-neutral-700 dark:text-white focus:border-violet-500 focus:ring-violet-500
                        ${errors.confirmPassword ? 'border-rose-350 focus:border-rose-500' : ''}
                      `}
                      placeholder="••••••••"
                      {...register('confirmPassword')}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 hover:text-neutral-600"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeClosedIcon className="w-4 h-4" /> : <EyeOpenIcon className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-[10px] text-rose-500 font-medium">{errors.confirmPassword.message}</p>}
                </div>
              </div>

              {/* Submit Step 1 */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold transition-all hover:shadow-md active:scale-[0.98] mt-2 flex items-center justify-center"
              >
                {isLoading ? 'Creating Account...' : 'Continue to Role Selection'}
              </button>
            </form>

            <p className="text-center text-xs text-neutral-450">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400 hover:underline">
                Login
              </Link>
            </p>
          </div>
        )}

        {/* STEP 2: Role Selection Form */}
        {step === 2 && (
          <div className="space-y-6 animate-page-transition-enter">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">How will you use HackSphere?</h2>
              <p className="text-xs text-neutral-455">Select your primary activity profile. You can configure secondary roles in settings.</p>
            </div>

            {/* Three Selectable Role Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              
              {/* Organizer Card */}
              <div
                onClick={() => setSelectedRole('organizer')}
                className={`
                  p-5 border rounded-2xl cursor-pointer text-center space-y-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 select-none
                  ${selectedRole === 'organizer' 
                    ? 'border-violet-500 bg-violet-50/50 dark:bg-violet-950/20 ring-2 ring-violet-200 dark:ring-violet-900/50' 
                    : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-350 bg-white dark:bg-neutral-850'
                  }
                `}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto transition-colors ${selectedRole === 'organizer' ? 'bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-400' : 'bg-neutral-100 text-neutral-450 dark:bg-neutral-800 dark:text-neutral-400'}`}>
                  <MegaphoneIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-805 dark:text-white flex items-center justify-center gap-1">
                    Organizer
                    {selectedRole === 'organizer' && <CheckCircleIcon className="w-4 h-4 text-violet-500" />}
                  </h4>
                  <p className="text-[10px] text-neutral-400 leading-relaxed mt-1">
                    Publish hackathons, coordinate tracks, assign rubrics, and run registrations.
                  </p>
                </div>
              </div>

              {/* Participant Card */}
              <div
                onClick={() => setSelectedRole('participant')}
                className={`
                  p-5 border rounded-2xl cursor-pointer text-center space-y-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 select-none
                  ${selectedRole === 'participant' 
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 ring-2 ring-emerald-200 dark:ring-emerald-900/50' 
                    : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-350 bg-white dark:bg-neutral-850'
                  }
                `}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto transition-colors ${selectedRole === 'participant' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400' : 'bg-neutral-100 text-neutral-450 dark:bg-neutral-800 dark:text-neutral-400'}`}>
                  <RocketIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-805 dark:text-white flex items-center justify-center gap-1">
                    Participant
                    {selectedRole === 'participant' && <CheckCircleIcon className="w-4 h-4 text-emerald-500" />}
                  </h4>
                  <p className="text-[10px] text-neutral-400 leading-relaxed mt-1">
                    Register with face scans, match teammates, select streams, and submit source code.
                  </p>
                </div>
              </div>

              {/* Reviewer Card */}
              <div
                onClick={() => setSelectedRole('reviewer')}
                className={`
                  p-5 border rounded-2xl cursor-pointer text-center space-y-3 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 select-none
                  ${selectedRole === 'reviewer' 
                    ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 ring-2 ring-amber-200 dark:ring-amber-900/50' 
                    : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-350 bg-white dark:bg-neutral-850'
                  }
                `}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto transition-colors ${selectedRole === 'reviewer' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400' : 'bg-neutral-100 text-neutral-450 dark:bg-neutral-800 dark:text-neutral-400'}`}>
                  <ClipboardDocumentCheckIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-805 dark:text-white flex items-center justify-center gap-1">
                    Reviewer
                    {selectedRole === 'reviewer' && <CheckCircleIcon className="w-4 h-4 text-amber-500" />}
                  </h4>
                  <p className="text-[10px] text-neutral-400 leading-relaxed mt-1">
                    Grade team projects using weighted sliding scorecards and give analytical comments.
                  </p>
                </div>
              </div>

            </div>

            {/* Step 2 Actions */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                className="flex-1 py-2.5 border border-neutral-200 dark:border-neutral-850 dark:hover:bg-neutral-800 dark:text-neutral-400 rounded-xl font-bold transition-all"
                onClick={() => setStep(1)}
              >
                Back to credentials
              </button>
              
              <button
                type="button"
                onClick={onStep2Submit}
                disabled={isLoading}
                className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold transition-all hover:shadow-md active:scale-[0.98]"
              >
                {isLoading ? 'Creating Space...' : 'Create Account'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
