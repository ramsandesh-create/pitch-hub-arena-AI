import { useState } from 'react';
import { UserRole } from '../App';
import { mockPitches, mockFeedback } from '../data/mockData';

interface PitchDetailProps {
  pitchId: string;
  role: UserRole;
  currentUser: { id: string; name: string } | null;
  onBack: () => void;
}

export function PitchDetail({ pitchId, role, onBack }: PitchDetailProps) {
  const pitch = mockPitches.find((p) => p.id === pitchId);
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'feedback' | 'team'>('overview');
  const [showInvestDialog, setShowInvestDialog] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState('');

  if (!pitch) {
    return (
      <div className="min-h-screen pt-8 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Pitch not found</h2>
          <button
            onClick={onBack}
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const pitchFeedback = mockFeedback.filter((f) => f.pitchId === pitchId);
  const fundingProgress = (pitch.currentFunding / pitch.fundingGoal) * 100;
  const averageRating = pitchFeedback.length > 0
    ? (pitchFeedback.reduce((sum, f) => sum + f.rating, 0) / pitchFeedback.length).toFixed(1)
    : null;

  const handleInvest = () => {
    // Mock investment
    if (investmentAmount && Number(investmentAmount) > 0) {
      alert(`Investment of $${investmentAmount} recorded successfully!`);
      setShowInvestDialog(false);
      setInvestmentAmount('');
    }
  };

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
        >
          <span>←</span> Back to Pitches
        </button>

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-8 mb-8 backdrop-blur">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{pitch.title}</h1>
              <p className="text-gray-400">{pitch.description}</p>
            </div>
            <span className="px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 font-medium">
              {pitch.status}
            </span>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatItem label="Stage" value={pitch.stage} />
            <StatItem label="Industry" value={pitch.industry} />
            <StatItem label="Team Size" value={`${pitch.teamSize} people`} />
            <StatItem label="Market Size" value={pitch.marketSize} />
          </div>
        </div>

        {/* Founder Info */}
        <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 mb-8 backdrop-blur">
          <h2 className="text-xl font-bold text-white mb-4">About the Founder</h2>
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">{pitch.founderName.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-1">{pitch.founderName}</h3>
              <p className="text-gray-400 mb-3">Founder & CEO</p>
              <p className="text-gray-300">
                Passionate entrepreneur building innovative solutions in {pitch.industry.toLowerCase()}.
              </p>
            </div>
          </div>
        </div>

        {/* Funding Progress */}
        <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 mb-8 backdrop-blur">
          <h2 className="text-xl font-bold text-white mb-4">Funding Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Progress</span>
              <span className="text-2xl font-bold text-purple-400">{Math.round(fundingProgress)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all"
                style={{ width: `${Math.min(fundingProgress, 100)}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-slate-900/50 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Raised</p>
                <p className="text-2xl font-bold text-purple-400">${(pitch.currentFunding / 1000000).toFixed(1)}M</p>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Goal</p>
                <p className="text-2xl font-bold text-white">${(pitch.fundingGoal / 1000000).toFixed(1)}M</p>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Remaining</p>
                <p className="text-2xl font-bold text-white">
                  ${((pitch.fundingGoal - pitch.currentFunding) / 1000000).toFixed(1)}M
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-purple-500/20">
          {(['overview', 'details', 'feedback', 'team'] as const).map((tab) => (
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

        {/* Tab Content */}
        <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur mb-8">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <Section title="Problem" content={pitch.problem} />
              <Section title="Solution" content={pitch.solution} />
              <Section title="Target Market" content={pitch.targetMarket} />
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-6">
              <DetailItem label="Category" value={pitch.category} />
              <DetailItem label="Stage" value={pitch.stage} />
              <DetailItem label="Team Size" value={`${pitch.teamSize} members`} />
              <DetailItem label="Created" value={new Date(pitch.createdAt).toLocaleDateString()} />
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="space-y-4">
              {pitchFeedback.length > 0 ? (
                <>
                  <div className="mb-6 p-4 bg-slate-900/50 rounded-lg">
                    <p className="text-gray-400 text-sm mb-1">Average Rating</p>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-yellow-400">{averageRating}</span>
                      <span className="text-yellow-400">★★★★☆</span>
                    </div>
                  </div>
                  {pitchFeedback.map((feedback) => (
                    <div key={feedback.id} className="p-4 bg-slate-900/50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-white">{feedback.investorName}</h3>
                        <span className="text-yellow-400">{'★'.repeat(feedback.rating)}{'☆'.repeat(5 - feedback.rating)}</span>
                      </div>
                      <p className="text-gray-300 mb-3">{feedback.comment}</p>
                      <div className="grid grid-cols-4 gap-2 text-sm">
                        <div className="p-2 bg-slate-800 rounded">
                          <p className="text-gray-500 text-xs">Team</p>
                          <p className="text-white font-semibold">{feedback.categories.team}/10</p>
                        </div>
                        <div className="p-2 bg-slate-800 rounded">
                          <p className="text-gray-500 text-xs">Market</p>
                          <p className="text-white font-semibold">{feedback.categories.market}/10</p>
                        </div>
                        <div className="p-2 bg-slate-800 rounded">
                          <p className="text-gray-500 text-xs">Product</p>
                          <p className="text-white font-semibold">{feedback.categories.product}/10</p>
                        </div>
                        <div className="p-2 bg-slate-800 rounded">
                          <p className="text-gray-500 text-xs">Traction</p>
                          <p className="text-white font-semibold">{feedback.categories.traction}/10</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <p className="text-gray-400 text-center py-8">No feedback yet</p>
              )}
            </div>
          )}

          {activeTab === 'team' && (
            <div>
              <p className="text-gray-300 mb-4">Team Size: {pitch.teamSize} members</p>
              <p className="text-gray-400">
                Led by <span className="text-white font-semibold">{pitch.founderName}</span>
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {role === 'investor' && (
          <div className="flex gap-4">
            <button
              onClick={() => setShowInvestDialog(true)}
              className="flex-1 py-3 px-6 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              💰 Express Interest
            </button>
            <button className="flex-1 py-3 px-6 rounded-lg border border-purple-500 text-purple-300 font-medium hover:bg-purple-500/10 transition-all">
              💬 Send Message
            </button>
          </div>
        )}

        {role === 'founder' && (
          <div className="p-6 bg-slate-800/50 border border-purple-500/20 rounded-xl backdrop-blur">
            <p className="text-gray-300 mb-4">This is your pitch. You can edit it from your dashboard.</p>
            <button className="py-2 px-6 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors">
              Edit Pitch
            </button>
          </div>
        )}
      </div>

      {/* Investment Dialog */}
      {showInvestDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-8 max-w-md w-full space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Express Investment Interest</h2>
              <p className="text-gray-400">How much would you like to invest?</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Investment Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(e.target.value)}
                    className="w-full px-4 py-2 pl-8 bg-slate-800 border border-purple-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {investmentAmount && (
                <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
                  <p className="text-gray-400 text-sm mb-1">Investment Amount</p>
                  <p className="text-2xl font-bold text-purple-400">${Number(investmentAmount).toLocaleString()}</p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleInvest}
                disabled={!investmentAmount || Number(investmentAmount) <= 0}
                className="flex-1 py-2 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm
              </button>
              <button
                onClick={() => {
                  setShowInvestDialog(false);
                  setInvestmentAmount('');
                }}
                className="flex-1 py-2 px-4 rounded-lg border border-purple-500 text-purple-300 font-medium hover:bg-purple-500/10 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-300">{content}</p>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <p className="text-white font-semibold">{value}</p>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
      <span className="text-gray-400">{label}</span>
      <span className="text-white font-semibold">{value}</span>
    </div>
  );
}
