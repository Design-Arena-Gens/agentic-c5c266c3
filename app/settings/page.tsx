'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Key, User, Bell, Database, Save } from 'lucide-react';

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState('');
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [autoDownload, setAutoDownload] = useState(false);

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="ml-20 p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Settings</h1>
            <p className="text-muted">Manage your account and application preferences</p>
          </div>

          <div className="bg-card rounded-2xl p-8 shadow-premium space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <User className="w-6 h-6 text-primary" />
                Profile
              </h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground placeholder-muted focus:outline-none focus:border-primary transition-short"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground placeholder-muted focus:outline-none focus:border-primary transition-short"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-8 space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Key className="w-6 h-6 text-secondary" />
                API Keys
              </h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Edge TTS API Key</label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter your API key"
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground placeholder-muted focus:outline-none focus:border-primary transition-short font-mono"
                  />
                  <p className="text-xs text-muted">
                    Your API key is encrypted and stored securely
                  </p>
                </div>

                <div className="bg-background rounded-xl p-4 space-y-2">
                  <h3 className="text-sm font-medium text-foreground">API Usage</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">This Month</span>
                    <span className="text-foreground font-medium">1,234 / 10,000 requests</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '12.34%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-8 space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Bell className="w-6 h-6 text-warning" />
                Notifications
              </h2>

              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 bg-background rounded-xl cursor-pointer hover:bg-slate-700 transition-short">
                  <div>
                    <p className="text-foreground font-medium">Job Completion Notifications</p>
                    <p className="text-sm text-muted">Get notified when your jobs finish</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-700 text-primary focus:ring-primary"
                  />
                </label>

                <label className="flex items-center justify-between p-4 bg-background rounded-xl cursor-pointer hover:bg-slate-700 transition-short">
                  <div>
                    <p className="text-foreground font-medium">Auto-download Completed Files</p>
                    <p className="text-sm text-muted">Automatically download when generation completes</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoDownload}
                    onChange={(e) => setAutoDownload(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-700 text-primary focus:ring-primary"
                  />
                </label>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-8 space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Database className="w-6 h-6 text-success" />
                Storage
              </h2>

              <div className="bg-background rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground font-medium">Storage Used</span>
                  <span className="text-foreground font-bold">2.4 GB / 10 GB</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div className="h-full bg-success" style={{ width: '24%' }} />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted">Audiobooks:</span>
                    <span className="ml-2 text-foreground">1.8 GB</span>
                  </div>
                  <div>
                    <span className="text-muted">Podcasts:</span>
                    <span className="ml-2 text-foreground">0.6 GB</span>
                  </div>
                </div>
                <button className="w-full py-3 bg-slate-700 text-foreground rounded-xl hover:bg-slate-600 transition-short">
                  Clear Old Files
                </button>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSave}
                className="flex-1 py-4 bg-primary text-background rounded-xl hover:bg-primary/90 transition-short flex items-center justify-center gap-2 font-medium shadow-premium"
              >
                <Save className="w-5 h-5" />
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
