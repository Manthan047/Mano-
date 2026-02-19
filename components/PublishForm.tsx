
import React, { useState } from 'react';
import { Article, Category, User } from '../types';

interface PublishFormProps {
  onCancel: () => void;
  onSubmit: (article: Article) => void;
  currentUser: User;
}

const CATEGORIES: Category[] = ['Tech', 'Philosophy', 'Neuroscience', 'Psychology', 'AI', 'Science'];

const PublishForm: React.FC<PublishFormProps> = ({ onCancel, onSubmit, currentUser }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: CATEGORIES[0],
    excerpt: '',
    content: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle: Article = {
      id: `published-${Date.now()}`,
      title: formData.title,
      category: formData.category,
      excerpt: formData.excerpt,
      content: formData.content,
      author: currentUser.name,
      authorTitle: 'Platform Expert',
      publishDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: `${Math.ceil(formData.content.length / 1000)} min`,
      imageUrl: `https://picsum.photos/seed/${Date.now()}/800/450`
    };
    onSubmit(newArticle);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-bold text-zinc-700">Article Title</label>
        <input 
          type="text" 
          required 
          className="w-full px-4 py-3 rounded-lg border border-zinc-200 focus:border-indigo-500 outline-none transition-all serif text-xl font-bold"
          placeholder="Enter a compelling title..."
          value={formData.title}
          onChange={e => setFormData({...formData, title: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-bold text-zinc-700">Category</label>
          <select 
            className="w-full px-4 py-3 rounded-lg border border-zinc-200 focus:border-indigo-500 outline-none appearance-none bg-white"
            value={formData.category}
            onChange={e => setFormData({...formData, category: e.target.value as Category})}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-bold text-zinc-700">Estimated Impact</label>
          <div className="px-4 py-3 rounded-lg border border-zinc-100 bg-zinc-50 text-zinc-400 text-sm">
             Verified Publisher Meta Data
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-bold text-zinc-700">Short Summary (Excerpt)</label>
        <textarea 
          required 
          rows={2}
          className="w-full px-4 py-3 rounded-lg border border-zinc-200 focus:border-indigo-500 outline-none transition-all resize-none"
          placeholder="Briefly describe what this article is about..."
          value={formData.excerpt}
          onChange={e => setFormData({...formData, excerpt: e.target.value})}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-bold text-zinc-700">Content</label>
        <textarea 
          required 
          rows={12}
          className="w-full px-4 py-3 rounded-lg border border-zinc-200 focus:border-indigo-500 outline-none transition-all serif leading-relaxed"
          placeholder="Start writing your masterpiece..."
          value={formData.content}
          onChange={e => setFormData({...formData, content: e.target.value})}
        />
      </div>

      <div className="flex items-center justify-end space-x-4 pt-4 border-t border-zinc-100">
        <button 
          type="button" 
          onClick={onCancel}
          className="px-6 py-2 text-zinc-500 font-medium hover:text-zinc-900 transition-colors"
        >
          Discard
        </button>
        <button 
          type="submit"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 active:scale-95 transition-all"
        >
          Publish Now
        </button>
      </div>
    </form>
  );
};

export default PublishForm;
