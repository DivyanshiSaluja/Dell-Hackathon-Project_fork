import React, { useState } from 'react';
import { Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useHackathonStore } from '../../store/hackathonStore';
import { AvatarCircle } from '../common/AvatarCircle';
import { RAGChatbotWidget } from '../common/RAGChatbotWidget';
import { 
  LightningBoltIcon, LogOutIcon, SettingsIcon,
  PlusIcon, GridIcon, TrendUpIcon, UsersIcon, 
  MenuIcon, CloseIcon, ChevronDownIcon, LayersIcon
} from '../common/CustomIcons';

interface SidebarLink {
  label: string;
  path: string;
  icon: React.ComponentType<any>;
}

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, logout, darkMode, toggleDarkMode } = useAuthStore();
  const { activeHackathon } = useHackathonStore();
  
  const navigate = useNavigate();
  const location = useLocation();
  const { hackathonId } = useParams();
  
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  if (!currentUser) return null;

  const role = currentUser.role;

  // Role details configuration
  const roleStyles = {
    organizer: {
      text: 'text-violet-600 dark:text-violet-400',
      bgActive: 'bg-violet-100/50 text-violet-700 dark:bg-violet-950/20 dark:text-violet-300',
      borderActive: 'border-violet-600',
      primaryBtn: 'bg-violet-600 hover:bg-violet-750 text-white',
      accent: 'violet' as const
    },
    participant: {
      text: 'text-emerald-600 dark:text-emerald-400',
      bgActive: 'bg-emerald-100/50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300',
      borderActive: 'border-emerald-600',
      primaryBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      accent: 'emerald' as const
    },
    reviewer: {
      text: 'text-amber-600 dark:text-amber-450',
      bgActive: 'bg-amber-100/50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-300',
      borderActive: 'border-amber-600',
      primaryBtn: 'bg-amber-600 hover:bg-amber-750 text-white',
      accent: 'amber' as const
    }
  };

  const style = roleStyles[role];

  // Base navigation links for each role
  const links: Record<string, SidebarLink[]> = {
    organizer: [
      { label: 'Home Dashboard', path: '/organizer', icon: GridIcon },
      { label: 'Create Hackathon', path: '/organizer/create', icon: PlusIcon },
      { label: 'My Hackathons', path: '/organizer/hackathons', icon: LayersIcon },
      { label: 'Global Analytics', path: '/organizer/analytics', icon: TrendUpIcon }
    ],
    participant: [
      { label: 'Participant Home', path: '/participant', icon: GridIcon },
      { label: 'Create Team', path: '/participant/team/create', icon: PlusIcon },
      { label: 'Find / Join Team', path: '/participant/team/join', icon: UsersIcon }
    ],
    reviewer: [
      { label: 'Reviewer Home', path: '/reviewer', icon: GridIcon },
      { label: 'Profile Setup', path: '/reviewer/profile', icon: SettingsIcon }
    ]
  };

  const baseLinks = links[role] || [];

  // Active Organizer Sub-Navigation for specific hackathon management
  const organizerSubLinks = activeHackathon && hackathonId ? [
    { label: 'Overview', path: `/organizer/hackathons/${hackathonId}` },
    { label: 'Registrations', path: `/organizer/hackathons/${hackathonId}/registrations` },
    { label: 'Teams', path: `/organizer/hackathons/${hackathonId}/teams` },
    { label: 'Submissions', path: `/organizer/hackathons/${hackathonId}/submissions` },
    { label: 'Reviewer Matrix', path: `/organizer/hackathons/${hackathonId}/reviewers` },
    { label: 'Evaluations', path: `/organizer/hackathons/${hackathonId}/evaluations` },
    { label: 'Engagement Charts', path: `/organizer/hackathons/${hackathonId}/engagement` },
  ] : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-violet-50/20 dark:bg-neutral-900 transition-colors duration-250">
      
      {/* 1. DESKTOP LEFT SIDEBAR (Hidden on mobile) */}
      <aside 
        className={`
          hidden md:flex flex-col bg-white dark:bg-neutral-850 border-r border-neutral-200 dark:border-neutral-800 transition-all duration-300 z-40
          ${isSidebarCollapsed ? 'w-20' : 'w-64'}
        `}
      >
        {/* Sidebar Header Logo */}
        <div className="h-16 flex items-center px-6 border-b border-neutral-100 dark:border-neutral-800 justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-violet-700 dark:text-violet-400">
            <LightningBoltIcon className="w-5 h-5 flex-shrink-0" />
            {!isSidebarCollapsed && <span className="text-md">HackSphere</span>}
          </Link>
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 rounded-lg"
          >
            <MenuIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Sidebar Main Links */}
        <div className="flex-1 py-4 overflow-y-auto px-4 space-y-1">
          {baseLinks.map((link) => {
            const LinkIcon = link.icon;
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                  ${isActive ? style.bgActive : 'text-neutral-500 hover:bg-neutral-50 dark:text-neutral-400 dark:hover:bg-neutral-800/50'}
                `}
              >
                <LinkIcon className="w-5 h-5 flex-shrink-0" />
                {!isSidebarCollapsed && <span>{link.label}</span>}
              </Link>
            );
          })}

          {/* Organizer Hackathon-Specific Sub-Navigation (indented stack) */}
          {role === 'organizer' && activeHackathon && hackathonId && !isSidebarCollapsed && (
            <div className="pt-4 border-t border-neutral-100 dark:border-neutral-850 mt-4 space-y-1 text-left">
              <span className="text-[10px] font-bold text-neutral-400 px-3 uppercase tracking-wider block mb-2">
                Manage: {activeHackathon.name.length > 20 ? activeHackathon.name.substring(0, 18) + '..' : activeHackathon.name}
              </span>
              {organizerSubLinks.map((subLink) => {
                const isActive = location.pathname === subLink.path;
                return (
                  <Link
                    key={subLink.path}
                    to={subLink.path}
                    className={`
                      block pl-6 pr-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                      ${isActive 
                        ? `${style.text} bg-violet-50 dark:bg-violet-950/20 font-bold border-l-2 ${style.borderActive}` 
                        : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-450 dark:hover:text-neutral-300'
                      }
                    `}
                  >
                    {subLink.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar Footer User Badge */}
        <div className="p-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-2.5 overflow-hidden text-left">
              <AvatarCircle name={currentUser.name} size="sm" role={currentUser.role} />
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-neutral-800 dark:text-white truncate">{currentUser.name}</p>
                <p className="text-[10px] text-neutral-400 capitalize">{currentUser.role}</p>
              </div>
            </div>
          )}
          
          <button 
            onClick={handleLogout}
            className="p-2 text-neutral-450 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/25 transition-all"
            title="Log Out"
          >
            <LogOutIcon className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* 2. MAIN APP CONTENT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 bg-white dark:bg-neutral-850 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6 z-30 transition-colors">
          
          {/* Mobile hamburger menu (hidden on desktop) */}
          <div className="flex items-center gap-3 md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 rounded-lg"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
            <span className="font-extrabold text-sm text-violet-600">HackSphere</span>
          </div>

          {/* Page context name / hackathon indicator */}
          <div className="hidden md:flex items-center gap-2 text-left">
            <span className="text-sm font-semibold text-neutral-400 capitalize">
              {currentUser.role} Space
            </span>
            {activeHackathon && (
              <>
                <span className="text-neutral-350 dark:text-neutral-700">/</span>
                <span className="text-sm font-bold text-neutral-800 dark:text-white">
                  {activeHackathon.name}
                </span>
              </>
            )}
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-4">
            
            {/* Dark Mode Switch */}
            <button
              onClick={toggleDarkMode}
              className="p-2 border border-neutral-200 dark:border-neutral-700 rounded-xl text-neutral-400 hover:text-neutral-700 dark:hover:text-white transition-all bg-white dark:bg-neutral-800 shadow-sm"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-1.5 focus:outline-none"
              >
                <AvatarCircle name={currentUser.name} size="sm" role={currentUser.role} />
                <ChevronDownIcon className="w-4 h-4 text-neutral-400 hidden sm:block" />
              </button>

              {isUserDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsUserDropdownOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-lg py-1.5 z-45 animate-scaleIn text-left">
                    <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-700">
                      <p className="text-xs font-bold text-neutral-800 dark:text-white truncate">{currentUser.name}</p>
                      <p className="text-[10px] text-neutral-400 truncate">{currentUser.email}</p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 flex items-center gap-2 transition-colors"
                    >
                      <LogOutIcon className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>

          </div>
        </header>

        {/* Dashboard Dynamic Child View Wrapper */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 animate-page-transition-enter">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* 3. MOBILE SLIDE OVER SIDEBAR */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative flex flex-col w-full max-w-xs bg-white dark:bg-neutral-850 border-r border-neutral-200 dark:border-neutral-800 p-6 animate-scaleIn text-left">
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-neutral-400 hover:bg-neutral-100"
            >
              <CloseIcon className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2 text-violet-700 dark:text-violet-400 font-extrabold text-lg mb-8">
              <LightningBoltIcon className="w-5 h-5" />
              <span>HackSphere</span>
            </div>

            <nav className="flex-1 space-y-1">
              {baseLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all
                    ${location.pathname === link.path ? style.bgActive : 'text-neutral-500 dark:text-neutral-400'}
                  `}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {React.createElement(link.icon, { className: "w-5 h-5" })}
                  <span>{link.label}</span>
                </Link>
              ))}

              {role === 'organizer' && activeHackathon && hackathonId && (
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 mt-4 space-y-1">
                  <span className="text-[10px] font-bold text-neutral-400 px-3 uppercase tracking-wider block mb-2">
                    Manage: {activeHackathon.name}
                  </span>
                  {organizerSubLinks.map((subLink) => (
                    <Link
                      key={subLink.path}
                      to={subLink.path}
                      className="block pl-6 pr-3 py-2 rounded-lg text-xs font-semibold text-neutral-500 hover:text-neutral-700 dark:text-neutral-450"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {subLink.label}
                    </Link>
                  ))}
                </div>
              )}
            </nav>

            <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AvatarCircle name={currentUser.name} size="sm" role={currentUser.role} />
                <div>
                  <p className="text-xs font-bold text-neutral-800 dark:text-white truncate">{currentUser.name}</p>
                  <p className="text-[10px] text-neutral-450 truncate">{currentUser.role}</p>
                </div>
              </div>
              
              <button 
                onClick={handleLogout}
                className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-lg hover:bg-neutral-100"
              >
                <LogOutIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. MOBILE BOTTOM TAB NAVIGATION BAR (Hidden on large screens) */}
      <nav className="fixed bottom-0 inset-x-0 bg-white dark:bg-neutral-850 border-t border-neutral-200 dark:border-neutral-800 h-16 flex items-center justify-around md:hidden z-40 px-2 shadow-lg">
        {baseLinks.slice(0, 4).map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`
                flex flex-col items-center justify-center flex-1 h-full text-[10px] font-medium transition-all
                ${isActive ? style.text : 'text-neutral-400'}
              `}
            >
              {React.createElement(link.icon, { className: "w-5 h-5 mb-0.5" })}
              <span className="max-w-[70px] truncate">{link.label.replace(' Dashboard', '').replace(' Home', '')}</span>
            </Link>
          );
        })}
      </nav>

      {/* RAG Chatbot Widget - Only for participants */}
      {currentUser.role === 'participant' && <RAGChatbotWidget />}

    </div>
  );
};
