
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  return (
    <div 
      className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-zinc-100 hover:border-indigo-100 transition-all hover:shadow-2xl hover:shadow-indigo-500/5"
      onClick={() => onClick(article)}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 glass rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-900 shadow-sm">
            {article.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-black leading-tight tracking-tight serif italic">
          {article.title}
        </h3>
        
        <p className="text-zinc-500 text-sm font-medium leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-3">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(article.author)}&background=random`} 
              alt={article.author} 
              className="w-6 h-6 rounded-full"
            />
            <span className="text-xs font-bold text-zinc-700">{article.author}</span>
          </div>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">{article.readTime}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
