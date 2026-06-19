import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { hackathonBasicSchema } from '../../lib/validations';
import { useHackathonStore } from '../../store/hackathonStore';
import { useAuthStore } from '../../store/authStore';
import type { ProblemStatement, EvaluationCriterion } from '../../types';
import { StepWizard } from '../../components/common/StepWizard';
import { 
  ArrowRightIcon, PlusIcon, TrashIcon, CheckCircleIcon, 
  ChevronRightIcon, AlertTriangle, ArrowUp, ArrowDown, EyeIcon 
} from '../../components/common/CustomIcons';

type BasicInfoFields = z.infer<typeof hackathonBasicSchema>;

export const CreateHackathon: React.FC = () => {
  const navigate = useNavigate();
  const { createHackathon } = useHackathonStore();
  const { currentUser } = useAuthStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [basicData, setBasicData] = useState<BasicInfoFields | null>(null);
  
  // Dynamic arrays for steps 2 & 3
  const [problems, setProblems] = useState<ProblemStatement[]>([
    { id: 'prob-new-1', title: 'AI Automation Assistant', domain: 'Artificial Intelligence', context: 'Build a task analyzer that optimizes routing.' }
  ]);
  const [rubrics, setRubrics] = useState<EvaluationCriterion[]>([
    { id: 'rub-new-1', name: 'Technical Execution', weight: 40, description: 'Cleanliness and stack complexity' },
    { id: 'rub-new-2', name: 'Innovation', weight: 30, description: 'Uniqueness of AI solution' },
    { id: 'rub-new-3', name: 'UI / UX Design', weight: 30, description: 'Polishing and micro-animations' }
  ]);

  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  // Step 1 Form Handler
  const { register, handleSubmit, formState: { errors } } = useForm<BasicInfoFields>({
    resolver: zodResolver(hackathonBasicSchema) as any,
    defaultValues: basicData || {
      minTeamSize: 2,
      maxTeamSize: 5
    }
  });

  const steps = [
    { label: 'Basic Info', description: 'Timelines and team size limits' },
    { label: 'Problem Statements', description: 'Define the challenge tracks' },
    { label: 'Evaluation Rubric', description: 'Specify judging parameters' },
    { label: 'Publish', description: 'Review details and launch' }
  ];

  const handleStep1Submit = (data: BasicInfoFields) => {
    setBasicData(data);
    setCurrentStep(2);
  };

  // Step 2: Problem Statements handlers
  const addProblem = () => {
    const newId = `prob-new-${Date.now()}`;
    setProblems([...problems, { id: newId, title: '', domain: '', context: '' }]);
  };

  const updateProblemField = (id: string, field: keyof ProblemStatement, value: string) => {
    setProblems(problems.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const deleteProblem = (id: string) => {
    if (problems.length <= 1) {
      toast.error("At least one problem statement is required!");
      return;
    }
    setProblems(problems.filter(p => p.id !== id));
  };

  const moveProblem = (idx: number, direction: 'up' | 'down') => {
    const nextIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (nextIdx < 0 || nextIdx >= problems.length) return;
    const nextList = [...problems];
    const temp = nextList[idx];
    nextList[idx] = nextList[nextIdx];
    nextList[nextIdx] = temp;
    setProblems(nextList);
  };

  // Step 3: Rubric criteria handlers
  const addRubric = () => {
    const newId = `rub-new-${Date.now()}`;
    setRubrics([...rubrics, { id: newId, name: '', weight: 0, description: '' }]);
  };

  const updateRubricField = (id: string, field: keyof EvaluationCriterion, value: string | number) => {
    setRubrics(rubrics.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const deleteRubric = (id: string) => {
    setRubrics(rubrics.filter(r => r.id !== id));
  };

  const moveRubric = (idx: number, direction: 'up' | 'down') => {
    const nextIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (nextIdx < 0 || nextIdx >= rubrics.length) return;
    const nextList = [...rubrics];
    const temp = nextList[idx];
    nextList[idx] = nextList[nextIdx];
    nextList[nextIdx] = temp;
    setRubrics(nextList);
  };

  const totalRubricWeight = rubrics.reduce((sum, r) => sum + (Number(r.weight) || 0), 0);

  const handleStep3Continue = () => {
    // Validate problem fields are not empty
    const emptyProb = problems.some(p => !p.title || !p.domain);
    if (emptyProb) {
      toast.error("Please fill in all problem titles and domains!");
      return;
    }

    // Validate rubric weights sum === 100%
    if (totalRubricWeight !== 100) {
      toast.error(`Rubric criteria weights must total exactly 100%! Current total: ${totalRubricWeight}%`);
      return;
    }

    const emptyRubric = rubrics.some(r => !r.name || r.weight <= 0);
    if (emptyRubric) {
      toast.error("Please fill in all rubric names and valid weights!");
      return;
    }

    setCurrentStep(4);
  };

  const handlePublish = async () => {
    if (!currentUser || !basicData) return;

    try {
      const hackData = {
        name: basicData.name,
        theme: basicData.theme,
        registrationCloseDate: basicData.registrationCloseDate,
        eventStartDate: basicData.eventStartDate,
        eventEndDate: basicData.eventEndDate,
        minTeamSize: basicData.minTeamSize,
        maxTeamSize: basicData.maxTeamSize,
        description: basicData.description,
        bannerImage: basicData.bannerImage || 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
        problemStatements: problems.map(({ id, ...rest }) => rest as ProblemStatement),
        evaluationRubrics: rubrics.map(({ id, ...rest }) => rest as EvaluationCriterion)
      };

      const published = await createHackathon(hackData, currentUser.id);
      toast.success("Hackathon Published! Launching Event Console...");
      
      // Navigate to overview tab of new hackathon
      navigate(`/organizer/hackathons/${published.id}`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to publish hackathon.');
    }
  };

  return (
    <div className="space-y-8 text-left max-w-4xl mx-auto pb-16">
      
      {/* Page Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white">
          Create New Hackathon
        </h2>
        <p className="text-xs text-neutral-450">
          Complete the four-step setup to launch registrations and define rubrics.
        </p>
      </div>

      {/* Progress Indicators */}
      <div className="bg-white dark:bg-neutral-850 p-6 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm">
        <StepWizard steps={steps} currentStep={currentStep} roleColor="violet" />
      </div>

      {/* STEP 1: Basic Info Form */}
      {currentStep === 1 && (
        <form onSubmit={handleSubmit(handleStep1Submit)} className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm p-8 space-y-6 animate-page-transition-enter">
          <h3 className="text-md font-bold text-neutral-850 dark:text-white pb-3 border-b border-neutral-100 dark:border-neutral-800">
            Step 1: Event Timelines & Boundaries
          </h3>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Hackathon Name</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                placeholder="Global AI Summit 2026"
                {...register('name')}
              />
              {errors.name && <p className="text-[10px] text-rose-500 font-medium">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Theme / Domain Tracks</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                placeholder="Generative AI for Social Good"
                {...register('theme')}
              />
              {errors.theme && <p className="text-[10px] text-rose-500 font-medium">{errors.theme.message}</p>}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Registration Close Date</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                {...register('registrationCloseDate')}
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Event Start Date</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                {...register('eventStartDate')}
              />
              {errors.eventStartDate && <p className="text-[10px] text-rose-500 font-medium">{errors.eventStartDate.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Event End Date</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                {...register('eventEndDate')}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Minimum Team Size</label>
              <input
                type="number"
                min="1"
                max="10"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                {...register('minTeamSize')}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-500">Maximum Team Size</label>
              <input
                type="number"
                min="1"
                max="10"
                className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                {...register('maxTeamSize')}
              />
              {errors.maxTeamSize && <p className="text-[10px] text-rose-500 font-medium">{errors.maxTeamSize.message}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-500">Short Description (Max 250 characters)</label>
            <textarea
              rows={3}
              maxLength={250}
              className="w-full px-4 py-2.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 resize-none"
              placeholder="Provide a brief summary of requirements, prizes, and theme..."
              {...register('description')}
            />
            {errors.description && <p className="text-[10px] text-rose-500 font-medium">{errors.description.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-500">Banner Image URL (Optional)</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-xl text-sm outline-none focus:border-violet-500"
              placeholder="https://images.unsplash.com/..."
              {...register('bannerImage')}
            />
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold flex items-center gap-1.5 transition-all active:scale-[0.98]"
            >
              Continue
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: Problem Statements List */}
      {currentStep === 2 && (
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm p-8 space-y-6 animate-page-transition-enter">
          <div className="flex justify-between items-center pb-3 border-b border-neutral-100 dark:border-neutral-800">
            <h3 className="text-md font-bold text-neutral-850 dark:text-white">
              Step 2: Challenge Tracks & Problems
            </h3>
            <button
              onClick={addProblem}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-violet-50 text-violet-750 dark:bg-violet-950/20 dark:text-violet-400 rounded-xl text-xs font-bold transition-all hover:bg-violet-100/50"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              Add Problem Statement
            </button>
          </div>

          {/* Draggable/Reorder list representation */}
          <div className="space-y-4">
            {problems.map((prob, idx) => (
              <div 
                key={prob.id}
                className="p-5 border border-neutral-200 dark:border-neutral-800 rounded-2xl space-y-4 relative bg-neutral-50/20 dark:bg-neutral-900/5 transition-all"
              >
                {/* Grab handle / Control Toolbar */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                    {/* Reorder Buttons */}
                    <button 
                      onClick={() => moveProblem(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 rounded"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => moveProblem(idx, 'down')}
                      disabled={idx === problems.length - 1}
                      className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 rounded"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold ml-1">Track #{idx + 1}</span>
                  </div>
                  
                  <button
                    onClick={() => deleteProblem(prob.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors"
                    title="Remove Track"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[10px] uppercase font-bold text-neutral-400">Problem Title</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-850 dark:text-white rounded-lg text-xs outline-none"
                      placeholder="e.g. AI-Powered Assistant"
                      value={prob.title}
                      onChange={(e) => updateProblemField(prob.id, 'title', e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-neutral-400">Domain / Domain Track</label>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-850 dark:text-white rounded-lg text-xs outline-none"
                      placeholder="e.g. Education"
                      value={prob.domain}
                      onChange={(e) => updateProblemField(prob.id, 'domain', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-neutral-400">Context / Detailed Specifications (Optional)</label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-850 dark:text-white rounded-lg text-xs outline-none resize-none"
                    placeholder="Write detailed requirements or context parameters..."
                    value={prob.context || ''}
                    onChange={(e) => updateProblemField(prob.id, 'context', e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-5 py-2.5 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold flex items-center gap-1.5 transition-all active:scale-[0.98]"
            >
              Continue
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Evaluation Criteria Weights */}
      {currentStep === 3 && (
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm p-8 space-y-6 animate-page-transition-enter">
          <div className="flex justify-between items-center pb-3 border-b border-neutral-100 dark:border-neutral-800">
            <div className="space-y-0.5">
              <h3 className="text-md font-bold text-neutral-850 dark:text-white">
                Step 3: Evaluation Rubrics
              </h3>
              <p className="text-[11px] text-neutral-400">Define parameters reviewers will use (Total weight must be 100%)</p>
            </div>
            
            <button
              onClick={addRubric}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-violet-50 text-violet-750 dark:bg-violet-950/20 dark:text-violet-400 rounded-xl text-xs font-bold transition-all hover:bg-violet-100/50"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              Add Criterion
            </button>
          </div>

          {/* Dynamic Criteria List */}
          <div className="space-y-3">
            {rubrics.map((rub, idx) => (
              <div 
                key={rub.id} 
                className="flex flex-col sm:flex-row gap-3 items-start sm:items-center p-4 border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-neutral-50/10"
              >
                {/* Reorder actions */}
                <div className="flex sm:flex-col items-center gap-1 text-neutral-400">
                  <button 
                    onClick={() => moveRubric(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-850 disabled:opacity-30 rounded"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={() => moveRubric(idx, 'down')}
                    disabled={idx === rubrics.length - 1}
                    className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-850 disabled:opacity-30 rounded"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex-1 w-full grid sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-lg text-xs outline-none"
                      placeholder="e.g. Technical Execution"
                      value={rub.name}
                      onChange={(e) => updateRubricField(rub.id, 'name', e.target.value)}
                    />
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        type="number"
                        className="w-full pl-3 pr-6 py-1.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-lg text-xs outline-none"
                        placeholder="e.g. 30"
                        min="1"
                        max="100"
                        value={rub.weight || ''}
                        onChange={(e) => updateRubricField(rub.id, 'weight', Number(e.target.value))}
                      />
                      <span className="absolute inset-y-0 right-3 flex items-center text-xs font-bold text-neutral-400">%</span>
                    </div>
                  </div>
                  <div>
                    <input
                      type="text"
                      className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white rounded-lg text-xs outline-none"
                      placeholder="Description details (optional)"
                      value={rub.description || ''}
                      onChange={(e) => updateRubricField(rub.id, 'description', e.target.value)}
                    />
                  </div>
                </div>

                <button
                  onClick={() => deleteRubric(rub.id)}
                  className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg flex-shrink-0 self-center"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Sum weight indicators */}
          <div className="flex justify-between items-center p-4 rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800">
            <span className="text-xs font-bold text-neutral-500">Cumulative Weight Sum</span>
            <div className="flex items-center gap-1.5">
              <span className={`text-lg font-extrabold ${totalRubricWeight === 100 ? 'text-emerald-600' : 'text-rose-500'}`}>
                {totalRubricWeight}%
              </span>
              {totalRubricWeight === 100 ? (
                <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-500 animate-pulse" />
              )}
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-5 py-2.5 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all"
            >
              Back
            </button>
            <button
              onClick={handleStep3Continue}
              className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold flex items-center gap-1.5 transition-all active:scale-[0.98]"
            >
              Continue
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Publish & Confirm */}
      {currentStep === 4 && (
        <div className="space-y-6 animate-page-transition-enter">
          
          {/* Summary Details */}
          <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm p-8 space-y-6">
            <h3 className="text-md font-bold text-neutral-850 dark:text-white pb-3 border-b border-neutral-100 dark:border-neutral-800">
              Step 4: Review Hackathon Specifications
            </h3>

            <div className="grid sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1">
                <span className="text-xs text-neutral-400 block font-semibold">Hackathon Title</span>
                <span className="font-bold text-neutral-800 dark:text-white">{basicData?.name}</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-neutral-400 block font-semibold">Theme</span>
                <span className="font-bold text-neutral-800 dark:text-white">{basicData?.theme}</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-neutral-400 block font-semibold">Event Dates</span>
                <span className="font-bold text-neutral-800 dark:text-white">
                  {basicData?.eventStartDate} to {basicData?.eventEndDate}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-neutral-400 block font-semibold">Team Constraints</span>
                <span className="font-bold text-neutral-800 dark:text-white">
                  {basicData?.minTeamSize} to {basicData?.maxTeamSize} members
                </span>
              </div>
            </div>

            <div className="space-y-1 text-sm">
              <span className="text-xs text-neutral-400 block font-semibold">Track Description</span>
              <p className="text-neutral-500 leading-relaxed bg-neutral-50 dark:bg-neutral-900/50 p-4 rounded-xl">
                {basicData?.description}
              </p>
            </div>

            {/* Tracks */}
            <div className="space-y-2 text-sm text-left">
              <span className="text-xs text-neutral-400 block font-semibold">Challenge Problems ({problems.length})</span>
              <div className="grid gap-3">
                {problems.map((p, i) => (
                  <div key={i} className="p-3.5 border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-850 rounded-xl">
                    <p className="font-bold text-neutral-750 dark:text-white text-xs">{p.title} <span className="text-[10px] text-violet-500 font-bold bg-violet-50 px-2 py-0.5 rounded ml-1">{p.domain}</span></p>
                    {p.context && <p className="text-[11px] text-neutral-400 mt-1">{p.context}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Rubrics */}
            <div className="space-y-2 text-sm text-left">
              <span className="text-xs text-neutral-400 block font-semibold">Criteria Parameters ({rubrics.length})</span>
              <div className="flex flex-wrap gap-2">
                {rubrics.map((r, i) => (
                  <span key={i} className="text-xs font-semibold px-3 py-1 bg-violet-50 text-violet-750 dark:bg-violet-950/20 dark:text-violet-300 rounded-full border border-violet-100">
                    {r.name}: <span className="font-bold">{r.weight}%</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <button
              onClick={() => setCurrentStep(3)}
              className="w-full sm:w-auto px-5 py-2.5 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-850 transition-all text-center"
            >
              Back to Edit Rubric
            </button>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsPreviewModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 border border-violet-200 hover:border-violet-300 dark:border-neutral-750 dark:hover:bg-neutral-800 text-violet-700 dark:text-violet-400 rounded-xl text-sm font-bold bg-white dark:bg-neutral-850 transition-all"
              >
                <EyeIcon className="w-4 h-4" />
                Preview as Participant
              </button>

              <button
                onClick={handlePublish}
                className="w-full sm:w-auto px-8 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all hover:shadow-md active:scale-[0.98]"
              >
                Publish Hackathon
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Participant View Mock Modal */}
      {isPreviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-violet-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-xl overflow-hidden animate-scaleIn">
            
            {/* Header bar */}
            <div className="flex justify-between items-center px-6 py-4 bg-white dark:bg-neutral-850 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Participant View Preview</span>
              <button 
                onClick={() => setIsPreviewModalOpen(false)}
                className="text-xs font-bold px-3 py-1 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100"
              >
                Close Preview
              </button>
            </div>

            {/* Simulated registration workspace screen */}
            <div className="p-8 max-h-[70vh] overflow-y-auto space-y-6 text-left">
              <div className="p-6 bg-white dark:bg-neutral-850 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-4">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full">
                  Upcoming Hackathon
                </span>
                <h2 className="text-xl font-extrabold text-neutral-900 dark:text-white">{basicData?.name || 'Unnamed Event'}</h2>
                <p className="text-xs text-neutral-450 leading-relaxed">{basicData?.description || 'No description provided.'}</p>
                <div className="flex gap-4 text-xs font-semibold text-neutral-400 border-t border-neutral-100 dark:border-neutral-800 pt-3">
                  <span>Start: {basicData?.eventStartDate}</span>
                  <span>End: {basicData?.eventEndDate}</span>
                  <span>Team limits: {basicData?.minTeamSize}-{basicData?.maxTeamSize} members</span>
                </div>
              </div>

              {/* Tracks */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-400">Problem Tracks</h4>
                {problems.map((p, idx) => (
                  <div key={idx} className="p-4 bg-white dark:bg-neutral-850 rounded-xl border border-neutral-150 dark:border-neutral-800">
                    <span className="text-[9px] font-bold uppercase text-teal-600 bg-teal-50 dark:bg-teal-950/20 dark:text-teal-400 px-2 py-0.5 rounded-full">{p.domain}</span>
                    <h5 className="font-bold text-sm text-neutral-850 dark:text-white mt-2">{p.title}</h5>
                    <p className="text-xs text-neutral-450 mt-1 leading-relaxed">{p.context}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
