import { useState } from 'react';
import { UserRole } from '../App';

interface LandingPageProps {
  onLogin: (role: UserRole, user: { id: string; name: string; email: string; role: UserRole; avatar?: string }) => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'founder' | 'investor' | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleDemoLogin = (role: 'founder' | 'investor') => {
    const demoData = {
      founder: {
        id: 'founder-demo',
        name: 'Sarah Chen',
        email: 'sarah@ecotrack.com',
        role: 'founder' as UserRole,
      },
      investor: {
        id: 'investor-demo',
        name: 'Victoria Sterling',
        email: 'victoria@sterlingvc.com',
        role: 'investor' as UserRole,
      },
    };
    onLogin(role, demoData[role]);
  };

  const handleLogin = () => {
    if (formData.name && formData.email && selectedRole) {
      onLogin(selectedRole, {
        id: `user-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        role: selectedRole,
      });
      setShowLoginModal(false);
      setFormData({ name: '', email: '' });
      setSelectedRole(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
              <span className="text-white font-bold text-xl">PH</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">PitchHub</span>
          </div>
          <button
            onClick={() => setShowLoginModal(true)}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Sign In
          </button>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Connect <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Startups</span> with <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Investors</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              PitchHub is the ultimate platform for founders to showcase their innovations and for investors to discover the next unicorn. Connect, collaborate, and grow together.
            </p>
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => {
                  setSelectedRole('founder');
                  setShowLoginModal(true);
                }}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                I'm a Founder
              </button>
              <button
                onClick={() => {
                  setSelectedRole('investor');
                  setShowLoginModal(true);
                }}
                className="px-8 py-3 rounded-lg border border-purple-500 text-purple-300 font-medium hover:bg-purple-500/10 transition-all"
              >
                I'm an Investor
              </button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="space-y-4">
            {[
              { icon: '🚀', title: 'Launch Your Dream', desc: 'Showcase your startup to thousands of investors' },
              { icon: '💰', title: 'Secure Funding', desc: 'Get matched with the right investors for your stage' },
              { icon: '🤝', title: 'Build Connections', desc: 'Network with founders and industry leaders' },
              { icon: '📊', title: 'Track Progress', desc: 'Monitor feedback and engagement in real-time' },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-4 hover:bg-slate-800/70 hover:border-purple-500/40 transition-all backdrop-blur"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{feature.icon}</span>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-800/50 border border-purple-500/20 rounded-2xl p-12 backdrop-blur">
          <div className="grid grid-cols-3 gap-8">
            {[
              { value: '1,000+', label: 'Active Startups' },
              { value: '500+', label: 'Active Investors' },
              { value: '$50M+', label: 'Funded on PitchHub' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-8 max-w-md w-full space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">
                {selectedRole ? selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1) : 'Select Your Role'}
              </h2>
              <p className="text-gray-400">Join PitchHub today</p>
            </div>

            {!selectedRole ? (
              <div className="space-y-3">
                <button
                  onClick={() => setSelectedRole('founder')}
                  className="w-full p-4 rounded-lg border border-purple-500/20 hover:bg-purple-500/10 transition-all text-left"
                >
                  <div className="font-semibold text-white">Founder</div>
                  <div className="text-sm text-gray-400">Pitch your startup idea</div>
                </button>
                <button
                  onClick={() => setSelectedRole('investor')}
                  className="w-full p-4 rounded-lg border border-purple-500/20 hover:bg-purple-500/10 transition-all text-left"
                >
                  <div className="font-semibold text-white">Investor</div>
                  <div className="text-sm text-gray-400">Discover and invest in startups</div>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
                <div className="space-y-2 pt-4">
                  <button
                    onClick={handleLogin}
                    disabled={!formData.name || !formData.email}
                    className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleDemoLogin(selectedRole)}
                    className="w-full px-4 py-2 rounded-lg border border-purple-500 text-purple-300 font-medium hover:bg-purple-500/10 transition-all"
                  >
                    Try Demo Account
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={() => {
                setShowLoginModal(false);
                setSelectedRole(null);
                setFormData({ name: '', email: '' });
              }}
              className="w-full text-center text-gray-400 hover:text-gray-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
