
import React, { useState } from 'react';
import { Category, ResearchNote, User, Comment } from '../types';

interface ResearchLabProps {
  currentUser: User;
}

const CATEGORIES: Category[] = ['Tech', 'Philosophy', 'Neuroscience', 'Psychology', 'AI', 'Science'];

const ResearchLab: React.FC<ResearchLabProps> = ({ currentUser }) => {
  const [notes, setNotes] = useState<ResearchNote[]>([
    {
      id: '1',
      author: 'Julian Thorne',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Julian',
      title: 'The Neural Basis of Synchronicity',
      content: 'I have been looking into how cortical oscillations might correlate with subjective experiences of coincidence. Does anyone have papers on theta-gamma coupling in the parietal lobe?',
      category: 'Neuroscience',
      likes: 12,
      timestamp: '2h ago',
      comments: [
        { id: 'c1', author: 'Dr. Sarah', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', text: 'Look into the work of Buzsáki, specifically Rhythms of the Brain.', timestamp: '1h ago' }
      ]
    }
  ]);

  const [isPosting, setIsPosting] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', category: CATEGORIES[0] });
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const note: ResearchNote = {
      id: Date.now().toString(),
      author: currentUser.name,
      avatar: currentUser.avatar,
      title: newNote.title,
      content: newNote.content,
      category: newNote.category,
      likes: 0,
      timestamp: 'Just now',
      comments: []
    };
    setNotes([note, ...notes]);
    setNewNote({ title: '', content: '', category: CATEGORIES[0] });
    setIsPosting(false);
  };

  const handleAddComment = (noteId: string) => {
    if (!commentText.trim()) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      author: currentUser.name,
      avatar: currentUser.avatar,
      text: commentText,
      timestamp: 'Just now'
    };

    setNotes(notes.map(n => n.id === noteId ? { ...n, comments: [...n.comments, newComment] } : n));
    setCommentText('');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-end justify-between">
        <div className="flex flex-col space-y-2">
          <h2 className="text-4xl font-extrabold tracking-tight">The Lab</h2>
          <p className="text-zinc-500 font-medium">Collaborative research and raw thoughts.</p>
        </div>
        <button 
          onClick={() => setIsPosting(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 active:scale-95 transition-all"
        >
          Initiate Research
        </button>
      </div>

      {isPosting && (
        <div className="bg-white p-6 rounded-[2rem] border-2 border-indigo-100 shadow-xl animate-in zoom-in-95 duration-300">
          <form onSubmit={handlePost} className="space-y-4">
            <input 
              required
              className="w-full bg-transparent text-xl font-bold serif outline-none placeholder:text-zinc-300" 
              placeholder="What are you investigating?"
              value={newNote.title}
              onChange={e => setNewNote({...newNote, title: e.target.value})}
            />
            <select 
              className="bg-zinc-100 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest outline-none border-none"
              value={newNote.category}
              onChange={e => setNewNote({...newNote, category: e.target.value as Category})}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea 
              required
              className="w-full bg-transparent min-h-[100px] outline-none placeholder:text-zinc-300 font-medium leading-relaxed" 
              placeholder="Share your hypothesis or findings..."
              value={newNote.content}
              onChange={e => setNewNote({...newNote, content: e.target.value})}
            />
            <div className="flex justify-end space-x-3">
              <button type="button" onClick={() => setIsPosting(false)} className="px-4 py-2 text-sm font-bold text-zinc-400">Cancel</button>
              <button type="submit" className="bg-zinc-900 text-white px-6 py-2 rounded-xl text-sm font-bold">Post Note</button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-6">
        {notes.map(note => (
          <div key={note.id} className="bg-white rounded-[2rem] border border-zinc-100 p-6 space-y-4 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img src={note.avatar} className="w-8 h-8 rounded-full" alt={note.author} />
                <div>
                  <p className="text-sm font-bold">{note.author}</p>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{note.timestamp}</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-zinc-50 text-[10px] font-black uppercase tracking-widest text-zinc-500 rounded-full">
                {note.category}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold serif italic leading-tight">{note.title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed whitespace-pre-line">{note.content}</p>
            </div>

            <div className="flex items-center space-x-6 pt-2">
              <button className="flex items-center space-x-2 text-zinc-400 hover:text-red-500 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                <span className="text-xs font-bold">{note.likes}</span>
              </button>
              <button 
                onClick={() => setActiveNoteId(activeNoteId === note.id ? null : note.id)}
                className="flex items-center space-x-2 text-zinc-400 hover:text-indigo-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                <span className="text-xs font-bold">{note.comments.length}</span>
              </button>
            </div>

            {activeNoteId === note.id && (
              <div className="pt-4 border-t border-zinc-50 space-y-4 animate-in slide-in-from-top-2 duration-300">
                <div className="space-y-4">
                  {note.comments.map(c => (
                    <div key={c.id} className="flex items-start space-x-3 bg-zinc-50/50 p-3 rounded-2xl">
                      <img src={c.avatar} className="w-6 h-6 rounded-full mt-0.5" alt={c.author} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-zinc-900">{c.author}</span>
                          <span className="text-[8px] font-bold text-zinc-300 uppercase">{c.timestamp}</span>
                        </div>
                        <p className="text-xs text-zinc-600 leading-normal">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    className="flex-1 bg-zinc-50 px-4 py-2 rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500/10" 
                    placeholder="Contribute to the research..."
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddComment(note.id)}
                  />
                  <button 
                    onClick={() => handleAddComment(note.id)}
                    className="p-2 bg-indigo-600 text-white rounded-xl shadow-md"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResearchLab;
