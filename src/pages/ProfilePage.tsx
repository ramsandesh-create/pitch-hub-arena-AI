import { useState } from 'react';
import { Page, UserRole } from '../App';

interface ProfilePageProps {
  user: { id: string; name: string; email: string; role: UserRole };
  role: UserRole;
  onNavigate: (page: Page) => void;
}

export function ProfilePage({ user, role, onNavigate }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    bio: 'Passionate entrepreneur building innovative solutions.',
    company: role === 'founder' ? 'EcoTrack' : 'Sterling VC',
    expertise: role === 'founder' ? ['AI', 'Sustainability', 'IoT'] : ['Climate Tech', 'Healthcare', 'EdTech'],
  });

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={() => onNavigate('dashboard')}
          className="mb-6 flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
        >
          <span>←</span> Back to Dashboard
        </button>

        {/* Profile Header */}
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-8 mb-8 backdrop-blur">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-4xl">{user.name.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
                <p className="text-gray-400 mb-2">{user.email}</p>
                <p className="text-purple-400 font-medium capitalize">{role}</p>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-6 py-2 rounded-lg border border-purple-500 text-purple-300 font-medium hover:bg-purple-500/10 transition-all"
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {/* Profile Content */}
        {isEditing ? (
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8 backdrop-blur space-y-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 bg-slate-900 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                {role === 'founder' ? 'Company' : 'Organization'}
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                {role === 'founder' ? 'Expertise' : 'Focus Areas'}
              </label>
              <input
                type="text"
                value={formData.expertise.join(', ')}
                onChange={(e) =>
                  setFormData({ ...formData, expertise: e.target.value.split(',').map((e) => e.trim()) })
                }
                placeholder="Comma-separated list"
                className="w-full px-4 py-2 bg-slate-900 border border-purple-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSave}
                className="flex-1 py-2 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 py-2 px-4 rounded-lg border border-purple-500 text-purple-300 font-medium hover:bg-purple-500/10 transition-all"
              >
                Discard
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Bio Section */}
            <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
              <h2 className="text-xl font-bold text-white mb-4">About</h2>
              <p className="text-gray-300">{formData.bio}</p>
            </div>

            {/* Company/Organization */}
            <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
              <h2 className="text-xl font-bold text-white mb-4">
                {role === 'founder' ? 'Company Information' : 'Organization'}
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">
                    {role === 'founder' ? 'Company' : 'Organization'}
                  </span>
                  <span className="text-white font-semibold">{formData.company}</span>
                </div>
              </div>
            </div>

            {/* Expertise/Focus Areas */}
            <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
              <h2 className="text-xl font-bold text-white mb-4">
                {role === 'founder' ? 'Expertise' : 'Focus Areas'}
              </h2>
              <div className="flex flex-wrap gap-2">
                {formData.expertise.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats Section */}
            {role === 'founder' ? (
              <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
                <h2 className="text-xl font-bold text-white mb-4">Founder Stats</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <StatItem label="Pitches Created" value="3" />
                  <StatItem label="Total Views" value="1,250" />
                  <StatItem label="Interest Matches" value="8" />
                  <StatItem label="Total Raised" value="$320K" />
                  <StatItem label="Profile Views" value="456" />
                  <StatItem label="Messages" value="12" />
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
                <h2 className="text-xl font-bold text-white mb-4">Investor Stats</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <StatItem label="Portfolio Companies" value="12" />
                  <StatItem label="Total Invested" value="$25M" />
                  <StatItem label="Successful Exits" value="3" />
                  <StatItem label="Active Investments" value="8" />
                  <StatItem label="Pitches Reviewed" value="156" />
                  <StatItem label="Success Rate" value="2.5x ROI" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 bg-slate-900/50 rounded-lg">
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}
