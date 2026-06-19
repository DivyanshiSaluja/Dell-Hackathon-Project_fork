import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginSchema } from '../lib/validations';
import { useAuthStore } from '../store/authStore';
import { LightningBoltIcon, LockIcon, MailIcon, EyeOpenIcon, EyeClosedIcon } from '../components/common/CustomIcons';

type LoginFormFields = typeof loginSchema['_input'];

export const Login: React.FC = () => {
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormFields>({
    resolver: zodResolver(loginSchema)
  });

  const from = (location.state as any)?.from?.pathname || '';

  const onSubmit = async (data: LoginFormFields) => {
    try {
      const user = await login(data.email, data.password);
      toast.success(`Welcome back, ${user.name}!`);

      // Determine redirection path based on role and complete status
      if (from) {
        navigate(from, { replace: true });
        return;
      }

      if (user.role === 'organizer') {
        navigate('/organizer');
      } else if (user.role === 'reviewer') {
        navigate(user.isProfileComplete ? '/reviewer' : '/reviewer/profile');
      } else {
        navigate('/participant');
      }
    } catch (err: any) {
      toast.error(err.message || 'Login failed.');
    }
  };

  const handleGoogleLogin = async () => {
    toast.loading('Connecting to Google App Services...', { duration: 1000 });
    setTimeout(() => {
      // Mock OAuth login as participant
      login('organizer@hacksphere.dev', 'password')
        .then((user) => {
          toast.success(`Google Auth Success! Signed in as ${user.name}`);
          navigate('/organizer');
        })
        .catch(() => toast.error('OAuth handshake failed.'));
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-violet-50 dark:bg-neutral-900 flex items-center justify-center p-6 transition-colors duration-200">
      <div className="w-full max-w-md bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-lg p-8 space-y-6 animate-page-transition-enter">
        
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-1.5 text-violet-700 dark:text-violet-400 font-extrabold text-2xl">
            <LightningBoltIcon className="w-6 h-6" />
            <span>HackSphere</span>
          </Link>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mt-4">
            Welcome Back
          </h2>
          <p className="text-xs text-neutral-450">
            Access your hackathon console dashboard
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Email input */}
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold text-neutral-500">
              Email Address
            </label>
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
            {errors.email && (
              <p className="text-[10px] text-rose-500 font-medium">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password input */}
          <div className="space-y-1.5 text-left">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-neutral-500">
                Password
              </label>
              <a 
                href="#" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  toast('Password reset links are managed via Google Stitch serverless hooks.', { icon: '🔑' });
                }} 
                className="text-[11px] font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400 hover:underline"
              >
                Forgot Password?
              </a>
            </div>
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
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeClosedIcon className="w-4 h-4" /> : <EyeOpenIcon className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[10px] text-rose-500 font-medium">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400 text-white rounded-xl font-bold transition-all hover:shadow-md active:scale-[0.98] mt-2 flex items-center justify-center gap-2"
          >
            {isLoading ? 'Signing In...' : 'Login'}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-neutral-200 dark:border-neutral-700 w-full"></div>
          <span className="absolute bg-white dark:bg-neutral-850 px-3 text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
            or continue with
          </span>
        </div>

        {/* OAuth Buttons */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full border border-neutral-200 dark:border-neutral-750 dark:hover:bg-neutral-800 dark:text-neutral-300 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-neutral-50 active:scale-[0.98] transition-all"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Google Cloud Service
        </button>

        {/* Footer Link */}
        <p className="text-center text-xs text-neutral-450 pt-2">
          Don't have an account?{' '}
          <Link 
            to="/signup" 
            className="font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400 hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};
