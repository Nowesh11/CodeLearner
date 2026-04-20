'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { 
  Code2, ChevronLeft, ChevronRight, Play, Lightbulb, Eye, 
  RefreshCw, BookOpen, CheckCircle, XCircle, Loader, 
  Settings, ChevronDown, Terminal, Star, Zap, Home
} from 'lucide-react';
import { LANGUAGES, CURRICULUM, DIFFICULTY_CONFIG, type Difficulty } from '@/data/curriculum';
import { generateQuestion, reviewCode, generateSolution, explainConcept } from '@/lib/gemini';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface Question {
  title: string;
  description: string;
  examples: string[];
  hints: string[];
  starterCode: string;
}

interface Review {
  isCorrect: boolean;
  score: number;
  feedback: string;
  corrections: string;
  teaching: string;
}

type Tab = 'question' | 'hints' | 'explain' | 'review' | 'solution';
type Panel = 'select' | 'practice';

function MarkdownText({ text }: { text: string }) {
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#00ff88">$1</strong>')
    .replace(/`([^`]+)`/g, '<code style="background:#1a1a26;padding:2px 6px;border-radius:4px;font-family:JetBrains Mono,monospace;color:#00ff88;font-size:0.85em">$1</code>')
    .replace(/^### (.*$)/gm, '<h3 style="color:#00ff88;font-family:Syne,sans-serif;font-size:1rem;font-weight:700;margin:12px 0 6px">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 style="color:#00ff88;font-family:Syne,sans-serif;font-size:1.1rem;font-weight:700;margin:14px 0 6px">$1</h2>')
    .replace(/^# (.*$)/gm, '<h1 style="color:#00ff88;font-family:Syne,sans-serif;font-size:1.2rem;font-weight:800;margin:16px 0 8px">$1</h1>')
    .replace(/^\- (.*$)/gm, '<li style="margin:4px 0;padding-left:4px">$1</li>')
    .replace(/^\d+\. (.*$)/gm, '<li style="margin:4px 0;padding-left:4px">$1</li>')
    .replace(/\n\n/g, '</p><p style="margin:8px 0;line-height:1.7">')
    .replace(/\n/g, '<br/>');

  return (
    <div 
      className="text-sm leading-relaxed"
      style={{ color: 'var(--text)' }}
      dangerouslySetInnerHTML={{ __html: `<p style="margin:8px 0;line-height:1.7">${formatted}</p>` }} 
    />
  );
}

export default function PracticePage() {
  const router = useRouter();
  const [apiKey, setApiKey] = useState('');
  const [panel, setPanel] = useState<Panel>('select');
  
  // Selection state
  const [selectedLang, setSelectedLang] = useState('java');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('easy');
  
  // Practice state
  const [question, setQuestion] = useState<Question | null>(null);
  const [code, setCode] = useState('');
  const [review, setReview] = useState<Review | null>(null);
  const [solution, setSolution] = useState<{ solution: string; explanation: string; complexity: string } | null>(null);
  const [explanation, setExplanation] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('question');
  const [showHintIndex, setShowHintIndex] = useState(0);
  
  // Loading states
  const [generatingQ, setGeneratingQ] = useState(false);
  const [reviewingCode, setReviewingCode] = useState(false);
  const [generatingSolution, setGeneratingSolution] = useState(false);
  const [loadingExplain, setLoadingExplain] = useState(false);

  useEffect(() => {
    const key = localStorage.getItem('gemini_api_key');
    if (!key) { router.push('/'); return; }
    setApiKey(key);
  }, [router]);

  const currentLang = LANGUAGES.find(l => l.id === selectedLang)!;
  const currentChapter = CURRICULUM.find(c => c.id === selectedChapter);
  const currentTopic = currentChapter?.topics.find(t => t.id === selectedTopic);
  const diffConfig = DIFFICULTY_CONFIG[selectedDifficulty];

  const handleGenerateQuestion = useCallback(async () => {
    if (!selectedTopic || !currentTopic) return;
    setGeneratingQ(true);
    setReview(null);
    setSolution(null);
    setExplanation('');
    setActiveTab('question');
    setShowHintIndex(0);
    try {
      const q = await generateQuestion(apiKey, currentLang.name, selectedTopic, currentTopic.title, selectedDifficulty);
      setQuestion(q);
      setCode(q.starterCode || currentLang.starterCode);
      setPanel('practice');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      alert('Error generating question: ' + msg);
    } finally {
      setGeneratingQ(false);
    }
  }, [apiKey, selectedTopic, currentTopic, currentLang, selectedDifficulty]);

  const handleReviewCode = async () => {
    if (!question || !code.trim()) return;
    setReviewingCode(true);
    setActiveTab('review');
    try {
      const r = await reviewCode(
        apiKey,
        currentLang.name,
        question.title + '\n' + question.description,
        code,
        currentTopic?.title || selectedTopic
      );
      setReview(r);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      alert('Error reviewing code: ' + msg);
    } finally {
      setReviewingCode(false);
    }
  };

  const handleGenerateSolution = async () => {
    if (!question) return;
    setGeneratingSolution(true);
    setActiveTab('solution');
    try {
      const s = await generateSolution(
        apiKey,
        currentLang.name,
        question.title + '\n' + question.description,
        currentTopic?.title || selectedTopic
      );
      setSolution(s);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      alert('Error: ' + msg);
    } finally {
      setGeneratingSolution(false);
    }
  };

  const handleExplainConcept = async () => {
    if (!currentTopic) return;
    setLoadingExplain(true);
    setActiveTab('explain');
    if (!explanation) {
      try {
        const exp = await explainConcept(apiKey, currentLang.name, selectedTopic, currentTopic.title);
        setExplanation(exp);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : 'Unknown error';
        alert('Error: ' + msg);
      } finally {
        setLoadingExplain(false);
      }
    } else {
      setLoadingExplain(false);
    }
  };

  // SELECTION PANEL
  if (panel === 'select') {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
          <div className="flex items-center gap-2">
            <Code2 size={18} color="#00ff88" />
            <span className="font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>
              Code<span style={{ color: '#00ff88' }}>Path</span>
            </span>
          </div>
          <button onClick={() => router.push('/')} className="flex items-center gap-1 text-sm px-3 py-2 rounded-lg transition-colors"
            style={{ color: 'var(--muted)', background: 'var(--card)', border: '1px solid var(--border)' }}>
            <Home size={14} /> Home
          </button>
        </nav>

        <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
          <h1 className="text-3xl font-black mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>Configure Your Practice</h1>
          <p className="mb-8" style={{ color: 'var(--muted)' }}>Pick language, topic, and difficulty — AI generates a custom question for you.</p>

          <div className="grid grid-cols-3 gap-8">
            {/* Left: Language + Difficulty */}
            <div className="space-y-6">
              {/* Language */}
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>Language</h2>
                <div className="space-y-2">
                  {LANGUAGES.map(lang => (
                    <button key={lang.id}
                      onClick={() => setSelectedLang(lang.id)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all"
                      style={{
                        background: selectedLang === lang.id ? '#00ff8815' : 'var(--card)',
                        border: `1px solid ${selectedLang === lang.id ? '#00ff8860' : 'var(--border)'}`,
                        color: selectedLang === lang.id ? '#00ff88' : 'var(--text)',
                      }}>
                      <span className="text-xl">{lang.icon}</span>
                      <span className="font-medium text-sm">{lang.name}</span>
                      {selectedLang === lang.id && <CheckCircle size={14} className="ml-auto" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>Difficulty</h2>
                <div className="space-y-2">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map(d => {
                    const cfg = DIFFICULTY_CONFIG[d];
                    return (
                      <button key={d}
                        onClick={() => setSelectedDifficulty(d)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all"
                        style={{
                          background: selectedDifficulty === d ? cfg.bg : 'var(--card)',
                          border: `1px solid ${selectedDifficulty === d ? cfg.border : 'var(--border)'}`,
                          color: selectedDifficulty === d ? cfg.color : 'var(--text)',
                        }}>
                        <Star size={14} style={{ color: cfg.color }} />
                        <span className="font-medium text-sm capitalize">{d}</span>
                        <span className="ml-auto text-xs" style={{ color: cfg.color }}>
                          {d === 'easy' ? 'Build basics' : d === 'medium' ? 'Challenge' : 'Expert'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Curriculum */}
            <div className="col-span-2">
              <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>Select Topic</h2>
              <div className="space-y-2 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
                {CURRICULUM.map(chapter => (
                  <div key={chapter.id} className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                    <button
                      onClick={() => setSelectedChapter(selectedChapter === chapter.id ? '' : chapter.id)}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
                      style={{ background: selectedChapter === chapter.id ? '#7c3aed15' : 'var(--card)' }}>
                      <span>{chapter.icon}</span>
                      <span className="font-semibold text-sm flex-1" style={{ fontFamily: 'Syne, sans-serif' }}>{chapter.title}</span>
                      <span className="text-xs px-2 py-1 rounded-md mr-2" style={{ background: 'var(--surface)', color: 'var(--muted)' }}>
                        {chapter.topics.length}
                      </span>
                      <ChevronDown size={14} style={{ 
                        color: 'var(--muted)', 
                        transform: selectedChapter === chapter.id ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s'
                      }} />
                    </button>
                    {selectedChapter === chapter.id && (
                      <div className="px-3 pb-3 pt-1 space-y-1" style={{ background: 'var(--surface)' }}>
                        {chapter.topics.map(topic => (
                          <button key={topic.id}
                            onClick={() => setSelectedTopic(topic.id)}
                            className="w-full flex items-start gap-3 px-3 py-2 rounded-lg text-left transition-all"
                            style={{
                              background: selectedTopic === topic.id ? '#00ff8815' : 'transparent',
                              border: `1px solid ${selectedTopic === topic.id ? '#00ff8840' : 'transparent'}`,
                            }}>
                            <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                              style={{ background: selectedTopic === topic.id ? '#00ff88' : 'var(--border)' }} />
                            <div>
                              <div className="text-sm font-medium" style={{ color: selectedTopic === topic.id ? '#00ff88' : 'var(--text)' }}>
                                {topic.title}
                              </div>
                              <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{topic.description}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleGenerateQuestion}
              disabled={!selectedTopic || generatingQ}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-200"
              style={{
                background: selectedTopic && !generatingQ ? 'linear-gradient(135deg, #00ff88, #00d4aa)' : 'var(--card)',
                color: selectedTopic && !generatingQ ? '#0a0a0f' : 'var(--muted)',
                border: selectedTopic ? 'none' : '1px solid var(--border)',
                fontFamily: 'Syne, sans-serif',
                cursor: selectedTopic && !generatingQ ? 'pointer' : 'not-allowed',
                boxShadow: selectedTopic ? '0 0 30px #00ff8840' : 'none',
              }}>
              {generatingQ ? (
                <><Loader size={20} className="animate-spin" /> Generating with AI...</>
              ) : (
                <><Zap size={20} /> Generate Question</>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // PRACTICE PANEL
  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Nav */}
      <nav className="flex items-center gap-4 px-4 py-3 flex-shrink-0" style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <button onClick={() => setPanel('select')} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg"
          style={{ color: 'var(--muted)', background: 'var(--card)', border: '1px solid var(--border)' }}>
          <ChevronLeft size={14} /> Back
        </button>
        
        <div className="flex items-center gap-2 flex-1">
          <span className="text-lg">{currentChapter?.icon}</span>
          <span className="text-sm font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>{currentTopic?.title}</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{ background: diffConfig.bg, color: diffConfig.color, border: `1px solid ${diffConfig.border}` }}>
            {selectedDifficulty}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: 'var(--card)', color: 'var(--muted)', border: '1px solid var(--border)' }}>
            {currentLang.icon} {currentLang.name}
          </span>
        </div>

        <button onClick={handleGenerateQuestion} disabled={generatingQ}
          className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg transition-all"
          style={{ background: '#00ff8815', border: '1px solid #00ff8840', color: '#00ff88', cursor: 'pointer' }}>
          {generatingQ ? <Loader size={13} className="animate-spin" /> : <RefreshCw size={13} />}
          New Question
        </button>

        <button onClick={() => router.push('/')} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg"
          style={{ color: 'var(--muted)', background: 'var(--card)', border: '1px solid var(--border)' }}>
          <Home size={14} />
        </button>
      </nav>

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Question + Tabs */}
        <div className="w-[420px] flex-shrink-0 flex flex-col" style={{ borderRight: '1px solid var(--border)' }}>
          {/* Tabs */}
          <div className="flex border-b flex-shrink-0" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
            {([
              { id: 'question', label: 'Question', icon: BookOpen },
              { id: 'hints', label: 'Hints', icon: Lightbulb },
              { id: 'explain', label: 'Learn', icon: Brain },
              { id: 'review', label: 'Review', icon: CheckCircle },
              { id: 'solution', label: 'Solution', icon: Eye },
            ] as { id: Tab; label: string; icon: typeof BookOpen }[]).map(({ id, label, icon: Icon }) => (
              <button key={id}
                onClick={() => {
                  setActiveTab(id);
                  if (id === 'explain' && !explanation) handleExplainConcept();
                }}
                className="flex items-center gap-1 px-3 py-2.5 text-xs font-medium transition-colors flex-1 justify-center"
                style={{
                  color: activeTab === id ? '#00ff88' : 'var(--muted)',
                  borderBottom: activeTab === id ? '2px solid #00ff88' : '2px solid transparent',
                  background: activeTab === id ? '#00ff8808' : 'transparent',
                }}>
                <Icon size={12} />{label}
                {id === 'review' && review && (
                  <span className="w-1.5 h-1.5 rounded-full ml-1" style={{ background: review.isCorrect ? '#00ff88' : '#ff4757' }} />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {activeTab === 'question' && question && (
              <>
                <h2 className="text-base font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#00ff88' }}>
                  {question.title}
                </h2>
                <div className="text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                  <MarkdownText text={question.description} />
                </div>
                {question.examples.length > 0 && (
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Examples</h3>
                    <div className="space-y-2">
                      {question.examples.map((ex, i) => (
                        <div key={i} className="p-3 rounded-lg text-xs" style={{ background: 'var(--surface)', border: '1px solid var(--border)', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text)' }}>
                          {ex}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {activeTab === 'hints' && question && (
              <div>
                <h2 className="text-base font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>Hints</h2>
                <p className="text-xs mb-4" style={{ color: 'var(--muted)' }}>Reveal hints one by one. Try to solve without them first!</p>
                {question.hints.slice(0, showHintIndex + 1).map((hint, i) => (
                  <div key={i} className="p-3 rounded-xl mb-2" style={{ background: '#ff950015', border: '1px solid #ff950040' }}>
                    <div className="text-xs font-semibold mb-1" style={{ color: '#ff9500' }}>Hint {i + 1}</div>
                    <div className="text-sm" style={{ color: 'var(--text)' }}>{hint}</div>
                  </div>
                ))}
                {showHintIndex < question.hints.length - 1 && (
                  <button onClick={() => setShowHintIndex(i => i + 1)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm mt-2"
                    style={{ background: '#ff950015', border: '1px solid #ff950040', color: '#ff9500', cursor: 'pointer' }}>
                    <Lightbulb size={14} /> Reveal Next Hint
                  </button>
                )}
              </div>
            )}

            {activeTab === 'explain' && (
              <div>
                <h2 className="text-base font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                  Learn: {currentTopic?.title}
                </h2>
                {loadingExplain ? (
                  <div className="flex items-center gap-2 py-4" style={{ color: 'var(--muted)' }}>
                    <Loader size={16} className="animate-spin" />
                    <span className="text-sm">AI is explaining this concept...</span>
                  </div>
                ) : explanation ? (
                  <div className="markdown-content">
                    <MarkdownText text={explanation} />
                  </div>
                ) : (
                  <button onClick={handleExplainConcept} className="px-4 py-2 rounded-lg text-sm"
                    style={{ background: '#7c3aed15', border: '1px solid #7c3aed40', color: '#a78bfa', cursor: 'pointer' }}>
                    Load Explanation
                  </button>
                )}
              </div>
            )}

            {activeTab === 'review' && (
              <div>
                <h2 className="text-base font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>AI Code Review</h2>
                {reviewingCode ? (
                  <div className="flex items-center gap-2 py-4" style={{ color: 'var(--muted)' }}>
                    <Loader size={16} className="animate-spin" />
                    <span className="text-sm">Gemini is reviewing your code...</span>
                  </div>
                ) : review ? (
                  <div className="space-y-3">
                    {/* Score */}
                    <div className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: review.isCorrect ? '#00ff8815' : '#ff475715', border: `1px solid ${review.isCorrect ? '#00ff8840' : '#ff475740'}` }}>
                      {review.isCorrect ? <CheckCircle size={18} color="#00ff88" /> : <XCircle size={18} color="#ff4757" />}
                      <div>
                        <div className="font-bold text-sm" style={{ color: review.isCorrect ? '#00ff88' : '#ff4757' }}>
                          {review.isCorrect ? '✅ Correct!' : '❌ Needs Work'}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--muted)' }}>Score: {review.score}/100</div>
                      </div>
                    </div>
                    
                    {/* Feedback */}
                    <div className="p-3 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                      <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Feedback</div>
                      <MarkdownText text={review.feedback} />
                    </div>

                    {/* Corrections */}
                    {review.corrections && review.corrections !== 'NONE' && (
                      <div className="p-3 rounded-xl" style={{ background: '#ff475710', border: '1px solid #ff475730' }}>
                        <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#ff4757' }}>Corrections</div>
                        <MarkdownText text={review.corrections} />
                      </div>
                    )}

                    {/* Teaching */}
                    <div className="p-3 rounded-xl" style={{ background: '#7c3aed10', border: '1px solid #7c3aed30' }}>
                      <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>💡 Learn More</div>
                      <MarkdownText text={review.teaching} />
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Terminal size={32} style={{ color: 'var(--border)', margin: '0 auto 12px' }} />
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>Write your code and click "Check My Code" to get AI feedback.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'solution' && (
              <div>
                <h2 className="text-base font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>Solution</h2>
                {generatingSolution ? (
                  <div className="flex items-center gap-2 py-4" style={{ color: 'var(--muted)' }}>
                    <Loader size={16} className="animate-spin" />
                    <span className="text-sm">AI is generating the solution...</span>
                  </div>
                ) : solution ? (
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                      <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Solution Code</div>
                      <pre className="text-xs overflow-x-auto" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#00ff88', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                        {solution.solution}
                      </pre>
                      <button onClick={() => setCode(solution.solution)}
                        className="mt-2 px-3 py-1.5 rounded-lg text-xs"
                        style={{ background: '#00ff8815', border: '1px solid #00ff8840', color: '#00ff88', cursor: 'pointer' }}>
                        Load in Editor
                      </button>
                    </div>
                    <div className="p-3 rounded-xl" style={{ background: '#7c3aed10', border: '1px solid #7c3aed30' }}>
                      <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#a78bfa' }}>Explanation</div>
                      <MarkdownText text={solution.explanation} />
                    </div>
                    <div className="p-3 rounded-xl" style={{ background: '#ff950010', border: '1px solid #ff950030' }}>
                      <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#ff9500' }}>Complexity</div>
                      <div className="text-sm" style={{ color: 'var(--text)' }}>{solution.complexity}</div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>Try solving it yourself first! When ready, see the solution.</p>
                    <button onClick={handleGenerateSolution}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
                      style={{ background: '#7c3aed20', border: '1px solid #7c3aed40', color: '#a78bfa', cursor: 'pointer' }}>
                      <Eye size={14} /> Show Solution
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Editor toolbar */}
          <div className="flex items-center justify-between px-4 py-2 flex-shrink-0" 
            style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: '#ff4757' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#ff9500' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#00ff88' }} />
              </div>
              <span className="text-xs" style={{ color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                Solution.{currentLang.id === 'java' ? 'java' : currentLang.id === 'python' ? 'py' : currentLang.id === 'cpp' ? 'cpp' : 'js'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setCode(question?.starterCode || currentLang.starterCode)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--muted)', cursor: 'pointer' }}>
                <RefreshCw size={11} /> Reset
              </button>
              <button onClick={handleGenerateSolution}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
                style={{ background: '#7c3aed15', border: '1px solid #7c3aed40', color: '#a78bfa', cursor: 'pointer' }}>
                <Eye size={11} /> AI Solution
              </button>
              <button
                onClick={handleReviewCode}
                disabled={reviewingCode}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold"
                style={{
                  background: 'linear-gradient(135deg, #00ff88, #00d4aa)',
                  color: '#0a0a0f',
                  fontFamily: 'Syne, sans-serif',
                  cursor: reviewingCode ? 'not-allowed' : 'pointer',
                  opacity: reviewingCode ? 0.7 : 1,
                }}>
                {reviewingCode ? <Loader size={11} className="animate-spin" /> : <Play size={11} />}
                {reviewingCode ? 'Checking...' : 'Check My Code'}
              </button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 overflow-hidden">
            <MonacoEditor
              height="100%"
              language={currentLang.monacoLang}
              value={code}
              onChange={(val) => setCode(val || '')}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: 'JetBrains Mono, Fira Code, monospace',
                minimap: { enabled: false },
                lineNumbers: 'on',
                wordWrap: 'on',
                automaticLayout: true,
                scrollBeyondLastLine: false,
                padding: { top: 16, bottom: 16 },
                suggestOnTriggerCharacters: true,
                quickSuggestions: true,
                tabSize: 4,
                renderLineHighlight: 'gutter',
                cursorBlinking: 'expand',
                smoothScrolling: true,
                bracketPairColorization: { enabled: true },
                formatOnPaste: true,
                formatOnType: true,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Brain icon used inline
function Brain({ size, style }: { size: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={style}>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.96-3 2.5 2.5 0 0 1-1.32-4.24 3 3 0 0 1 .34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.18-1.38 2.5 2.5 0 0 1 .4-.1Z"/>
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.96-3 2.5 2.5 0 0 0 1.32-4.24 3 3 0 0 0-.34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.18-1.38 2.5 2.5 0 0 0-.4-.1Z"/>
    </svg>
  );
}
