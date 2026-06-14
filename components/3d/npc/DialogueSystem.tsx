'use client';
import React, { useState } from 'react';
import { DialogueNode } from '@/hooks/npcDialogues';

export default function DialogueSystem({
  dialogue,
  onSubmit,
  onStartListening,
  listening,
}: {
  dialogue: DialogueNode;
  onSubmit: (message: string) => void;
  onClose?: () => void;
  onStartListening: () => void;
  listening: boolean;
  onOptionClick?: (text: string) => void;
}) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = () => {
    if (inputValue.trim() === '') return;
    onSubmit(inputValue.trim());
    setInputValue('');
  };

  return (
    // التموضع الثابت في الزاوية العلوية اليسرى (كما في التصميم القديم تماماً)
    <div
      className="fixed top-4 left-4 z-1050 w-[320px] sm:w-95 pointer-events-auto"
      dir="ltr"
    >
      <div className="bg-[#1e1e24] text-gray-100 rounded-xl shadow-2xl p-5 border border-gray-700/50 backdrop-blur-md">
        
        {/* نص الحوار */}
        <p className="text-base font-medium mb-4 leading-relaxed">
          {dialogue.message}
        </p>

        {/* حقل الإدخال */}
        <input
          type="text"
          className="w-full bg-gray-700/50 text-white placeholder-gray-400 border border-gray-600 rounded-lg px-4 py-2.5 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="Message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSubmit();
          }}
        />

        {/* الأزرار */}
        <div className="flex flex-col gap-2">
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors active:scale-[0.98]"
            onClick={handleSubmit}
          >
            Send
          </button>

          <button
            className={`w-full font-semibold py-2.5 rounded-lg transition-colors active:scale-[0.98] ${
              listening
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-gray-600 hover:bg-gray-700 text-gray-100'
            }`}
            onClick={onStartListening}
          >
            {listening ? 'Stop Listening...' : 'Talk'}
          </button>
        </div>
      </div>
    </div>
  );
}