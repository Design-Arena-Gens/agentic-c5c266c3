'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Upload, FileText, Settings as SettingsIcon, Play, Download } from 'lucide-react';
import { voices } from '@/data/voices';

export default function AudiobookPage() {
  const [file, setFile] = useState<File | null>(null);
  const [selectedVoice, setSelectedVoice] = useState('en-US-AriaNeural');
  const [rate, setRate] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [volume, setVolume] = useState(0);
  const [enableSSML, setEnableSSML] = useState(false);
  const [workers, setWorkers] = useState(3);
  const [generateChapterwise, setGenerateChapterwise] = useState(true);
  const [generateComplete, setGenerateComplete] = useState(true);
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
      alert('Audiobook generation started! Check the dashboard for progress.');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="ml-20 p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Audiobook Generator</h1>
            <p className="text-muted">Convert your PDF or EPUB files into professional audiobooks</p>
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
                  accept=".pdf,.epub"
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
                      <p className="text-sm text-muted">PDF or EPUB (max 50MB)</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <SettingsIcon className="w-6 h-6 text-secondary" />
                TTS Configuration
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Voice</label>
                  <select
                    value={selectedVoice}
                    onChange={(e) => setSelectedVoice(e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-slate-700 rounded-xl text-foreground focus:outline-none focus:border-primary transition-short"
                  >
                    {voices.slice(0, 20).map((voice) => (
                      <option key={voice.id} value={voice.id}>
                        {voice.name} ({voice.language} - {voice.region})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Rate: {rate > 0 ? '+' : ''}{rate}%
                  </label>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={rate}
                    onChange={(e) => setRate(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted">
                    <span>-50%</span>
                    <span>0%</span>
                    <span>+50%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Pitch: {pitch > 0 ? '+' : ''}{pitch}Hz
                  </label>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={pitch}
                    onChange={(e) => setPitch(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted">
                    <span>-50Hz</span>
                    <span>0Hz</span>
                    <span>+50Hz</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Volume: {volume > 0 ? '+' : ''}{volume}%
                  </label>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={volume}
                    onChange={(e) => setVolume(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted">
                    <span>-50%</span>
                    <span>0%</span>
                    <span>+50%</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Concurrent Workers: {workers}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={workers}
                    onChange={(e) => setWorkers(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted">
                    <span>1</span>
                    <span>5</span>
                    <span>10</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enableSSML}
                      onChange={(e) => setEnableSSML(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-700 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-foreground">Enable SSML</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={generateChapterwise}
                      onChange={(e) => setGenerateChapterwise(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-700 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-foreground">Generate Chapterwise</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={generateComplete}
                      onChange={(e) => setGenerateComplete(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-700 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-foreground">Generate Complete Book</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-foreground">Estimated Output</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted">Duration:</span>
                  <span className="ml-2 text-foreground font-medium">~2h 45m</span>
                </div>
                <div>
                  <span className="text-muted">File Size:</span>
                  <span className="ml-2 text-foreground font-medium">~190 MB</span>
                </div>
                <div>
                  <span className="text-muted">Chapters:</span>
                  <span className="ml-2 text-foreground font-medium">25</span>
                </div>
                <div>
                  <span className="text-muted">Processing Time:</span>
                  <span className="ml-2 text-foreground font-medium">~8 minutes</span>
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
                    : 'bg-primary text-background hover:bg-primary/90 shadow-premium'
                }`}
              >
                <Play className="w-5 h-5" />
                {isProcessing ? 'Starting Generation...' : 'Generate Audiobook'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
