import React from 'react';

export default function AdModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleBackgroundClick = (e) => {
    if (e.target.id === 'modal-background') {
      onClose();
    }
  };

  return (
    <div
      id="modal-background"
      onClick={handleBackgroundClick}
      className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
    >
      <div
        className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full relative min-h-[300px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute cursor-pointer top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-3 text-blue-900 flex items-center gap-2">
          <span>🎉</span> Admissions Open 2025-26!
        </h2>
        <p className="text-gray-700 text-sm leading-relaxed mb-6">
          Admissions are now open for the four-year undergraduate programmes (FYUGP) at UIT Tholicode. Join a learning environment that blends knowledge with nature.
        </p>
        <div className="flex flex-col gap-2">
          <a
            href="https://admissions.keralauniversity.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center px-4 py-2.5 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900 transition-all shadow-md"
          >
            Apply via Kerala University
          </a>
          <button
            onClick={onClose}
            className="w-full text-center px-4 py-2 text-gray-500 rounded-xl text-sm font-medium hover:bg-gray-100 transition-all"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}
