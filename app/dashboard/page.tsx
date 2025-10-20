'use client';

import { Navigation } from '@/components/Navigation';
import { Clock, CheckCircle, AlertCircle, PlayCircle, BookOpen, Radio } from 'lucide-react';

const recentJobs = [
  { id: 1, type: 'audiobook', title: 'The Great Gatsby', status: 'completed', progress: 100, eta: null },
  { id: 2, type: 'podcast', title: 'AI Revolution Chapter 3', status: 'processing', progress: 65, eta: '5 min' },
  { id: 3, type: 'audiobook', title: 'Pride and Prejudice', status: 'queued', progress: 0, eta: '15 min' },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="ml-20 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted">Welcome back to Edge-TTS Studio</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-2xl p-6 shadow-premium transition-medium hover:shadow-premium-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <span className="text-2xl font-bold text-foreground">12</span>
              </div>
              <h3 className="text-muted text-sm">Audiobooks Generated</h3>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-premium transition-medium hover:shadow-premium-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Radio className="w-6 h-6 text-secondary" />
                </div>
                <span className="text-2xl font-bold text-foreground">8</span>
              </div>
              <h3 className="text-muted text-sm">Podcasts Created</h3>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-premium transition-medium hover:shadow-premium-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-success" />
                </div>
                <span className="text-2xl font-bold text-foreground">2.4h</span>
              </div>
              <h3 className="text-muted text-sm">Total Audio Generated</h3>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-premium">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Recent Jobs</h2>
              <button className="px-4 py-2 bg-primary text-background rounded-xl hover:bg-primary/90 transition-short">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-background rounded-xl p-4 border border-slate-700 hover:border-primary/50 transition-short"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {job.type === 'audiobook' ? (
                        <BookOpen className="w-5 h-5 text-primary" />
                      ) : (
                        <Radio className="w-5 h-5 text-secondary" />
                      )}
                      <div>
                        <h3 className="text-foreground font-medium">{job.title}</h3>
                        <p className="text-sm text-muted capitalize">{job.type}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {job.status === 'completed' && (
                        <span className="flex items-center gap-2 text-success text-sm">
                          <CheckCircle className="w-4 h-4" />
                          Completed
                        </span>
                      )}
                      {job.status === 'processing' && (
                        <span className="flex items-center gap-2 text-warning text-sm">
                          <PlayCircle className="w-4 h-4" />
                          Processing
                        </span>
                      )}
                      {job.status === 'queued' && (
                        <span className="flex items-center gap-2 text-muted text-sm">
                          <Clock className="w-4 h-4" />
                          Queued
                        </span>
                      )}
                      {job.eta && (
                        <span className="text-sm text-muted">ETA: {job.eta}</span>
                      )}
                    </div>
                  </div>

                  {job.progress > 0 && job.progress < 100 && (
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-500"
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card rounded-2xl p-6 shadow-premium">
              <h2 className="text-xl font-bold text-foreground mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <a
                  href="/audiobook"
                  className="block p-4 bg-background rounded-xl hover:bg-slate-700 transition-short border border-slate-700 hover:border-primary/50"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <div>
                      <h3 className="text-foreground font-medium">Generate Audiobook</h3>
                      <p className="text-sm text-muted">Convert PDF/EPUB to audio</p>
                    </div>
                  </div>
                </a>
                <a
                  href="/podcast"
                  className="block p-4 bg-background rounded-xl hover:bg-slate-700 transition-short border border-slate-700 hover:border-primary/50"
                >
                  <div className="flex items-center gap-3">
                    <Radio className="w-5 h-5 text-secondary" />
                    <div>
                      <h3 className="text-foreground font-medium">Create Podcast</h3>
                      <p className="text-sm text-muted">AI-powered podcast generation</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-premium">
              <h2 className="text-xl font-bold text-foreground mb-4">System Status</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted">TTS Service</span>
                  <span className="flex items-center gap-2 text-success">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    Online
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">AI Models</span>
                  <span className="flex items-center gap-2 text-success">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    Ready
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Storage</span>
                  <span className="text-foreground">2.4 GB / 10 GB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
