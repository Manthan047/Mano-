
import React from 'react';
import { Category } from '../types';

interface CategorySelectorProps {
  categories: Category[];
  selectedCategory: Category | null;
  onSelect: (category: Category) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-5 py-2 text-xs font-black uppercase tracking-widest rounded-full transition-all whitespace-nowrap ${
            selectedCategory === cat 
            ? 'bg-zinc-900 text-white shadow-lg' 
            : 'bg-white text-zinc-500 border border-zinc-100 hover:bg-zinc-50'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategorySelector;
