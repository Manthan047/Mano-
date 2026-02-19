
import React, { useState, useEffect } from 'react';
import { Article, Category, User, View, ExecutionDetails } from './types';
import { fetchExpertArticles, fetchArticleExecutionDetails } from './services/geminiService';
import ArticleCard from './components/ArticleCard';
import CategorySelector from './components/CategorySelector';
import AuthPage from './components/AuthPage';
import LearningPathView from './components/LearningPathView';
import ResearchLab from './components/ResearchLab';

const CATEGORIES: Category[] = ['Tech', 'Philosophy', 'Neuroscience', 'Psychology', 'AI', 'Science'];

const LogoIcon = ({ className = "w-10 h-10" }: { className?: string }) => (
  <div className={`${className} relative flex items-center justify-center`}>
    <svg viewBox="0 0 100 100" className="w-full h-full fill-indigo-600 drop-shadow-xl">
      <path d="M20 80 L20 20 L50 50 L80 20 L80 80 L65 80 L65 45 L50 60 L35 45 L35 80 Z" />
      <rect x="45" y="70" width="10" height="10" className="fill-indigo-400" />
    </svg>
  </div>
);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('Auth');
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES[0]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [executionDetails, setExecutionDetails] = useState<ExecutionDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('mano_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentView('Home');
    }
  }, []);

  useEffect(() => {
    if (currentView === 'Home') {
      loadArticles(selectedCategory);
    }
  }, [selectedCategory, currentView]);

  const loadArticles = async (category: Category) => {
    setLoading(true);
    try {
      const data = await fetchExpertArticles(category);
      setArticles(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('mano_user');
    setCurrentUser(null);
    setCurrentView('Auth');
  };

  const navigateToArticle = (article: Article) => {
    setActiveArticle(article);
    setExecutionDetails(null);
    setCurrentView('ArticleDetail');
  };

  const handleUnlockDetails = async () => {
    if (!activeArticle) return;
    setLoadingDetails(true);
    try {
      const details = await fetchArticleExecutionDetails(activeArticle.title, activeArticle.category);
      setExecutionDetails(details);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetails(false);
    }
  };

  if (currentView === 'Auth') {
    return <AuthPage onAuthSuccess={(user) => {
      setCurrentUser(user);
      localStorage.setItem('mano_user', JSON.stringify(user));
      setCurrentView('Home');
    }} />;
  }

  const SidebarItem = ({ icon, label, view, active }: { icon: React.ReactNode, label: string, view: View, active: boolean }) => (
    <button 
      onClick={() => setCurrentView(view)}
      className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all ${active ? 'bg-zinc-900 text-white shadow-lg' : 'text-zinc-500 hover:bg-zinc-100'}`}
    >
      {icon}
      <span className="font-semibold text-sm">{label}</span>
    </button>
  );

  return (
    <div className="app-height flex overflow-hidden bg-zinc-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-zinc-200 bg-white p-6 shrink-0">
        <div className="mb-10 px-2 flex flex-col items-start space-y-4">
          <div className="flex items-center space-x-3">
            <LogoIcon className="w-9 h-9" />
            <span className="text-2xl font-black tracking-[0.1em] text-zinc-950 uppercase">Mano</span>
          </div>
          <p className="text-[11px] leading-relaxed text-zinc-400 font-medium serif italic border-l-2 border-indigo-100 pl-3 py-1">
            "Willingness to learn is a choice."
          </p>
        </div>

        <div className="flex-1 space-y-2">
          <SidebarItem 
            active={currentView === 'Home'} 
            view="Home" 
            label="Home" 
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} 
          />
          <SidebarItem 
            active={currentView === 'Learn'} 
            view="Learn" 
            label="Pathways" 
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>} 
          />
          <SidebarItem 
            active={currentView === 'Lab'} 
            view="Lab" 
            label="The Lab" 
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.691.34a6 6 0 01-3.86.517l-2.387-.477a2 2 0 00-1.022.547l-1.162 1.162a2 2 0 00.518 3.256l1.373.549a12.022 12.022 0 009.682 0l1.373-.549a2 2 0 00.518-3.256l-1.162-1.162zM12 11V3m0 0l-3 3m3-3l3 3" /></svg>} 
          />
        </div>

        <div className="mt-auto border-t border-zinc-100 pt-6">
          <div className="flex items-center space-x-3 mb-6 px-2">
            <img src={currentUser?.avatar} className="w-10 h-10 rounded-full border border-zinc-200" alt="Avatar" />
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{currentUser?.name}</p>
              <p className="text-xs text-zinc-500 font-medium">Intelligence Agent</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-xs font-bold text-zinc-400 hover:text-red-500 transition-colors uppercase tracking-widest"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="lg:hidden h-14 border-b border-zinc-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-4 sticky top-0 z-40 shrink-0">
          <div className="flex items-center space-x-2">
            <LogoIcon className="w-6 h-6" />
            <span className="text-lg font-black tracking-widest text-zinc-950 uppercase">Mano</span>
          </div>
          <img src={currentUser?.avatar} className="w-8 h-8 rounded-full" alt="Avatar" />
        </header>

        {/* Dynamic Viewport */}
        <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
          <div className="max-w-4xl mx-auto w-full px-4 lg:px-8 py-6 lg:py-10">
            {currentView === 'Home' && (
              <div className="space-y-12">
                <div className="flex flex-col items-center text-center space-y-6 pt-6">
                  <LogoIcon className="w-16 h-16" />
                  <div className="space-y-4 max-w-xl">
                    <h2 className="text-3xl md:text-5xl font-black serif italic leading-tight text-zinc-900">
                      "Wisdom begins in wonder."
                    </h2>
                    <p className="text-zinc-400 font-bold uppercase tracking-[0.4em] text-[9px]">
                      Agent Session: {currentUser?.name}
                    </p>
                  </div>
                </div>

                <div className="sticky top-0 lg:top-[-40px] z-30 bg-zinc-50/95 py-2">
                  <CategorySelector 
                    categories={CATEGORIES} 
                    selectedCategory={selectedCategory} 
                    onSelect={setSelectedCategory} 
                  />
                </div>

                <div className="space-y-6">
                  {loading ? (
                    <div className="space-y-6">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-64 bg-white rounded-3xl animate-pulse border border-zinc-100"></div>
                      ))}
                    </div>
                  ) : articles.length > 0 ? (
                    articles.map(article => (
                      <ArticleCard 
                        key={article.id} 
                        article={article} 
                        onClick={navigateToArticle} 
                      />
                    ))
                  ) : (
                    <div className="text-center py-20 text-zinc-400 font-medium">
                      No insights available in {selectedCategory}.
                    </div>
                  )}
                </div>
              </div>
            )}

            {currentView === 'Learn' && <LearningPathView />}

            {currentView === 'Lab' && <ResearchLab currentUser={currentUser!} />}

            {currentView === 'ArticleDetail' && activeArticle && (
              <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
                <button 
                  onClick={() => setCurrentView('Home')}
                  className="mb-8 flex items-center space-x-2 text-zinc-400 hover:text-zinc-900 transition-colors font-semibold"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                  <span>Return Home</span>
                </button>

                <div className="space-y-8 pb-20">
                  <div className="space-y-4">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-widest">{activeArticle.category}</span>
                    <h1 className="text-4xl md:text-5xl font-black leading-tight serif">{activeArticle.title}</h1>
                    <div className="flex items-center space-x-4 py-4">
                      <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(activeArticle.author)}&background=random`} className="w-12 h-12 rounded-full" alt={activeArticle.author} />
                      <div>
                        <p className="font-bold text-zinc-900">{activeArticle.author}</p>
                        <p className="text-sm text-zinc-500 font-medium">{activeArticle.authorTitle}</p>
                      </div>
                    </div>
                  </div>

                  <img src={activeArticle.imageUrl} className="w-full rounded-3xl object-cover shadow-2xl aspect-video" alt="Article" />

                  <div className="prose prose-zinc prose-lg max-w-none text-zinc-800 leading-relaxed space-y-6 whitespace-pre-line font-medium">
                    {activeArticle.content}
                  </div>

                  <div className="pt-10 border-t border-zinc-200">
                    {!executionDetails ? (
                      <button 
                        onClick={handleUnlockDetails}
                        disabled={loadingDetails}
                        className="w-full py-6 bg-zinc-950 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:bg-indigo-600 transition-all shadow-xl flex items-center justify-center space-x-4 disabled:opacity-50"
                      >
                        {loadingDetails ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>Synthesizing Deep Intelligence...</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            <span>Unlock Execution Details</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-700">
                        <div className="flex items-center space-x-4">
                          <div className="h-px flex-1 bg-zinc-200"></div>
                          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400">Deep Intelligence Unlocked</span>
                          <div className="h-px flex-1 bg-zinc-200"></div>
                        </div>

                        <section className="space-y-4">
                          <h3 className="text-2xl font-black serif italic">Strategic Overview</h3>
                          <p className="text-zinc-600 leading-relaxed font-medium">{executionDetails.overview}</p>
                        </section>

                        <section className="grid md:grid-cols-2 gap-8">
                          <div className="space-y-4">
                            <h3 className="text-xl font-black uppercase tracking-widest text-zinc-900 flex items-center space-x-2">
                              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                              <span>Core Principles</span>
                            </h3>
                            <ul className="space-y-3">
                              {executionDetails.principles.map((p, i) => (
                                <li key={i} className="flex items-start space-x-3 text-zinc-600 font-medium">
                                  <span className="text-indigo-500 font-bold">0{i+1}</span>
                                  <span>{p}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="space-y-4">
                            <h3 className="text-xl font-black uppercase tracking-widest text-zinc-900 flex items-center space-x-2">
                              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                              <span>Critical Risks</span>
                            </h3>
                            <ul className="space-y-3">
                              {executionDetails.risks.map((r, i) => (
                                <li key={i} className="flex items-start space-x-3 text-zinc-600 font-medium">
                                  <svg className="w-5 h-5 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </section>

                        <section className="space-y-6">
                          <h3 className="text-2xl font-black serif italic">Implementation Roadmap</h3>
                          <div className="space-y-4">
                            {executionDetails.steps.map((step, i) => (
                              <div key={i} className="p-6 bg-white border border-zinc-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center space-x-4 mb-2">
                                  <span className="w-8 h-8 flex items-center justify-center bg-zinc-900 text-white rounded-full text-xs font-bold">Step {i+1}</span>
                                  <h4 className="font-black text-lg">{step.title}</h4>
                                </div>
                                <p className="text-zinc-500 font-medium ml-12">{step.description}</p>
                              </div>
                            ))}
                          </div>
                        </section>

                        <section className="p-8 bg-indigo-50 rounded-[2rem] space-y-4">
                          <h3 className="text-xl font-black uppercase tracking-widest text-indigo-900">Expert Mastery Tips</h3>
                          <div className="grid md:grid-cols-3 gap-6">
                            {executionDetails.expertTips.map((tip, i) => (
                              <div key={i} className="space-y-2">
                                <div className="text-indigo-300 font-black text-4xl">#0{i+1}</div>
                                <p className="text-indigo-800 font-bold text-sm leading-relaxed">{tip}</p>
                              </div>
                            ))}
                          </div>
                        </section>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Mobile Nav Bar */}
        <nav className="lg:hidden h-16 border-t border-zinc-200 bg-white/95 backdrop-blur-md flex items-center justify-around px-2 shrink-0">
          <button 
            onClick={() => setCurrentView('Home')}
            className={`flex flex-col items-center justify-center space-y-1 flex-1 ${currentView === 'Home' ? 'text-indigo-600' : 'text-zinc-400'}`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
          </button>
          <button 
            onClick={() => setCurrentView('Learn')}
            className={`flex flex-col items-center justify-center space-y-1 flex-1 ${currentView === 'Learn' ? 'text-indigo-600' : 'text-zinc-400'}`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Learn</span>
          </button>
          <button 
            onClick={() => setCurrentView('Lab')}
            className={`flex flex-col items-center justify-center space-y-1 flex-1 ${currentView === 'Lab' ? 'text-indigo-600' : 'text-zinc-400'}`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.691.34a6 6 0 01-3.86.517l-2.387-.477a2 2 0 00-1.022.547l-1.162 1.162a2 2 0 00.518 3.256l1.373.549a12.022 12.022 0 009.682 0l1.373-.549a2 2 0 00.518-3.256l-1.162-1.162zM12 11V3m0 0l-3 3m3-3l3 3" /></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Lab</span>
          </button>
          <button 
            onClick={handleLogout}
            className={`flex flex-col items-center justify-center space-y-1 flex-1 text-zinc-400`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Exit</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;
