
import React, { useState, useEffect } from 'react';
import { Category, LearningPath, LearningStep } from '../types';
import { fetchLearningPath } from '../services/geminiService';
import CategorySelector from './CategorySelector';

const CATEGORIES: Category[] = ['Tech', 'Philosophy', 'Neuroscience', 'Psychology', 'AI', 'Science'];

const LearningPathView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES[0]);
  const [path, setPath] = useState<LearningPath | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState<LearningStep | null>(null);

  useEffect(() => {
    loadPath(selectedCategory);
  }, [selectedCategory]);

  const loadPath = async (cat: Category) => {
    setLoading(true);
    try {
      const data = await fetchLearningPath(cat);
      setPath(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      <div className="flex flex-col space-y-2">
        <h2 className="text-4xl font-extrabold tracking-tight">Pathways</h2>
        <p className="text-zinc-500 font-medium">Structured roadmaps to master any domain.</p>
      </div>

      <div className="sticky top-0 z-30 bg-zinc-50/95 py-2">
        <CategorySelector 
          categories={CATEGORIES} 
          selectedCategory={selectedCategory} 
          onSelect={setSelectedCategory} 
        />
      </div>

      {loading ? (
        <div className="space-y-4 pt-10">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-24 bg-white rounded-3xl animate-pulse border border-zinc-100"></div>
          ))}
        </div>
      ) : path ? (
        <div className="space-y-12 pb-20 pt-6">
          <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-200">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-70">The Mission</span>
            <h3 className="text-2xl font-bold serif italic mt-2 leading-tight">
              {path.objective}
            </h3>
          </div>

          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-600 before:via-zinc-200 before:to-transparent">
            {path.steps.map((step, index) => (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                {/* Dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-indigo-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-black text-xs">
                  {index + 1}
                </div>
                {/* Card */}
                <button
                  onClick={() => setActiveStep(step)}
                  className="text-left w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm transition-all hover:shadow-xl hover:border-indigo-100 hover:scale-[1.02] active:scale-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-black text-zinc-900 leading-snug group-hover:text-indigo-600 transition-colors">{step.title}</h4>
                    <span className="text-[10px] font-black uppercase tracking-tighter px-2 py-0.5 bg-zinc-100 rounded text-zinc-500">{step.level}</span>
                  </div>
                  <p className="text-sm text-zinc-500 font-medium leading-relaxed">{step.description}</p>
                  <div className="mt-4 flex items-center text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
                    <span>Unlock execution details</span>
                    <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 text-zinc-400">Unable to load pathway.</div>
      )}

      {/* Step Details Overlay */}
      {activeStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 md:px-6">
          <div 
            className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setActiveStep(null)}
          ></div>
          <div className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-300 flex flex-col max-h-[85dvh]">
            <div className="p-8 pb-4 flex items-center justify-between border-b border-zinc-50">
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded">
                  {activeStep.level}
                </span>
                <h3 className="text-2xl font-black serif italic leading-tight text-zinc-900">{activeStep.title}</h3>
              </div>
              <button 
                onClick={() => setActiveStep(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-50 hover:bg-zinc-100 text-zinc-400 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto no-scrollbar">
              <div className="space-y-8">
                <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100">
                  <p className="text-indigo-900 font-bold text-sm leading-relaxed">
                    {activeStep.description}
                  </p>
                </div>
                
                <div className="space-y-6">
                  <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-3">Strategic Overview</h4>
                    <p className="text-zinc-600 text-sm leading-relaxed font-medium">
                      {activeStep.details.overview}
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <section className="space-y-3">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Key Concepts</h4>
                      <ul className="space-y-2">
                        {activeStep.details.keyConcepts.map((concept, i) => (
                          <li key={i} className="flex items-center space-x-2 text-sm font-bold text-zinc-800">
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                            <span>{concept}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="space-y-3">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Recommended Resources</h4>
                      <ul className="space-y-2">
                        {activeStep.details.resources.map((res, i) => (
                          <li key={i} className="flex items-center space-x-2 text-sm font-bold text-zinc-800">
                            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <section className="bg-zinc-50 p-6 rounded-3xl space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Action Items</h4>
                    <div className="space-y-3">
                      {activeStep.details.actionItems.map((item, i) => (
                        <div key={i} className="flex items-start space-x-3">
                          <div className="w-5 h-5 rounded-md border-2 border-zinc-200 flex-shrink-0 mt-0.5"></div>
                          <p className="text-sm font-bold text-zinc-700">{item}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>

            <div className="p-8 pt-0 mt-auto">
              <button 
                onClick={() => setActiveStep(null)}
                className="w-full bg-zinc-950 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-zinc-200 active:scale-95 transition-all"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningPathView;
