'use client';

import { useState } from 'react';
import GhostIcon from './GhostIcon';
import { Todo } from '@/lib/db/schema';

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: number, updates: Partial<Todo>) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const handleSave = () => {
    onUpdate(todo.id, {
      title: editTitle,
      description: editDescription,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  const toggleCompleted = () => {
    onUpdate(todo.id, { completed: !todo.completed });
  };

  return (
    <div className={`p-4 rounded-lg ghost-shadow transition-all duration-300 ${
      todo.completed ? 'bg-gray-100 opacity-75' : 'bg-white'
    }`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-1">
          <GhostIcon size={32} isHappy={!todo.completed} />
        </div>
        
        <div className="flex-grow">
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full p-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white text-gray-800 placeholder-gray-500"
                placeholder="タスクのタイトル"
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full p-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none bg-white text-gray-800 placeholder-gray-500"
                rows={2}
                placeholder="説明（オプション）"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
                >
                  保存
                </button>
                <button
                  onClick={handleCancel}
                  className="px-3 py-1 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors text-sm"
                >
                  キャンセル
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h3 className={`font-medium ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className={`text-sm mt-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                  {todo.description}
                </p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={toggleCompleted}
                  className={`px-3 py-1 rounded-md text-sm transition-colors ${
                    todo.completed
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                >
                  {todo.completed ? '完了済み' : '完了'}
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-3 py-1 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 transition-colors text-sm"
                >
                  編集
                </button>
                <button
                  onClick={() => onDelete(todo.id)}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors text-sm"
                >
                  削除
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}