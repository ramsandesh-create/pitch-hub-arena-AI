import { useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { PitchBrowser } from './pages/PitchBrowser';
import { PitchDetail } from './pages/PitchDetail';
import { ProfilePage } from './pages/ProfilePage';
import { NotificationsPage } from './pages/NotificationsPage';
import { Navigation } from './components/Navigation';

export type UserRole = 'none' | 'founder' | 'investor';
export type Page = 'landing' | 'dashboard' | 'browse-pitches' | 'pitch-detail' | 'profile' | 'notifications';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userRole, setUserRole] = useState<UserRole>('none');
  const [selectedPitchId, setSelectedPitchId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<{
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
  } | null>(null);

  const handleNavigate = (page: Page, pitchId?: string): void => {
    setCurrentPage(page);
    if (pitchId) {
      setSelectedPitchId(pitchId);
    }
  };

  const handleLogin = (role: UserRole, user: typeof currentUser) => {
    setUserRole(role);
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserRole('none');
    setCurrentUser(null);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {userRole !== 'none' && (
        <Navigation 
          currentPage={currentPage}
          onNavigate={handleNavigate}
          userRole={userRole}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )}

      <main className="min-h-screen">
        {currentPage === 'landing' && (
          <LandingPage 
            onLogin={handleLogin}
          />
        )}

        {currentPage === 'dashboard' && userRole !== 'none' && currentUser && (
          <Dashboard 
            role={userRole}
            user={currentUser}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'browse-pitches' && userRole !== 'none' && (
          <PitchBrowser 
            role={userRole}
            onSelectPitch={(pitchId) => handleNavigate('pitch-detail', pitchId)}
          />
        )}

        {currentPage === 'pitch-detail' && selectedPitchId && userRole !== 'none' && (
          <PitchDetail 
            pitchId={selectedPitchId}
            role={userRole}
            currentUser={currentUser}
            onBack={() => handleNavigate('browse-pitches')}
          />
        )}

        {currentPage === 'profile' && currentUser && (
          <ProfilePage 
            user={currentUser}
            role={userRole}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'notifications' && (
          <NotificationsPage 
            onNavigate={handleNavigate}
          />
        )}
      </main>
    </div>
  );
}
