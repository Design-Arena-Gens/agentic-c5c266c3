'use client';

import { useState, useMemo } from 'react';
import { Navigation } from '@/components/Navigation';
import { voices, getUniqueLanguages, getUniqueRegions, Voice } from '@/data/voices';
import { Search, Filter, Play, Heart, Volume2 } from 'lucide-react';

export default function VoicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);

  const languages = useMemo(() => getUniqueLanguages(), []);
  const regions = useMemo(() => getUniqueRegions(), []);

  const filteredVoices = useMemo(() => {
    return voices.filter((voice) => {
      const matchesSearch = 
        voice.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        voice.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
        voice.region.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesLanguage = !selectedLanguage || voice.language === selectedLanguage;
      const matchesRegion = !selectedRegion || voice.region === selectedRegion;
      const matchesGender = !selectedGender || voice.gender === selectedGender;

      return matchesSearch && matchesLanguage && matchesRegion && matchesGender;
    });
  }, [searchQuery, selectedLanguage, selectedRegion, selectedGender]);

  const toggleFavorite = (voiceId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(voiceId)) {
        newFavorites.delete(voiceId);
      } else {
        newFavorites.add(voiceId);
      }
      return newFavorites;
    });
  };

  const handlePlayPreview = (voiceId: string) => {
    setPlayingVoice(voiceId);
    setTimeout(() => setPlayingVoice(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="ml-20 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Voice Library</h1>
            <p className="text-muted">Browse and preview 551 premium neural voices</p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-premium space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              <input
                type="text"
                placeholder="Search voices by name, language, or region..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground placeholder-muted focus:outline-none focus:border-primary transition-short"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
              >
                <option value="">All Languages</option>
                {languages.map((lang) => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>

              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
              >
                <option value="">All Regions</option>
                {regions.map((region) => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>

              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
              >
                <option value="">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>

              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLanguage('');
                  setSelectedRegion('');
                  setSelectedGender('');
                }}
                className="px-4 py-3 bg-slate-700 text-foreground rounded-xl hover:bg-slate-600 transition-short flex items-center justify-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Clear Filters
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">
                Showing {filteredVoices.length} of {voices.length} voices
              </span>
              <span className="text-muted">
                {favorites.size} favorites
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVoices.map((voice) => (
              <div
                key={voice.id}
                className="bg-card rounded-2xl p-6 shadow-premium hover:shadow-premium-lg transition-medium border-2 border-transparent hover:border-primary/50 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Volume2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{voice.name}</h3>
                      <p className="text-sm text-muted">{voice.gender}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFavorite(voice.id)}
                    className="transition-short"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.has(voice.id)
                          ? 'fill-error text-error'
                          : 'text-muted hover:text-error'
                      }`}
                    />
                  </button>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Language</span>
                    <span className="text-foreground">{voice.language}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Region</span>
                    <span className="text-foreground">{voice.region}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Locale</span>
                    <span className="text-foreground font-mono text-xs">{voice.locale}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {voice.personality.map((trait) => (
                    <span
                      key={trait}
                      className="px-2 py-1 bg-secondary/20 text-secondary text-xs rounded-lg"
                    >
                      {trait}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => handlePlayPreview(voice.id)}
                  disabled={playingVoice === voice.id}
                  className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 transition-short ${
                    playingVoice === voice.id
                      ? 'bg-primary/50 text-background waveform-pulse'
                      : 'bg-primary text-background hover:bg-primary/90'
                  }`}
                >
                  <Play className="w-4 h-4" />
                  {playingVoice === voice.id ? 'Playing Preview...' : 'Preview Voice'}
                </button>
              </div>
            ))}
          </div>

          {filteredVoices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted text-lg">No voices found matching your filters</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
