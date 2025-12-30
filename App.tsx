
import React, { useState, useMemo, useEffect } from 'react';
import { HYMNS } from './data/hymns';
import { Hymn } from './types';
import HymnCard from './components/HymnCard';
import ChordRenderer from './components/ChordRenderer';
import { analyzeHymn } from './services/geminiService';

type Tab = 'home' | 'settings';
type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('hymn-theme');
    return (saved as Theme) || 'dark';
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHymn, setSelectedHymn] = useState<Hymn | null>(null);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [transpose, setTranspose] = useState(0);

  useEffect(() => {
    localStorage.setItem('hymn-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const filteredHymns = useMemo(() => {
    return HYMNS.filter(h => {
      const query = searchQuery.toLowerCase();
      return h.title.toLowerCase().includes(query) ||
             h.lyrics.toLowerCase().includes(query) ||
             h.number.toString() === query;
    }).sort((a, b) => a.number - b.number);
  }, [searchQuery]);

  const handleHymnClick = (hymn: Hymn) => {
    setSelectedHymn(hymn);
    setTranspose(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
    
    setLoadingAi(true);
    setAiInsight(null);
    analyzeHymn(hymn.title, hymn.lyrics).then(insight => {
      setAiInsight(insight);
      setLoadingAi(false);
    });
  };

  const closeDetail = () => {
    setSelectedHymn(null);
    setAiInsight(null);
  };

  const renderHome = () => (
    <div className="animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {filteredHymns.length > 0 ? (
          filteredHymns.map(hymn => (
            <HymnCard key={hymn.id} hymn={hymn} onClick={handleHymnClick} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <i className="fa-solid fa-search text-4xl text-gray-300 dark:text-gray-800 mb-4"></i>
            <p className="text-gray-500">No hymns found.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h2>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-300">
              <i className={`fa-solid ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`}></i>
            </div>
            <div>
              <p className="font-semibold text-gray-800 dark:text-gray-100">Dark Mode</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Optimize for low light reading</p>
            </div>
          </div>
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none outline-none ${theme === 'dark' ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        <div className="p-6 border border-gray-100 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 shadow-sm">
          <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">About</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            Sinhala Hymn Chords is designed for church musicians and worship leaders. Featuring transposable chords and spiritual insights.
          </p>
          <div className="mt-4 pt-4 border-t dark:border-slate-800 flex justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            <span>Version 1.3.0</span>
            <span>Created for Worship</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDetail = () => {
    if (!selectedHymn) return null;
    return (
      <div className="min-h-screen animate-in fade-in duration-300 pb-20">
        {/* Floating Back and Transpose Controls */}
        <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border-b dark:border-slate-900">
          <button 
            onClick={closeDetail}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-sm border dark:border-slate-700 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors outline-none"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>

          <div className="flex items-center bg-white dark:bg-slate-800 rounded-full shadow-sm border dark:border-slate-700 overflow-hidden">
            <button 
              onClick={() => setTranspose(prev => prev - 1)}
              className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-gray-700 dark:text-gray-200 outline-none"
            >
              <i className="fa-solid fa-minus text-xs"></i>
            </button>
            <div className="px-3 text-[10px] font-bold text-blue-600 dark:text-blue-400 min-w-[3.5rem] text-center uppercase tracking-tighter">
              {transpose === 0 ? 'Normal' : (transpose > 0 ? `+${transpose}` : transpose)}
            </div>
            <button 
              onClick={() => setTranspose(prev => prev + 1)}
              className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-gray-700 dark:text-gray-200 outline-none"
            >
              <i className="fa-solid fa-plus text-xs"></i>
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-blue-600 dark:text-blue-400 font-bold text-xl">#{selectedHymn.number}</span>
              <span className="w-1 h-1 rounded-full bg-blue-600/20"></span>
              <span className="text-gray-400 dark:text-gray-500 text-[10px] font-bold uppercase tracking-widest">{selectedHymn.category}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {selectedHymn.title}
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1">
              <ChordRenderer lyrics={selectedHymn.lyrics} transpose={transpose} />
            </div>

            <div className="lg:w-72 shrink-0">
              <div className="bg-blue-600/5 dark:bg-blue-400/5 rounded-2xl p-6 border border-blue-600/10 dark:border-blue-400/10">
                <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-4 flex items-center text-[10px] uppercase tracking-widest">
                  <i className="fa-solid fa-sparkles mr-2 text-blue-500"></i>
                  AI Insights
                </h4>
                {loadingAi ? (
                  <div className="flex justify-center py-4">
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  <p className="text-blue-800 dark:text-blue-300 text-sm leading-relaxed italic font-medium">
                    {aiInsight}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Conditionally Render Header */}
      {!selectedHymn && (
        <header className="bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm sticky top-0 z-30 px-4 py-4 md:px-8 border-b dark:border-slate-900">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { setActiveTab('home'); }}>
              <div className="bg-blue-600 p-2 rounded-lg group-hover:scale-105 transition-transform">
                <i className="fa-solid fa-music text-white text-xl"></i>
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                Sinhala Hymn <span className="text-blue-600">Chords</span>
              </h1>
            </div>

            {activeTab === 'home' && (
              <div className="relative flex-1 max-w-md">
                <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="Search by number, title or lyrics..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all dark:text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
          </div>
        </header>
      )}

      <main className={`${!selectedHymn ? 'max-w-6xl mx-auto px-4 mt-8 pb-24' : ''}`}>
        {selectedHymn ? renderDetail() : (activeTab === 'home' ? renderHome() : renderSettings())}
      </main>

      {/* Conditionally Render Bottom Navigation */}
      {!selectedHymn && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-950/90 backdrop-blur-lg border-t dark:border-slate-900 px-6 py-2 flex justify-center gap-16 md:gap-24 items-center z-50">
          <button 
            onClick={() => { setActiveTab('home'); }}
            className={`flex flex-col items-center gap-1 p-2 transition-all outline-none focus:outline-none ${activeTab === 'home' ? 'text-blue-600 scale-110 font-bold' : 'text-gray-400 dark:text-gray-600'}`}
          >
            <i className="fa-solid fa-house-chimney text-lg"></i>
            <span className="text-[9px] uppercase tracking-widest">Home</span>
          </button>
          
          <button 
            onClick={() => { setActiveTab('settings'); }}
            className={`flex flex-col items-center gap-1 p-2 transition-all outline-none focus:outline-none ${activeTab === 'settings' ? 'text-blue-600 scale-110 font-bold' : 'text-gray-400 dark:text-gray-600'}`}
          >
            <i className="fa-solid fa-gear text-lg"></i>
            <span className="text-[9px] uppercase tracking-widest">Settings</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
