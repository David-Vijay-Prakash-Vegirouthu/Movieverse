import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-6">
        <p className="text-8xl font-black text-[#E5E5EA]">404</p>
        <div className="w-16 h-16 bg-red-50 border border-red-200 rounded-full flex items-center justify-center mx-auto -mt-4 shadow-sm">
          <svg className="w-8 h-8 text-[#E50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
          </svg>
        </div>
      </div>
      <h1 className="text-2xl font-black text-[#1A1A1E] mb-2">Page Not Found</h1>
      <p className="text-[#6B6B75] text-sm max-w-sm mb-6 font-medium">
        Looks like this scene was cut from the final edit. The page you're looking for doesn't exist.
      </p>
      <Link to="/" id="back-home-404-btn" className="btn-primary px-8 py-3">
        Back to Home
      </Link>
    </div>
  );
}
