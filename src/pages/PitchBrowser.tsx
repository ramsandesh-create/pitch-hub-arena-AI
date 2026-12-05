import { useState, useMemo } from 'react';
import { UserRole } from '../App';
import { mockPitches, Pitch } from '../data/mockData';

interface PitchBrowserProps {
  role: UserRole;
  onSelectPitch: (pitchId: string) => void;
}

export function PitchBrowser({ role, onSelectPitch }: PitchBrowserProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'trending' | 'funded'>('newest');

  const categories = Array.from(new Set(mockPitches.map((p) => p.category)));
  const stages = Array.from(new Set(mockPitches.map((p) => p.stage)));

  const filteredPitches = useMemo(() => {
    let results: Pitch[] = [...mockPitches];

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(
        (pitch) =>
          pitch.title.toLowerCase().includes(term) ||
          pitch.description.toLowerCase().includes(term) ||
          pitch.founderName.toLowerCase().includes(term)
      );
    }

    // Filter by category
    if (selectedCategory) {
      results = results.filter((pitch) => pitch.category === selectedCategory);
    }

    // Filter by stage
    if (selectedStage) {
      results = results.filter((pitch) => pitch.stage === selectedStage);
    }

    // Sort
    if (sortBy === 'trending') {
      results.sort((a, b) => b.currentFunding - a.currentFunding);
    } else if (sortBy === 'funded') {
      results.sort((a, b) => {
        const aProgress = a.currentFunding / a.fundingGoal;
        const bProgress = b.currentFunding / b.fundingGoal;
        return bProgress - aProgress;
      });
    } else {
      results.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return results;
  }, [searchTerm, selectedCategory, selectedStage, sortBy]);

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">
            Browse {role === 'founder' ? 'Investors' : 'Pitches'}
          </h1>
          <p className="text-gray-400">
            {role === 'founder'
              ? 'Find the perfect investors for your startup'
              : 'Discover innovative startups seeking funding'}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder={`Search ${role === 'founder' ? 'investors' : 'pitches'}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800 border border-purple-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 pl-12"
            />
            <span className="absolute left-4 top-3.5 text-gray-500">🔍</span>
          </div>

          {/* Filter Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Category</label>
              <select
                value={selectedCategory || ''}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Stage Filter */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Stage</label>
              <select
                value={selectedStage || ''}
                onChange={(e) => setSelectedStage(e.target.value || null)}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="">All Stages</option>
                {stages.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage.charAt(0).toUpperCase() + stage.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'trending' | 'funded')}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="newest">Newest First</option>
                <option value="trending">Most Funded</option>
                <option value="funded">Progress %</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing <span className="text-white font-semibold">{filteredPitches.length}</span> of{' '}
            <span className="text-white font-semibold">{mockPitches.length}</span> pitches
          </p>
        </div>

        {/* Pitches Grid */}
        {filteredPitches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPitches.map((pitch) => (
              <PitchCard
                key={pitch.id}
                pitch={pitch}
                onClick={() => onSelectPitch(pitch.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-white mb-2">No pitches found</h3>
            <p className="text-gray-400">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );
}

function PitchCard({ pitch, onClick }: { pitch: Pitch; onClick: () => void }) {
  const fundingProgress = (pitch.currentFunding / pitch.fundingGoal) * 100;

  return (
    <div
      onClick={onClick}
      className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 backdrop-blur hover:border-purple-500/40 hover:bg-slate-800/70 transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors mb-1">
              {pitch.title}
            </h3>
            <p className="text-sm text-gray-400">{pitch.founderName}</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium whitespace-nowrap">
            {pitch.stage}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm mb-4 line-clamp-2">{pitch.description}</p>

      {/* Category Badges */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <span className="px-2 py-1 rounded-full bg-slate-700/50 text-slate-300 text-xs">
          {pitch.category}
        </span>
        <span className="px-2 py-1 rounded-full bg-slate-700/50 text-slate-300 text-xs">
          {pitch.industry}
        </span>
      </div>

      {/* Funding Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Funding Progress</span>
          <span className="text-sm font-semibold text-purple-400">{Math.round(fundingProgress)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all"
            style={{ width: `${Math.min(fundingProgress, 100)}%` }}
          />
        </div>
      </div>

      {/* Funding Details */}
      <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-slate-900/50 rounded-lg">
        <div>
          <p className="text-xs text-gray-500 mb-1">Goal</p>
          <p className="font-semibold text-white">${(pitch.fundingGoal / 1000).toFixed(0)}K</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Raised</p>
          <p className="font-semibold text-purple-400">${(pitch.currentFunding / 1000).toFixed(0)}K</p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-xs text-gray-400 mb-4 pb-4 border-b border-purple-500/10">
        <span>👥 Team: {pitch.teamSize}</span>
        <span>🎯 {pitch.targetMarket}</span>
      </div>

      {/* CTA Button */}
      <button className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all">
        View Full Pitch
      </button>
    </div>
  );
}
