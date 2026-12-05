import { useState } from 'react';
import { Page, UserRole } from '../App';
import { mockPitches, mockInvestors, mockNotifications } from '../data/mockData';

interface DashboardProps {
  role: UserRole;
  user: { id: string; name: string; email: string };
  onNavigate: (page: Page, pitchId?: string) => void;
}

export function Dashboard({ role, user, onNavigate }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'matches'>('overview');

  const founderRecentPitches = mockPitches.slice(0, 3);
  const recentNotifications = mockNotifications.slice(0, 3);
  const suggestedInvestors = mockInvestors;

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{user.name}</span>!
          </h1>
          <p className="text-gray-400">Here's what's happening with your {role === 'founder' ? 'pitches' : 'investments'} today</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-purple-500/20">
          {(['overview', 'activity', 'matches'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === tab
                  ? 'text-purple-400 border-purple-400'
                  : 'text-gray-400 border-transparent hover:text-purple-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {role === 'founder' ? (
                <>
                  <StatCard
                    label="Active Pitches"
                    value="3"
                    icon="📊"
                    change="+1 this month"
                  />
                  <StatCard
                    label="Total Views"
                    value="1,250"
                    icon="👁️"
                    change="+320 this week"
                  />
                  <StatCard
                    label="Interest Matches"
                    value="8"
                    icon="🤝"
                    change="5 new this week"
                  />
                  <StatCard
                    label="Total Raised"
                    value="$320K"
                    icon="💰"
                    change="64% of goal"
                  />
                </>
              ) : (
                <>
                  <StatCard
                    label="Portfolio Companies"
                    value="12"
                    icon="🏢"
                    change="+2 this quarter"
                  />
                  <StatCard
                    label="Total Invested"
                    value="$25M"
                    icon="💵"
                    change="Average ROI: 2.5x"
                  />
                  <StatCard
                    label="Active Investments"
                    value="8"
                    icon="📈"
                    change="5 profitable"
                  />
                  <StatCard
                    label="Opportunities"
                    value="47"
                    icon="🎯"
                    change="10 trending"
                  />
                </>
              )}
            </div>

            {/* Recent Activity */}
            <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
              <h2 className="text-xl font-bold text-white mb-4">Recent Notifications</h2>
              <div className="space-y-3">
                {recentNotifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm">
                        {notif.type === 'match' && '🤝'}
                        {notif.type === 'feedback' && '💬'}
                        {notif.type === 'nda' && '📋'}
                        {notif.type === 'message' && '💌'}
                        {notif.type === 'investment' && '💰'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium">{notif.title}</h3>
                      <p className="text-gray-400 text-sm">{notif.description}</p>
                      <p className="text-gray-500 text-xs mt-1">
                        {new Date(notif.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {!notif.read && (
                      <div className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0 mt-1" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
            <h2 className="text-xl font-bold text-white mb-4">
              {role === 'founder' ? 'Your Pitches' : 'Pitches You Are Evaluating'}
            </h2>
            <div className="space-y-3">
              {founderRecentPitches.map((pitch) => (
                <div
                  key={pitch.id}
                  onClick={() => onNavigate('pitch-detail', pitch.id)}
                  className="p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer border border-transparent hover:border-purple-500/40"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-white font-semibold">{pitch.title}</h3>
                      <p className="text-gray-400 text-sm">{pitch.description}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium">
                      {pitch.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">Stage:</span>
                      <span className="text-white">{pitch.stage}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">Goal:</span>
                      <span className="text-white">${pitch.fundingGoal.toLocaleString()}</span>
                    </div>
                    <div className="flex-1">
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                          style={{
                            width: `${Math.min((pitch.currentFunding / pitch.fundingGoal) * 100, 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                    <span className="text-purple-400 text-sm">
                      {Math.round((pitch.currentFunding / pitch.fundingGoal) * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Matches Tab */}
        {activeTab === 'matches' && (
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur">
            <h2 className="text-xl font-bold text-white mb-4">
              {role === 'founder' ? 'Investors Interested in You' : 'Startups Matching Your Criteria'}
            </h2>
            {role === 'founder' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {suggestedInvestors.map((investor) => (
                  <div
                    key={investor.id}
                    className="p-4 bg-slate-900/50 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-white font-semibold">{investor.name}</h3>
                        <p className="text-gray-400 text-sm">{investor.email}</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <span className="text-white font-bold text-xs">
                          {investor.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <p className="text-gray-300 text-sm">
                        <span className="text-gray-400">Focus Areas:</span> {investor.focusAreas.join(', ')}
                      </p>
                      <p className="text-gray-300 text-sm">
                        <span className="text-gray-400">Invested:</span> ${(investor.totalInvested / 1000000).toFixed(1)}M
                      </p>
                    </div>
                    <button className="w-full py-2 px-3 rounded-lg bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 transition-colors">
                      View Profile
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockPitches.slice(0, 6).map((pitch) => (
                  <div
                    key={pitch.id}
                    onClick={() => onNavigate('pitch-detail', pitch.id)}
                    className="p-4 bg-slate-900/50 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer"
                  >
                    <div className="mb-3">
                      <h3 className="text-white font-semibold">{pitch.title}</h3>
                      <p className="text-gray-400 text-sm">{pitch.founderName}</p>
                    </div>
                    <p className="text-gray-300 text-sm mb-4">{pitch.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-400">{pitch.stage}</span>
                      <span className="text-gray-400">${pitch.fundingGoal.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 p-8 bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-500/30 rounded-xl text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Ready to take the next step?</h2>
          <p className="text-gray-300 mb-4">
            {role === 'founder'
              ? 'Browse investors and explore new funding opportunities'
              : 'Discover the latest startup pitches in your focus areas'}
          </p>
          <button
            onClick={() => onNavigate('browse-pitches')}
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Browse {role === 'founder' ? 'Investors' : 'Pitches'}
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  change,
}: {
  label: string;
  value: string;
  icon: string;
  change: string;
}) {
  return (
    <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur hover:border-purple-500/40 transition-all">
      <div className="flex items-start justify-between mb-4">
        <span className="text-3xl">{icon}</span>
      </div>
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold text-white">{value}</span>
      </div>
      <p className="text-purple-400 text-xs mt-2">{change}</p>
    </div>
  );
}
