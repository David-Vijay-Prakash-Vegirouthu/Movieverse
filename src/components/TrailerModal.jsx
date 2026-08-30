import React, { useEffect } from "react";

export default function TrailerModal({ isOpen, movie, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !movie) return null;

  const movieTitle = movie.title || "Movie";
  const searchQuery = encodeURIComponent(`${movieTitle} official trailer`);
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-modal-title"
    >
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md bg-[#1B1B22] border border-[#27272A] rounded-2xl p-6 sm:p-7 shadow-2xl shadow-black/80 z-10 transform transition-all animate-scale-in text-white">
        {/* Top Header with Close Button */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] flex-shrink-0 shadow-inner">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
              </svg>
            </div>
            <div>
              <h3
                id="trailer-modal-title"
                className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-1.5"
              >
                <span>Trailer Not Available</span>
              </h3>
              <p className="text-[11px] text-[#A1A1AA] font-semibold uppercase tracking-wider">
                In-App Streaming Notice
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            id="close-trailer-modal-btn"
            className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Informational Message */}
        <div className="bg-[#141419] border border-[#27272A] rounded-xl p-4 mb-5">
          <p className="text-sm text-[#D4D4D8] leading-relaxed">
            We don't have the official trailer for{" "}
            <span className="font-bold text-white underline decoration-[#E50914] decoration-2 underline-offset-2">
              {movieTitle}
            </span>{" "}
            available to stream directly here. You can search for{" "}
            <span className="text-[#F5D76E] font-medium">"{movieTitle} official trailer"</span> on YouTube to watch it.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href={youtubeSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="search-youtube-trailer-btn"
            className="w-full sm:flex-1 btn-gold py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-900/20 group"
          >
            <svg className="w-4 h-4 fill-current text-[#1A1A1E] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span>Search on YouTube</span>
            <svg className="w-3.5 h-3.5 ml-0.5 text-[#1A1A1E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>

          <button
            type="button"
            onClick={onClose}
            id="dismiss-trailer-modal-btn"
            className="w-full sm:w-auto px-5 py-2.5 sm:py-3 rounded-xl bg-[#23232B] hover:bg-[#2A2A35] text-[#D4D4D8] hover:text-white text-xs sm:text-sm font-bold border border-[#3F3F46] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
