import React from "react";
import { useBooking } from "../context/BookingContext";

export default function CityUnavailableState({ cityName, onSwitchCity }) {
  const { dispatch } = useBooking();

  const handleSwitchToHyderabad = () => {
    if (onSwitchCity) {
      onSwitchCity("Hyderabad");
    } else {
      dispatch({ type: "SET_CITY", payload: "Hyderabad" });
    }
  };

  const currentCity = cityName || "this city";

  return (
    <div
      id="city-unavailable-card"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#FAF8F5] to-[#FFFFFF] border-2 border-[#EADFC9] p-7 sm:p-10 text-center animate-fade-in shadow-sm"
    >
      {/* Decorative ambient background accents */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#E50914]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center">
        {/* Friendly Graphic / Icon Illustration */}
        <div className="relative mb-6">
          {/* Animated radar glow ring */}
          <div className="absolute inset-0 rounded-3xl bg-[#D4AF37]/20 animate-ping opacity-40" />
          
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-[#1A1A1E] via-[#2A2A32] to-[#1A1A1E] border-2 border-[#D4AF37]/50 flex items-center justify-center shadow-xl shadow-amber-950/15">
            {/* Location Pin with Sparkle / Coming Soon symbol */}
            <div className="relative flex items-center justify-center">
              <svg
                className="w-10 h-10 sm:w-12 sm:h-12 text-[#D4AF37] drop-shadow"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              {/* Pulsing beacon dot */}
              <span className="absolute top-2 right-2 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E50914] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#E50914] border-2 border-white"></span>
              </span>
            </div>
          </div>
        </div>

        {/* Coming Soon Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-300 text-amber-900 text-xs font-black uppercase tracking-wider mb-3.5 shadow-2xs">
          <span>🚀 Coming Soon to {currentCity}</span>
        </div>

        {/* Primary Heading */}
        <h3 className="text-xl sm:text-2xl font-black text-[#1A1A1E] tracking-tight leading-snug mb-2.5">
          Movieverse hasn't launched in {currentCity} yet
        </h3>

        {/* Required Message Text */}
        <p className="text-sm sm:text-base text-[#575761] leading-relaxed mb-6 font-medium">
          We're currently live only in <strong className="text-[#1A1A1E] font-extrabold">Hyderabad</strong> — stay tuned as we expand to {currentCity} very soon!
        </p>

        {/* Switch to Hyderabad Button */}
        <button
          id="switch-to-hyderabad-btn"
          onClick={handleSwitchToHyderabad}
          className="btn-primary text-sm sm:text-base py-3 px-7 rounded-2xl flex items-center gap-2.5 shadow-lg shadow-red-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
        >
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <span>Switch to Hyderabad</span>
          <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        {/* Informative reassurance footnote */}
        <div className="mt-7 pt-5 border-t border-[#E5E5EA] w-full text-center">
          <p className="text-xs text-[#8A8A93] font-medium flex items-center justify-center gap-1.5 flex-wrap">
            <svg className="w-4 h-4 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>You can still browse movie synopsis, trailers, and cast details in {currentCity}.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
