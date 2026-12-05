import { useState } from 'react';
import { Page, UserRole } from '../App';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  userRole: UserRole;
  currentUser: { id: string; name: string; avatar?: string } | null;
  onLogout: () => void;
}

export function Navigation({ currentPage, onNavigate, userRole, currentUser, onLogout }: NavigationProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  const navItems = [
    { label: 'Dashboard', page: 'dashboard' as const, roles: ['founder', 'investor'] as UserRole[] },
    { label: 'Browse Pitches', page: 'browse-pitches' as const, roles: ['investor', 'founder'] as UserRole[] },
    { label: 'Notifications', page: 'notifications' as const, roles: ['founder', 'investor'] as UserRole[] },
    { label: 'Profile', page: 'profile' as const, roles: ['founder', 'investor'] as UserRole[] },
  ];

  const visibleItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('dashboard')}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
              <span className="text-white font-bold text-lg">PH</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">PitchHub</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {visibleItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? 'text-purple-400 border-b-2 border-purple-400 pb-2'
                    : 'text-gray-300 hover:text-purple-300 pb-2'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-800/50 transition-colors group"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                  <span className="text-white text-xs font-bold">
                    {currentUser?.name.charAt(0) || 'U'}
                  </span>
                </div>
                <span className="hidden sm:inline text-sm text-gray-300 max-w-xs truncate">
                  {currentUser?.name}
                </span>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-purple-500/20 rounded-lg shadow-xl">
                  <button
                    onClick={() => {
                      onNavigate('profile');
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-slate-800/50 hover:text-purple-400 transition-colors first:rounded-t-lg"
                  >
                    View Profile
                  </button>
                  <div className="border-t border-purple-500/10" />
                  <button
                    onClick={() => {
                      onLogout();
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-slate-800/50 hover:text-red-400 transition-colors last:rounded-b-lg"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
