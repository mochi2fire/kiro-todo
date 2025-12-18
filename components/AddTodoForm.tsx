'use client';

import { useState } from 'react';
import GhostIcon from './GhostIcon';

interface AddTodoFormProps {
  onAdd: (title: string, description: string) => void;
}

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title, description);
      setTitle('');
      setDescription('');
      setIsExpanded(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg ghost-shadow">
      <div className="flex items-center gap-3 mb-4">
        <GhostIcon size={40} />
        <h2 className="text-xl font-bold text-gray-800">新しいタスクを追加</h2>
      </div>
      
      <div className="space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          className="w-full p-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all bg-white text-gray-800 placeholder-gray-500"
          placeholder="タスクのタイトルを入力..."
          required
        />
        
        {isExpanded && (
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none transition-all bg-white text-gray-800 placeholder-gray-500"
            rows={3}
            placeholder="説明を入力（オプション）..."
          />
        )}
        
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-grow bg-gradient-to-r from-blue-400 to-purple-400 text-white py-2 px-4 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all transform hover:scale-105 font-medium"
          >
            追加
          </button>
          {isExpanded && (
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                setDescription('');
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              キャンセル
            </button>
          )}
        </div>
      </div>
    </form>
  );
}