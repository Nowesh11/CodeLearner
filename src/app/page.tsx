'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Code2, Zap, Brain, Target, ChevronRight, Eye, EyeOff, BookOpen, Trophy, Layers } from 'lucide-react';
import { LANGUAGES, CURRICULUM } from '@/data/curriculum';

export default function Home() {
  const router = useRouter();
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [savedKey, setSavedKey] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const key = localStorage.getItem('gemini_api_key') || '';
    setSavedKey(key);
    setApiKey(key);
  }, []);

  const handleStart = () => {
    if (!apiKey.trim()) {
      alert('Please enter your Gemini API key to continue.');
      return;
    }
    localStorage.setItem('gemini_api_key', apiKey.trim());
    router.push('/practice');
  };

  if (!mounted) return null;

  const totalTopics = CURRICULUM.reduce((acc, ch) => acc + ch.topics.length, 0);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #00ff88, transparent)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', filter: 'blur(80px)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #ff6b35, transparent)', filter: 'blur(120px)' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#00ff8820', border: '1px solid #00ff8840' }}>
            <Code2 size={16} color="#00ff88" />
          </div>
          <span className="text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#e8e8f0' }}>
            Code<span style={{ color: '#00ff88' }}>Path</span>
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--muted)' }}>
          <span>{CURRICULUM.length} Chapters</span>
          <span>{totalTopics} Topics</span>
          <span>Free AI</span>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8"
          style={{ background: '#00ff8815', border: '1px solid #00ff8830', color: '#00ff88', fontFamily: 'JetBrains Mono, monospace' }}>
          <Zap size={12} />
          Powered by Gemini 1.5 Flash — Free API
        </div>

        <h1 className="text-6xl font-black leading-tight mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
          Master{' '}
          <span style={{ 
            background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Java</span>
          {' '}from Zero<br />to{' '}
          <span style={{ 
            background: 'linear-gradient(135deg, #7c3aed, #ff6b35)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>DSA Master</span>
        </h1>

        <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
          AI-powered coding practice with real IDE experience. Generate questions, write code, get instant feedback — 
          build confidence before LeetCode.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-16 max-w-3xl mx-auto">
          {[
            { icon: BookOpen, label: 'Chapters', value: CURRICULUM.length, color: '#00ff88' },
            { icon: Layers, label: 'Topics', value: totalTopics, color: '#7c3aed' },
            { icon: Brain, label: 'Languages', value: LANGUAGES.length, color: '#ff6b35' },
            { icon: Trophy, label: 'Difficulty', value: '3 Levels', color: '#ff9500' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="p-4 rounded-xl text-center" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <Icon size={20} style={{ color, margin: '0 auto 8px' }} />
              <div className="text-2xl font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', color }}>{value}</div>
              <div className="text-xs" style={{ color: 'var(--muted)' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* API Key Setup */}
        <div className="max-w-lg mx-auto p-6 rounded-2xl text-left" 
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <h2 className="text-lg font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
            Connect Your Gemini API Key
          </h2>
          <p className="text-sm mb-4" style={{ color: 'var(--muted)' }}>
            Get your free key at{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer"
              style={{ color: '#00ff88' }}>
              aistudio.google.com
            </a>
            . Free tier: <strong style={{ color: '#00ff88' }}>1,500 requests/day</strong>, 15/min.
          </p>
          
          <div className="flex gap-2 mb-4">
            <div className="flex-1 relative">
              <input
                type={showKey ? 'text' : 'password'}
                placeholder="AIza..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{
                  background: 'var(--surface)',
                  border: `1px solid ${apiKey ? '#00ff8860' : 'var(--border)'}`,
                  color: 'var(--text)',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleStart()}
              />
            </div>
            <button onClick={() => setShowKey(!showKey)} className="px-3 rounded-xl"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
              {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <button
            onClick={handleStart}
            className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200"
            style={{
              background: apiKey ? 'linear-gradient(135deg, #00ff88, #00d4aa)' : 'var(--surface)',
              color: apiKey ? '#0a0a0f' : 'var(--muted)',
              border: apiKey ? 'none' : '1px solid var(--border)',
              fontFamily: 'Syne, sans-serif',
              cursor: apiKey ? 'pointer' : 'default',
            }}
          >
            Start Learning <ChevronRight size={16} />
          </button>

          {savedKey && (
            <p className="text-xs mt-3 text-center" style={{ color: 'var(--muted)' }}>
              ✓ API key saved from previous session
            </p>
          )}
        </div>
      </div>

      {/* Curriculum Preview */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 pb-20">
        <h2 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: 'Syne, sans-serif' }}>
          Complete Curriculum
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {CURRICULUM.map((chapter, i) => (
            <div key={chapter.id} className="p-4 rounded-xl flex items-center gap-3 group"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <span className="text-2xl">{chapter.icon}</span>
              <div>
                <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{chapter.title}</div>
                <div className="text-xs" style={{ color: 'var(--muted)' }}>{chapter.topics.length} topics</div>
              </div>
              <div className="ml-auto text-xs px-2 py-1 rounded-md" 
                style={{ background: 'var(--surface)', color: 'var(--muted)' }}>
                Ch.{i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 pb-20">
        <div className="grid grid-cols-3 gap-6">
          {[
            { icon: '🎯', title: 'Targeted Practice', desc: 'Pick any topic, difficulty and language. AI generates fresh questions every time.' },
            { icon: '💻', title: 'Real IDE Experience', desc: 'Monaco Editor (same as VS Code) with syntax highlighting, error detection.' },
            { icon: '🤖', title: 'AI Code Review', desc: 'Gemini reviews your code, spots bugs, teaches patterns and best practices.' },
          ].map(f => (
            <div key={f.title} className="p-6 rounded-2xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>{f.title}</h3>
              <p className="text-sm" style={{ color: 'var(--muted)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
