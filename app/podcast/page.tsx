'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Upload, FileText, Radio, Sparkles, Play } from 'lucide-react';
import { voices } from '@/data/voices';

const aiModels = [
  { id: 'groq-llama', name: 'Groq Llama 3.1', provider: 'Groq', speed: 'Fast' },
  { id: 'claude-3.5', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', speed: 'Medium' },
  { id: 'gemini-1.5', name: 'Gemini 1.5 Pro', provider: 'Google', speed: 'Medium' },
  { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', speed: 'Slow' },
];

export default function PodcastPage() {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<'overview' | 'detailed'>('overview');
  const [selectedModel, setSelectedModel] = useState('groq-llama');
  const [hostAVoice, setHostAVoice] = useState('en-US-GuyNeural');
  const [hostBVoice, setHostBVoice] = useState('en-US-JennyNeural');
  const [pageStart, setPageStart] = useState(1);
  const [pageEnd, setPageEnd] = useState(10);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleGenerate = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      alert('Podcast generation started! Check the dashboard for progress.');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="ml-20 p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Podcast Generator</h1>
            <p className="text-muted">Create AI-powered podcast conversations from your documents</p>
          </div>

          <div className="bg-card rounded-2xl p-8 shadow-premium space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Upload className="w-6 h-6 text-primary" />
                Upload Document
              </h2>
              
              <div className="border-2 border-dashed border-slate-700 rounded-2xl p-12 text-center hover:border-primary/50 transition-short">
                <input
                  type="file"
                  accept=".pdf,.epub,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  {file ? (
                    <div className="space-y-2">
                      <FileText className="w-12 h-12 text-primary mx-auto" />
                      <p className="text-foreground font-medium">{file.name}</p>
                      <p className="text-sm text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      <button className="mt-4 px-4 py-2 bg-slate-700 text-foreground rounded-xl hover:bg-slate-600 transition-short">
                        Change File
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-12 h-12 text-muted mx-auto" />
                      <p className="text-foreground font-medium">Click to upload or drag and drop</p>
                      <p className="text-sm text-muted">PDF, EPUB, or TXT (max 50MB)</p>
                    </div>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Start Page</label>
                  <input
                    type="number"
                    min="1"
                    value={pageStart}
                    onChange={(e) => setPageStart(parseInt(e.target.value))}
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">End Page</label>
                  <input
                    type="number"
                    min="1"
                    value={pageEnd}
                    onChange={(e) => setPageEnd(parseInt(e.target.value))}
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Radio className="w-6 h-6 text-secondary" />
                Podcast Mode
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setMode('overview')}
                  className={`p-6 rounded-2xl border-2 transition-short ${
                    mode === 'overview'
                      ? 'border-primary bg-primary/10'
                      : 'border-slate-700 hover:border-primary/50'
                  }`}
                >
                  <h3 className="text-lg font-bold text-foreground mb-2">Overview Mode</h3>
                  <p className="text-sm text-muted">Quick summary and key points discussion</p>
                </button>

                <button
                  onClick={() => setMode('detailed')}
                  className={`p-6 rounded-2xl border-2 transition-short ${
                    mode === 'detailed'
                      ? 'border-primary bg-primary/10'
                      : 'border-slate-700 hover:border-primary/50'
                  }`}
                >
                  <h3 className="text-lg font-bold text-foreground mb-2">Detailed Mode</h3>
                  <p className="text-sm text-muted">In-depth analysis and comprehensive coverage</p>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-secondary" />
                AI Model Selection
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {aiModels.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model.id)}
                    className={`p-4 rounded-xl border-2 transition-short text-left ${
                      selectedModel === model.id
                        ? 'border-secondary bg-secondary/10'
                        : 'border-slate-700 hover:border-secondary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-foreground">{model.name}</h3>
                      <span className="text-xs px-2 py-1 bg-background rounded-lg text-muted">
                        {model.speed}
                      </span>
                    </div>
                    <p className="text-sm text-muted">{model.provider}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Host Voices</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Host A (Primary)</label>
                  <select
                    value={hostAVoice}
                    onChange={(e) => setHostAVoice(e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
                  >
                    {voices.filter(v => v.gender === 'Male').slice(0, 10).map((voice) => (
                      <option key={voice.id} value={voice.id}>
                        {voice.name} ({voice.language})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Host B (Secondary)</label>
                  <select
                    value={hostBVoice}
                    onChange={(e) => setHostBVoice(e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
                  >
                    {voices.filter(v => v.gender === 'Female').slice(0, 10).map((voice) => (
                      <option key={voice.id} value={voice.id}>
                        {voice.name} ({voice.language})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-foreground">Estimated Output</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted">Duration:</span>
                  <span className="ml-2 text-foreground font-medium">~15-20 min</span>
                </div>
                <div>
                  <span className="text-muted">File Size:</span>
                  <span className="ml-2 text-foreground font-medium">~25 MB</span>
                </div>
                <div>
                  <span className="text-muted">Format:</span>
                  <span className="ml-2 text-foreground font-medium">Stereo MP3</span>
                </div>
                <div>
                  <span className="text-muted">Processing Time:</span>
                  <span className="ml-2 text-foreground font-medium">~5 minutes</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleGenerate}
                disabled={!file || isProcessing}
                className={`flex-1 py-4 rounded-xl flex items-center justify-center gap-2 font-medium transition-short ${
                  !file || isProcessing
                    ? 'bg-slate-700 text-muted cursor-not-allowed'
                    : 'bg-secondary text-background hover:bg-secondary/90 shadow-premium'
                }`}
              >
                <Play className="w-5 h-5" />
                {isProcessing ? 'Starting Generation...' : 'Generate Podcast'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
