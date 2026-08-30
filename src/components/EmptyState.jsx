import React from "react";

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-fade-in">
      <div className="w-20 h-20 bg-[#F8F8FA] border border-[#E5E5EA] rounded-full flex items-center justify-center mb-5 shadow-xs">
        <svg className="w-10 h-10 text-[#9A9AA2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
        </svg>
      </div>
      <h3 className="text-lg font-black text-[#1A1A1E]">{title}</h3>
      <p className="text-sm text-[#6B6B75] mt-1 max-w-xs font-medium">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 btn-primary text-sm py-2.5 px-6"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
