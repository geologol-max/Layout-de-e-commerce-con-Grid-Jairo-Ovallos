
import React from 'react';
import { Category } from '../types';

interface SidebarProps {
  categories: Category[];
}

const Sidebar: React.FC<SidebarProps> = ({ categories }) => {
  return (
    <aside className="p-6 flex flex-col gap-6 h-full bg-white">
      <h2 className="font-extrabold text-violet-900 border-b-2 border-cyan-500 pb-2 uppercase text-xs tracking-widest">
        Categorías
      </h2>
      <ul className="flex flex-col gap-3">
        {categories.map((cat) => (
          <li 
            key={cat.id} 
            className="text-sm font-medium text-gray-700 cursor-pointer hover:text-cyan-500 transition-colors flex justify-between items-center group"
          >
            <span>{cat.name}</span>
            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full group-hover:bg-cyan-100 group-hover:text-cyan-600 transition-colors">
              {cat.count}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
