import React from 'react';
import { 
  Sparkles, 
  LayoutDashboard, 
  PlusCircle, 
  FolderKanban, 
  Flame, 
  Star, 
  Crown, 
  LogOut, 
  User as UserIcon,
  Film,
  Zap,
  Menu,
  X
} from 'lucide-react';
import { UserProfile } from '../types';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  user: UserProfile;
  onOpenAuth: () => void;
  onOpenPro: () => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  user,
  onOpenAuth,
  onOpenPro,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'create', label: 'Create Script', icon: PlusCircle },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'templates', label: 'Templates', icon: Flame },
    { id: 'favorites', label: 'Favorites', icon: Star },
  ];

  const handleNav = (id: string) => {
    onNavigate(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          id="mobile-nav-backdrop"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="app-sidebar"
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-[#050507] border-r border-white/5 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Header & Branding */}
        <div>
          <div className="p-6 mb-2 flex items-center justify-between">
            <button
              id="brand-logo-btn"
              onClick={() => handleNav('landing')}
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-black font-bold shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
                P
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white">
                  Prativa AI <span className="text-amber-500 font-extrabold">Studio</span>
                </span>
              </div>
            </button>

            <button
              id="sidebar-close-mobile-btn"
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="px-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-white/5 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 opacity-70 ${isActive ? 'text-amber-400 opacity-100' : ''}`} />
                  <span>{item.label}</span>
                  {item.id === 'templates' && (
                    <span className="ml-auto text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      12 Presets
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom User & Pro Banner */}
        <div className="p-4 border-t border-white/5 space-y-3">
          {/* Pro Plan Card */}
          <div className="p-4 bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 rounded-xl">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-semibold text-amber-500 uppercase tracking-wider">
                {user.plan === 'pro' ? 'Pro Creator' : 'Pro Plan'}
              </p>
              <span className="text-[10px] font-mono text-slate-400">
                {user.plan === 'pro' ? 'Unlimited' : `${user.scriptsGenerated}/${user.maxFreeLimit}`}
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              {user.plan === 'pro' ? 'All viral studio features unlocked' : '80% of credits remaining'}
            </p>
            <div className="w-full bg-white/10 h-1.5 rounded-full mb-4 overflow-hidden">
              <div
                className="bg-amber-500 h-full rounded-full transition-all"
                style={{
                  width: user.plan === 'pro' ? '100%' : `${Math.min(100, (user.scriptsGenerated / user.maxFreeLimit) * 100)}%`,
                }}
              ></div>
            </div>
            {user.plan !== 'pro' ? (
              <button
                id="upgrade-to-pro-sidebar-btn"
                onClick={onOpenPro}
                className="w-full py-2 bg-amber-500 text-black text-xs font-bold rounded-lg hover:bg-amber-400 transition-colors shadow-sm"
              >
                Upgrade
              </button>
            ) : (
              <button
                id="manage-pro-sidebar-btn"
                onClick={onOpenPro}
                className="w-full py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium rounded-lg transition-colors"
              >
                Plan Active
              </button>
            )}
          </div>

          {/* User Profile Pill */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-[#121216] border border-white/5">
            <button
              id="user-profile-sidebar-btn"
              onClick={onOpenAuth}
              className="flex items-center gap-2.5 text-left truncate flex-1 min-w-0"
            >
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-white/10"
              />
              <div className="truncate">
                <p className="text-xs font-semibold text-slate-200 truncate">{user.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
              </div>
            </button>
            <button
              id="logout-sidebar-btn"
              onClick={onOpenAuth}
              title="Account settings"
              className="p-1.5 text-slate-500 hover:text-white rounded-md hover:bg-white/5 transition-colors"
            >
              <UserIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

interface NavbarProps {
  onToggleSidebar: () => void;
  onNavigate: (view: string) => void;
  user: UserProfile;
  onOpenAuth: () => void;
  onOpenPro: () => void;
  currentView: string;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  onNavigate,
  user,
  onOpenAuth,
  onOpenPro,
  currentView,
  searchQuery = '',
  onSearchChange,
}) => {
  return (
    <header className="sticky top-0 z-30 h-16 bg-[#0a0a0c]/90 backdrop-blur-md border-b border-white/5 px-6 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          id="mobile-sidebar-toggle-btn"
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Projects input */}
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full w-64 sm:w-80 md:w-96">
          <svg className="w-4 h-4 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            id="navbar-search-projects-input"
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="bg-transparent text-sm outline-none w-full text-slate-300 placeholder-slate-500"
          />
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-4">
        <button
          id="navbar-templates-quick-btn"
          onClick={() => onNavigate('templates')}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md hover:bg-white/5 text-slate-400 hover:text-white text-xs font-medium transition-colors"
        >
          <Flame className="w-3.5 h-3.5 text-amber-500" />
          <span>Templates</span>
        </button>

        <button
          id="navbar-pro-badge-btn"
          onClick={onOpenPro}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 text-xs font-semibold transition-all"
        >
          <Crown className="w-3.5 h-3.5 text-amber-500" />
          <span className="hidden xs:inline">Pro Studio</span>
        </button>

        <button
          id="navbar-user-btn"
          onClick={onOpenAuth}
          className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-white/5 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 border border-white/20 overflow-hidden flex items-center justify-center">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-bold text-white">{user.name[0]}</span>
            )}
          </div>
          <span className="text-sm font-medium text-slate-200 hidden md:inline">{user.name}</span>
        </button>
      </div>
    </header>
  );
};
