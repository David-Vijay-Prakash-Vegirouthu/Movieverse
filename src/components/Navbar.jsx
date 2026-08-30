import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

export const CITIES = ["Hyderabad", "Bengaluru", "Mumbai", "Chennai", "Delhi", "Pune"];

export default function Navbar({ searchQuery, setSearchQuery }) {
  const { state, dispatch } = useBooking();
  const selectedCity = state.selectedCity || "Hyderabad";
  const [cityOpen, setCityOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleCitySelect = (city) => {
    dispatch({ type: "SET_CITY", payload: city });
    setCityOpen(false);
  };

  // Close mobile drawer on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    if (window.location.pathname !== "/") navigate("/");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 sm:h-18 gap-3 sm:gap-6 justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 flex-shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-xl p-1"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-[#E50914] to-[#B20710] rounded-xl flex items-center justify-center shadow-md shadow-red-900/40 group-hover:scale-105 transition-transform duration-200">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
                </svg>
              </div>
              <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Movie<span className="text-[#E50914]">verse</span>
              </span>
            </Link>

            {/* City Selector (Tablet & Desktop) */}
            <div className="hidden sm:block relative flex-shrink-0">
              <button
                onClick={() => setCityOpen((o) => !o)}
                className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#F5D76E] transition-colors px-3.5 py-2 rounded-xl hover:bg-[#1B1B22] border border-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] bg-[#141419]"
                id="city-selector-btn"
                aria-label="Select City"
              >
                <svg className="w-4 h-4 text-[#D4AF37] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>{selectedCity}</span>
                {selectedCity !== "Hyderabad" && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Soon
                  </span>
                )}
                <svg
                  className={`w-3.5 h-3.5 text-[#71717A] transition-transform duration-200 ${cityOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {cityOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-60 bg-[#1B1B22] backdrop-blur-md border border-[#27272A] rounded-2xl shadow-xl shadow-black/50 overflow-hidden z-50 animate-fade-in p-1.5">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider border-b border-white/5 mb-1">
                    Select Location
                  </div>
                  {CITIES.map((city) => {
                    const isSelected = city === selectedCity;
                    const isLive = city === "Hyderabad";

                    return (
                      <button
                        key={city}
                        id={`city-option-${city.toLowerCase()}`}
                        onClick={() => handleCitySelect(city)}
                        className={`w-full text-left px-3.5 py-2.5 text-sm rounded-xl transition-colors font-medium flex items-center justify-between gap-2 ${
                          isSelected
                            ? "text-[#E50914] font-bold bg-[#E50914]/10"
                            : "text-white hover:bg-[#23232B]"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="truncate">{city}</span>
                          {isSelected && <span className="text-xs font-black">✓</span>}
                        </div>
                        {isLive ? (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex-shrink-0">
                            Live
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300/90 border border-amber-500/30 flex-shrink-0">
                            Coming Soon
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Live Search Input */}
            <div className="flex-1 max-w-md mx-2">
              <div className="relative">
                <svg
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  id="movie-search-input"
                  type="text"
                  placeholder="Search movies by title, language..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full pl-10 pr-9 py-2.5 text-sm border border-[#27272A] rounded-xl bg-[#18181D] text-white placeholder-[#71717A] focus:bg-[#1B1B22] focus:outline-none focus:ring-2 focus:ring-[#E50914] focus:border-transparent transition-all duration-200"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white p-0.5 rounded-full hover:bg-[#27272A]"
                    title="Clear search"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-3 flex-shrink-0">
              <Link
                to="/my-bookings"
                id="my-bookings-nav-link"
                className="text-sm font-bold text-white hover:text-[#F5D76E] px-4 py-2 rounded-xl hover:bg-[#1B1B22] transition-all duration-200 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
              >
                <svg className="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
                <span>My Bookings</span>
              </Link>
            </nav>

            {/* Mobile Menu Hamburger Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 rounded-xl border border-[#27272A] text-white hover:bg-[#1B1B22] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden animate-fade-in">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Menu */}
          <div className="fixed top-16 left-0 right-0 bg-[#0B0B0F] border-b border-[#27272A] shadow-2xl shadow-black/70 p-5 space-y-4 animate-slide-up">
            {/* City Selection */}
            <div>
              <p className="text-xs font-bold text-[#71717A] uppercase tracking-wider mb-2.5 flex items-center justify-between">
                <span>Select Location</span>
                <span className="text-[10px] text-amber-400">Hyderabad Live</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {CITIES.map((city) => {
                  const isSelected = city === selectedCity;
                  const isLive = city === "Hyderabad";

                  return (
                    <button
                      key={city}
                      id={`mobile-city-option-${city.toLowerCase()}`}
                      onClick={() => {
                        handleCitySelect(city);
                        setMobileMenuOpen(false);
                      }}
                      className={`text-xs py-2 px-3 rounded-xl border font-bold transition-colors flex items-center justify-between gap-1.5 ${
                        isSelected
                          ? "bg-[#E50914] text-white border-[#E50914] shadow-sm"
                          : "border-[#27272A] bg-[#1B1B22] text-white hover:bg-[#23232B]"
                      }`}
                    >
                      <span>{city}</span>
                      {isLive ? (
                        <span className={`text-[9px] px-1 py-0.2 rounded font-bold ${
                          isSelected ? "bg-white/20 text-white" : "bg-emerald-500/20 text-emerald-300"
                        }`}>
                          Live
                        </span>
                      ) : (
                        <span className={`text-[9px] px-1 py-0.2 rounded font-semibold ${
                          isSelected ? "bg-white/20 text-white" : "bg-amber-500/15 text-amber-300"
                        }`}>
                          Soon
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#27272A] pt-3">
              <Link
                to="/my-bookings"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#1B1B22] text-sm font-bold text-white hover:text-[#F5D76E] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#E50914]/10 flex items-center justify-center text-[#E50914]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                  </svg>
                </div>
                <span>View My Bookings</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
} 