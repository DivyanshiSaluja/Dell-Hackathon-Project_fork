import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LightningBoltIcon, MegaphoneIcon, RocketIcon, 
  ClipboardDocumentCheckIcon, CheckCircleIcon, StarIcon,
  ArrowRightIcon, ShieldAlertIcon, SparklesIcon, FileTextIcon
} from '../components/common/CustomIcons';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 selection:bg-violet-600 selection:text-white">
      
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-45 bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-violet-700 dark:text-violet-400 font-extrabold text-xl">
            <LightningBoltIcon className="w-6 h-6 animate-pulse" />
            <span>HackSphere</span>
          </Link>

          {/* Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-500 dark:text-neutral-450">
            <a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">How It Works</a>
            <a href="#testimonials" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Testimonials</a>
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <Link 
              to="/login" 
              className="px-4 py-2 text-sm font-semibold border border-neutral-700 text-neutral-300 hover:bg-neutral-800 rounded-xl transition-all"
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="px-4 py-2 text-sm font-semibold bg-violet-600 hover:bg-violet-700 text-white rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Pitch */}
          <div className="md:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-950/30 text-violet-300 border border-violet-800 rounded-full text-xs font-semibold">
              <SparklesIcon className="w-3.5 h-3.5" />
              Next-Gen Hackathon Management
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Run Smarter Hackathons, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-emerald-400 to-amber-400">
                Build Better Teams
              </span>
            </h1>

            <p className="text-lg text-neutral-400 leading-relaxed max-w-xl">
              An AI-powered, multi-role SaaS platform for organizing, participating, and evaluating hackathons — from registration matching to duplicate detection and fair rubrics.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                to="/signup" 
                className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
              >
                Start for Free
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <a 
                href="#how-it-works"
                className="px-6 py-3 border border-neutral-200 hover:border-neutral-300 dark:border-neutral-700 dark:hover:border-neutral-600 rounded-xl font-bold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Right Hero Graphic */}
          <div className="md:col-span-5 relative flex justify-center items-center">
            
            {/* Visual Background blobs */}
            <div className="absolute w-72 h-72 bg-violet-900/20 rounded-full blur-3xl -z-10 -top-6 -right-6 animate-pulse"></div>
            <div className="absolute w-72 h-72 bg-emerald-900/20 rounded-full blur-3xl -z-10 -bottom-6 -left-6 animate-pulse" style={{ animationDelay: '1s' }}></div>

            {/* Simulated floating isometric dashboard stack */}
            <div className="space-y-4 w-full max-w-md transform hover:-rotate-1 hover:scale-[1.02] transition-all duration-300">
              
              {/* Card 1: Organizer */}
              <div className="p-4 bg-neutral-800/90 border border-violet-800 rounded-2xl shadow-lg flex items-center gap-4 relative left-[-20px]">
                <div className="p-3 bg-violet-900/30 rounded-xl text-violet-400">
                  <MegaphoneIcon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-violet-400">Organizer Portal</span>
                  <h4 className="font-bold text-sm text-white">Global AI Summit 2026</h4>
                  <p className="text-xs text-neutral-400">Active • 120 Registrations</p>
                </div>
                <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-950/30 text-emerald-400">
                  ✓ Active
                </span>
              </div>

              {/* Card 2: Participant */}
              <div className="p-4 bg-neutral-800/90 border border-emerald-800 rounded-2xl shadow-lg flex items-center gap-4 relative left-[10px]">
                <div className="p-3 bg-emerald-900/30 rounded-xl text-emerald-400">
                  <RocketIcon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">Participant Workspace</span>
                  <h4 className="font-bold text-sm text-white">Neural Knights Team</h4>
                  <p className="text-xs text-neutral-400">AI Screen Reader • 3 Members</p>
                </div>
                <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full bg-violet-950/30 text-violet-400">
                  ✦ 92% Match
                </span>
              </div>

              {/* Card 3: Reviewer */}
              <div className="p-4 bg-neutral-800/90 border border-amber-800 rounded-2xl shadow-lg flex items-center gap-4 relative left-[-10px]">
                <div className="p-3 bg-amber-900/30 rounded-xl text-amber-400">
                  <ClipboardDocumentCheckIcon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400">Evaluation Matrix</span>
                  <h4 className="font-bold text-sm text-white">Rubric Scoring System</h4>
                  <p className="text-xs text-neutral-400">Assigned: 5 Teams</p>
                </div>
                <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-950/30 text-amber-400">
                  Pending: 2
                </span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-neutral-800 py-10 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-extrabold text-violet-400">1,200+</p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mt-1">Hackathons Hosted</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-emerald-400">48,000+</p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mt-1">Active Coders</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-amber-400">3,200+</p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mt-1">Expert Judges</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-emerald-400">97%</p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mt-1">User Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Role Cards */}
      <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-extrabold text-white">One Platform, Three Roles</h2>
          <p className="text-neutral-400 max-w-lg mx-auto">
            Everything connects seamlessly. Teams form, submissions post, and reviewers score on a single ledger.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Card 1: Organizer */}
          <div className="p-8 bg-neutral-800 border border-neutral-700 rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-violet-900/30 text-violet-400 flex items-center justify-center mb-6">
              <MegaphoneIcon className="w-6 h-6" />
            </div>
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-violet-950/30 text-violet-400 rounded-full mb-3">
              Organizers
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Configure & Manage</h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-6">
              Launch hackathons, set custom timeline dates, author problem tracks, map evaluation criteria weights, and run advanced registration statistics.
            </p>
            <Link to="/signup" className="text-xs font-bold text-violet-400 group-hover:underline flex items-center gap-1">
              Create an Organizer Space
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2: Participant */}
          <div className="p-8 bg-neutral-800 border border-neutral-700 rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-900/30 text-emerald-400 flex items-center justify-center mb-6">
              <RocketIcon className="w-6 h-6" />
            </div>
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-emerald-950/30 text-emerald-400 rounded-full mb-3">
              Participants
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Build & Collaborate</h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-6">
              Register securely with WebRTC face verification, find perfect teammates using AI skill recommendations, lock problem streams, and submit live demo files.
            </p>
            <Link to="/signup" className="text-xs font-bold text-emerald-400 group-hover:underline flex items-center gap-1">
              Find Your Hackathon Team
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Reviewer */}
          <div className="p-8 bg-neutral-800 border border-neutral-700 rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-900/30 text-amber-400 flex items-center justify-center mb-6">
              <ClipboardDocumentCheckIcon className="w-6 h-6" />
            </div>
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-amber-950/30 text-amber-400 rounded-full mb-3">
              Reviewers
            </span>
            <h3 className="text-xl font-bold text-white mb-2">Evaluate & Score</h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-6">
              Complete reviewer profiles via AI resume parsers, view assigned teams, rate submissions with sliding rubric inputs, and compile structured feedback logs.
            </p>
            <Link to="/signup" className="text-xs font-bold text-amber-400 group-hover:underline flex items-center gap-1">
              Apply to Be a Reviewer
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* Feature Highlights (Alternating) */}
      <section id="features" className="py-24 bg-neutral-800/50">
        <div className="max-w-7xl mx-auto px-6 space-y-32">
          
          {/* Feature 1: AI Team Matching */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="p-6 bg-neutral-800 border border-neutral-700 rounded-3xl shadow-md space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-neutral-700">
                  <h4 className="font-bold text-white">AI Recommendations</h4>
                  <span className="px-2 py-0.5 rounded bg-violet-950/30 text-violet-400 text-[10px] font-bold uppercase tracking-wide">Suggested</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'Diana Prince', skills: ['React', 'TypeScript'], match: 96 },
                    { name: 'Bruce Wayne', skills: ['Python', 'C++'], match: 89 }
                  ].map((s, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3.5 bg-neutral-50 dark:bg-neutral-900/30 rounded-2xl border border-neutral-250/20">
                      <div>
                        <p className="text-xs font-bold text-neutral-800 dark:text-white">{s.name}</p>
                        <p className="text-[10px] text-neutral-400">{s.skills.join(', ')}</p>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950/20 dark:text-violet-400">
                        ✦ {s.match}% match
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 space-y-4 text-left">
              <div className="p-2 w-fit rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400">
                <SparklesIcon className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">AI Team Matching</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Stuck without a crew? Our machine learning matcher analyzes your skills profile and connects you with forming squads that require your exact expertise.
              </p>
              <ul className="space-y-2">
                {['Skill discrepancy analyzer', 'Intelligent recruiter triggers', 'One-click email invites'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-400">
                    <CheckCircleIcon className="w-4 h-4 text-violet-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature 2: Duplicate Detection */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-4 text-left">
              <div className="p-2 w-fit rounded-lg bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-450">
                <ShieldAlertIcon className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">Duplicate Detection</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Keep submissions fair. Our serverless triggers audit registration pools dynamically to identify duplicate github usernames, phone records, or identities.
              </p>
              <ul className="space-y-2">
                {['Multi-vector registry check', 'Interactive duplicate detail logs', 'Admin flags system'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-400">
                    <CheckCircleIcon className="w-4 h-4 text-rose-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-md space-y-4">
                <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-3">
                  <h4 className="font-bold text-neutral-800 dark:text-white">Registrants Pool</h4>
                  <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400 text-[10px] font-bold">Flagged</span>
                </div>
                
                <div className="p-3.5 border border-rose-200 bg-rose-50/50 dark:border-rose-900/50 dark:bg-rose-950/10 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-rose-700 dark:text-rose-400">Peter Parker</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700">⚑ Duplicate</span>
                  </div>
                  <p className="text-[10px] text-neutral-450">Matched fields: GitHub Link (`github.com/spidey-code`)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3: Bias Detection */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-md space-y-4">
                <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-3">
                  <h4 className="font-bold text-neutral-800 dark:text-white">Reviewer Audit Logs</h4>
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 text-[10px] font-bold">Analytics</span>
                </div>
                
                <div className="p-3.5 border border-amber-200 bg-amber-50/50 dark:border-amber-900/50 dark:bg-amber-950/10 rounded-2xl space-y-2 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-400">Jordan Patel</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700">⚠ Cluster Bias</span>
                  </div>
                  <p className="text-[10px] text-neutral-450">Reviewer scores standard deviation is only 0.42 (all scores grouped tightly between 8.5 and 9.0).</p>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-4 text-left">
              <div className="p-2 w-fit rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-450">
                <ClipboardDocumentCheckIcon className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">Bias Audits for Judges</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Ensure impartial scoring. The platform highlights reviewers with tight score variance or skewed score curves, alerting organizers before final awards.
              </p>
              <ul className="space-y-2">
                {['Live score standard deviation calculation', 'Extreme score curve flags', 'Impartial audit console'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-400">
                    <CheckCircleIcon className="w-4 h-4 text-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature 4: Resume Autofill */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-4 text-left">
              <div className="p-2 w-fit rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                <FileTextIcon className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">AI Resume Autofill</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Complete your onboarding in seconds. Drag and drop your resume PDF to automatically extract expert skills, expertise sectors, and social profiles.
              </p>
              <ul className="space-y-2">
                {['Instant JSON payload extractor', 'Autocomplete tags verification', 'Multi-format PDF reader support'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-400">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="p-6 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-md text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <FileTextIcon className="w-6 h-6 animate-bounce" />
                </div>
                <h5 className="text-xs font-bold text-neutral-800 dark:text-white">resume_developer.pdf</h5>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {['React', 'AWS', 'Python', 'Docker'].map((s, idx) => (
                    <span key={idx} className="text-[10px] font-semibold px-2 py-0.5 bg-emerald-100/50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-350 rounded-full border border-emerald-200/50">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="text-[9px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950/15 py-1 px-3.5 rounded-full inline-block">
                  ✓ Parse Complete
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6 text-center">
        <div className="space-y-3 mb-16">
          <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">Loved by Builders</h2>
          <p className="text-neutral-400 max-w-lg mx-auto">
            See what organizers and hackathon participants write about their HackSphere experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Eleanor Vance', role: 'Hackathon Director', quote: 'HackSphere cut our review planning in half. The bias detection highlighted two outlier scorers, which saved our scoring integrity.', rating: 5, avatar: 'EV' },
            { name: 'Marcus Brody', role: 'Full-Stack Coder', quote: 'The AI matching tool recommended three teams. I joined a team looking for an AWS developer and we took third place!', rating: 5, avatar: 'MB' },
            { name: 'Sarah Connor', role: 'ML Researcher & Judge', quote: 'The rubric score slider interface is fluid. Having weighted calculations load in real-time made grading 15 submissions seamless.', rating: 5, avatar: 'SC' }
          ].map((t, idx) => (
            <div key={idx} className="p-6 bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-sm space-y-4 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-950/30 text-violet-750 dark:text-violet-400 font-bold flex items-center justify-center">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-800 dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-neutral-400">{t.role}</p>
                </div>
              </div>
              
              <div className="flex gap-0.5 text-amber-500">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <StarIcon key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>

              <p className="text-xs leading-relaxed text-neutral-450 italic">
                "{t.quote}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-tr from-violet-850 to-violet-700 dark:from-neutral-950 dark:to-neutral-900 text-white text-center transition-colors">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Ready to run your next hackathon?
          </h2>
          <p className="text-violet-100 text-sm max-w-md mx-auto leading-relaxed">
            Get up and running in minutes. Fully support up to 5,000 users per event with custom templates and AI-powered utilities.
          </p>
          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <Link 
              to="/signup" 
              className="px-6 py-3 bg-white text-violet-700 hover:bg-neutral-100 rounded-xl font-bold shadow-md transition-all active:scale-95"
            >
              Create Free Account
            </Link>
            <a 
              href="mailto:sales@hacksphere.dev" 
              className="px-6 py-3 border border-violet-400 hover:border-violet-300 hover:bg-white/10 rounded-xl font-bold transition-all"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-12 transition-colors">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-left text-sm text-neutral-400">
          <div>
            <h5 className="font-bold text-neutral-900 dark:text-white mb-4">Product</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-violet-600">AI Team Finder</a></li>
              <li><a href="#" className="hover:text-violet-600">Bias Verification</a></li>
              <li><a href="#" className="hover:text-violet-600">CSV Datasets</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-neutral-900 dark:text-white mb-4">Company</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-violet-600">About Us</a></li>
              <li><a href="#" className="hover:text-violet-600">Careers</a></li>
              <li><a href="#" className="hover:text-violet-600">Security Policies</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-neutral-900 dark:text-white mb-4">Resources</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-violet-600">Documentation</a></li>
              <li><a href="#" className="hover:text-violet-600">API Credentials</a></li>
              <li><a href="#" className="hover:text-violet-600">FAQ Helpdesk</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-neutral-900 dark:text-white mb-4">Legal</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-violet-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-violet-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-violet-600">Stitch Agreement</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} HackSphere. All rights reserved.</p>
          <p>Made with ❤️ and AI</p>
        </div>
      </footer>

    </div>
  );
};
