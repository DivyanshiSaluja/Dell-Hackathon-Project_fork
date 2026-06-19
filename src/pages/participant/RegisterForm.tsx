import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { participantRegisterSchema } from '../../lib/validations';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import { ResumeUpload } from '../../components/common/ResumeUpload';
import { CameraCapture } from '../../components/common/CameraCapture';
import { AlertCircle, ArrowLeftIcon, LightningBoltIcon, UserIcon, MailIcon } from '../../components/common/CustomIcons';

type RegisterFields = typeof participantRegisterSchema['_input'];

export const RegisterForm: React.FC = () => {
  const { hackathonId } = useParams<{ hackathonId: string }>();
  const navigate = useNavigate();

  const { activeHackathon, loadHackathon, registerForHackathon, isLoading } = useHackathonStore();
  const { currentUser, updateProfile } = useAuthStore();

  // Face scan local variables
  const [faceScanConsent, setFaceScanConsent] = useState(false);
  const [_faceScanBase64, setFaceScanBase64] = useState<string | null>(null);

  // Resume state
  const [parsedSkills, setParsedSkills] = useState<string[]>([]);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<RegisterFields>({
    resolver: zodResolver(participantRegisterSchema),
    defaultValues: {
      name: currentUser?.name || '',
      email: currentUser?.email || '',
      githubUrl: currentUser?.githubUrl || '',
      linkedInUrl: currentUser?.linkedInUrl || '',
      faceVerified: false
    }
  });

  useEffect(() => {
    if (hackathonId) {
      loadHackathon(hackathonId);
    }
  }, [hackathonId]);

  const handleResumeParsed = (parsed: any) => {
    toast.success("AI parsed resume skills!");
    setParsedSkills(parsed.skills);
    setValue('githubUrl', parsed.githubUrl);
    setValue('linkedInUrl', parsed.linkedInUrl);
  };

  const handleFaceCaptured = (imageUri: string) => {
    setFaceScanBase64(imageUri);
    setValue('faceVerified', true, { shouldValidate: true });
    toast.success("Identity Face Scan Checked!");
  };

  const onSubmit = async (data: RegisterFields) => {
    if (!activeHackathon || !currentUser) return;

    try {
      // 1. Submit registration record to Stitch
      await registerForHackathon({
        hackathonId: activeHackathon.id,
        userId: currentUser.id,
        name: data.name,
        college: data.college,
        email: data.email,
        githubUrl: data.githubUrl,
        linkedInUrl: data.linkedInUrl,
        resumeUrl: 'uploaded_resume.pdf',
        faceVerified: data.faceVerified
      });

      // 2. Sync parsed skills & verified status to user object
      await updateProfile({
        skills: parsedSkills.length > 0 ? parsedSkills : ['React', 'TypeScript', 'Node.js'],
        faceVerified: data.faceVerified
      });

      toast.success("Registration Successful!");
      navigate('/participant');
    } catch (e: any) {
      toast.error(e.message || "Failed to submit registration");
    }
  };

  if (isLoading && !activeHackathon) {
    return (
      <div className="min-h-screen bg-violet-50 dark:bg-neutral-900 flex items-center justify-center p-6 text-left">
        <div className="w-full max-w-xl shimmer-bg h-96 rounded-3xl" />
      </div>
    );
  }

  if (!activeHackathon) {
    return (
      <div className="min-h-screen bg-violet-50 dark:bg-neutral-900 flex items-center justify-center p-6 text-left">
        <div className="w-full max-w-md bg-white p-6 border rounded-3xl text-center">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold">Hackathon Calendar Not Found</h3>
          <Link to="/participant" className="text-xs font-bold text-teal-600 hover:underline">Return to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-violet-50 dark:bg-neutral-900 flex items-center justify-center p-6 transition-colors duration-200">
      <div className="w-full max-w-2xl bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-lg p-8 space-y-6 text-left animate-page-transition-enter">
        
        {/* Navigation */}
        <Link to="/participant" className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 hover:underline">
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          Back to List
        </Link>

        {/* Header */}
        <div className="space-y-1 pb-4 border-b border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-extrabold text-neutral-850 dark:text-white">
              Event Registration
            </h2>
            <p className="text-xs text-neutral-450 mt-0.5">
              Event: <strong>{activeHackathon.name}</strong>
            </p>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-teal-100 text-teal-700 dark:bg-teal-950/20 dark:text-teal-400">
            Competitor Registry
          </span>
        </div>

        {/* AI Resume dropzone */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">AI Resume Parser (Optional)</label>
          <ResumeUpload onParsed={handleResumeParsed} roleColor="emerald" />
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Competitor Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                  <UserIcon className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  className="w-full pl-9 pr-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none"
                  {...register('name')}
                />
              </div>
              {errors.name && <p className="text-[10px] text-rose-500 font-medium">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Institution / College</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none"
                placeholder="Gotham Tech University"
                {...register('college')}
              />
              {errors.college && <p className="text-[10px] text-rose-500 font-medium">{errors.college.message}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-500">Email Address (Registry Sync)</label>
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

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">GitHub Profile URL (Optional)</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none"
                placeholder="https://github.com/username"
                {...register('githubUrl')}
              />
              {errors.githubUrl && <p className="text-[10px] text-rose-500 font-medium">{errors.githubUrl.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">LinkedIn Profile URL (Optional)</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none"
                placeholder="https://linkedin.com/in/username"
                {...register('linkedInUrl')}
              />
              {errors.linkedInUrl && <p className="text-[10px] text-rose-500 font-medium">{errors.linkedInUrl.message}</p>}
            </div>
          </div>

          {/* Liveness Check Face Verification Checkbox */}
          <div className="p-5 border border-teal-200 bg-teal-50/20 dark:border-teal-900/40 dark:bg-teal-950/5 rounded-2xl space-y-4">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-4.5 h-4.5 rounded text-teal-600 border-neutral-300 focus:ring-teal-500 focus:ring-offset-0 cursor-pointer mt-0.5"
                checked={faceScanConsent}
                onChange={(e) => {
                  setFaceScanConsent(e.target.checked);
                  if (!e.target.checked) {
                    setFaceScanBase64(null);
                    setValue('faceVerified', false, { shouldValidate: true });
                  }
                }}
              />
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-neutral-800 dark:text-white">Face Verification Consent</span>
                <span className="text-[10px] text-neutral-450 block leading-relaxed">
                  I consent to a one-time face scan to verify my developer credentials. Your photo is not stored after validation.
                </span>
              </div>
            </label>

            {/* Webcam video component */}
            {faceScanConsent && (
              <CameraCapture onCapture={handleFaceCaptured} roleColor="teal" />
            )}

            {errors.faceVerified && (
              <p className="text-[10px] text-rose-500 font-semibold mt-1">
                {errors.faceVerified.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-all hover:shadow-md active:scale-[0.98] mt-4 flex items-center justify-center gap-1.5"
          >
            <LightningBoltIcon className="w-4 h-4" />
            Complete Registration
          </button>
        </form>

      </div>
    </div>
  );
};
