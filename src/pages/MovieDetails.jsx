import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { movies } from "../data/movies";
import { theatres } from "../data/theatres";
import { useBooking } from "../context/BookingContext";
import { getUpcomingDates, getShowtimeAvailability } from "../utils/seatAvailability";
import EmptyState from "../components/EmptyState";
import CityUnavailableState from "../components/CityUnavailableState";
import Footer from "../components/Footer";
import TrailerModal from "../components/TrailerModal";

const FALLBACK_POSTER = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80";

/**
 * Returns true when the given showtime string (e.g. "09:30 AM", "01:15 PM")
 * has already passed relative to right now. Only meaningful when isToday=true.
 */
function isShowtimePassed(timeStr) {
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)?/i);
  if (!match) return false;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const ampm = (match[3] || "").toUpperCase();
  if (ampm === "PM" && hours < 12) hours += 12;
  if (ampm === "AM" && hours === 12) hours = 0;
  const now = new Date();
  const showMins = hours * 60 + minutes;
  const nowMins = now.getHours() * 60 + now.getMinutes();
  return showMins <= nowMins;
}

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useBooking();
  const selectedCity = state.selectedCity || "Hyderabad";
  const isCityAvailable = selectedCity === "Hyderabad";

  const [selectedTheatreId, setSelectedTheatreId] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [trailerModalOpen, setTrailerModalOpen] = useState(false);

  const dates = useMemo(() => getUpcomingDates(7), []);
  const [selectedDate, setSelectedDate] = useState(dates[0]);

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <EmptyState
            title="Movie not found"
            description="The movie you're looking for doesn't exist or may have been removed."
            actionLabel="Back to Home"
            onAction={() => navigate("/")}
          />
        </div>
        <Footer />
      </div>
    );
  }

  const movieTheatres = theatres.filter((t) => movie.theatreIds.includes(t.id));

  // When the user switches back to today's date, clear any previously-selected
  // showtime that has already passed so the proceed button stays correctly disabled.
  useEffect(() => {
    if (selectedDate.isToday && selectedShowtime && isShowtimePassed(selectedShowtime)) {
      setSelectedShowtime(null);
    }
  }, [selectedDate, selectedShowtime]);

  const handleProceed = () => {
    if (!selectedTheatreId || !selectedShowtime) return;
    const theatre = movieTheatres.find((t) => t.id === selectedTheatreId);
    dispatch({ type: "SET_MOVIE", payload: movie });
    dispatch({
      type: "SET_THEATRE_SHOWTIME",
      payload: { theatre, showtime: selectedShowtime, date: selectedDate },
    });
    navigate(`/movie/${id}/seats`);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      {/* ── Banner: Blurred-Poster Ambient Background (Spotify/Apple Music Style) ── */}
      <section className="relative w-full overflow-hidden bg-[#0B0B0F]" style={{ minHeight: "320px" }}>

        {/* ── Layer 1: Blurred ambient background (poster scaled & blurred) ── */}
        <img
          src={movie.poster}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: "scale(1.3)", filter: "blur(48px)", opacity: 0.6 }}
          onError={(e) => { e.currentTarget.style.opacity = "0"; }}
        />

        {/* ── Layer 2: Dark gradient overlays for text contrast ── */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />

        {/* ── Layer 3: Sharp foreground — back button, poster, title + meta ── */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 sm:pb-14">

          {/* Floating Back Button */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-black/50 hover:bg-black/70 backdrop-blur-md text-white text-xs font-bold border border-white/20 transition-colors shadow-lg mb-6 sm:mb-8"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Browse Movies</span>
          </button>

          {/* Poster + Title/Meta row */}
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-8 items-center sm:items-end">

            {/* Sharp poster */}
            <div className="w-36 sm:w-44 md:w-52 aspect-[2/3] flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/25 bg-[#1A1A1E] mx-auto sm:mx-0">
              <img
                src={movie.poster}
                alt={movie.title}
                loading="eager"
                onError={(e) => {
                  if (movie.posterFallback && e.currentTarget.src !== movie.posterFallback) {
                    e.currentTarget.src = movie.posterFallback;
                  } else {
                    e.currentTarget.src = FALLBACK_POSTER;
                  }
                }}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Title & Metadata */}
            <div className="flex-1 min-w-0 text-center sm:text-left pb-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                <span className="badge bg-[#D4AF37] text-[#1A1A1E] font-black px-3 py-1 shadow-sm">
                  ★ {movie.rating.toFixed(1)} / 10
                </span>
                <span className="badge bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold">
                  {movie.language}
                </span>
                <span className="badge bg-white/10 backdrop-blur-md text-white/80 border border-white/15">
                  {movie.duration}
                </span>
                <span className="badge bg-white/10 backdrop-blur-md text-white/80 border border-white/15">
                  {movie.year}
                </span>
              </div>

              <h1 className="fluid-h1 font-black text-white tracking-tight drop-shadow-lg leading-tight">
                {movie.title}
              </h1>

              {/* Genre chips */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mt-3">
                {movie.genre.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 bg-white/15 backdrop-blur-sm border border-white/20 text-white rounded-full text-xs font-bold"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Synopsis (desktop only in banner) */}
              <p className="text-neutral-300 text-sm mt-3 line-clamp-2 leading-relaxed max-w-xl hidden md:block">
                {movie.description}
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => setTrailerModalOpen(true)}
                  id={`trailer-link-banner-${movie.id}`}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs sm:text-sm font-bold border border-white/25 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                >
                  <svg className="w-4 h-4 fill-[#D4AF37]" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Watch Trailer</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10 pb-16">
        {/* Details & Cast grid (no header block — moved into banner above) */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {/* Left Column: Details & Cast */}
          <div className="lg:col-span-2 space-y-6">
            {/* Synopsis */}
            <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-6">
              <h2 className="text-lg font-black text-[#1A1A1E] mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#E50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>About the Movie</span>
              </h2>
              <p className="text-[#6B6B75] text-sm sm:text-base leading-relaxed">
                {movie.description}
              </p>
            </div>

            {/* Cast Members */}
            <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-6">
              <h2 className="text-lg font-black text-[#1A1A1E] mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#E50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Starring Cast</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {movie.cast.map((actor) => (
                  <div
                    key={actor}
                    className="flex items-center gap-2.5 bg-[#F8F8FA] border border-[#E5E5EA] rounded-xl p-2.5"
                  >
                    <div className="w-8 h-8 rounded-full bg-red-50 text-[#E50914] font-bold text-xs flex items-center justify-center flex-shrink-0 border border-red-200">
                      {actor.charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-[#1A1A1E] line-clamp-1">
                      {actor}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Available Formats */}
            <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-6">
              <h2 className="text-lg font-black text-[#1A1A1E] mb-3">Available Formats</h2>
              <div className="flex flex-wrap gap-2">
                {movie.formats.map((format) => (
                  <span
                    key={format}
                    className="px-4 py-2 bg-[#F8F8FA] border-2 border-[#E5E5EA] rounded-xl text-xs sm:text-sm font-black text-[#1A1A1E]"
                  >
                    {format}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Trailer & Quick Action */}
          <div className="space-y-6">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setTrailerModalOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTrailerModalOpen(true);
                }
              }}
              id={`trailer-link-${movie.id}`}
              className="group block bg-[#0B0B0F] text-white rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden border border-[#27272A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#E50914] to-[#B20710] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200 shadow-lg shadow-red-900/40">
                <svg className="w-7 h-7 text-white fill-white ml-0.5" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <h3 className="font-black text-lg">Watch Official Trailer</h3>
              <p className="text-[#A1A1AA] text-xs mt-1">
                Opens HD trailer options
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] group-hover:text-[#F5D76E]">
                <span>Trailer info & search</span>
                <span>→</span>
              </div>
            </div>

            {/* Booking Helper Card */}
            <div className="bg-[#FDF6E9] border border-[#D4AF37]/40 rounded-3xl p-5 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E50914] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-black text-sm text-[#1A1A1E]">
                    {isCityAvailable ? "Instant Seat Selection" : `Ticketing in ${selectedCity}`}
                  </h4>
                  <p className="text-xs text-[#6B6B75] mt-1 leading-relaxed">
                    {isCityAvailable
                      ? "Select your preferred cinema and showtime below to view real-time seat availability."
                      : `Showtimes are currently live in Hyderabad. Switch city below to book tickets.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Theatre & Showtime Selection */}
        <section id="theatres-showtimes-section" className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-6 sm:p-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="fluid-h2 font-black text-[#1A1A1E] tracking-tight">
                  Select Theatre & Showtime
                </h2>
                <span className={`badge text-xs font-bold ${
                  isCityAvailable
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-800 border border-amber-200"
                }`}>
                  📍 {selectedCity} {isCityAvailable ? "• Live" : "• Coming Soon"}
                </span>
              </div>
              <p className="text-sm text-[#6B6B75] mt-1">
                {isCityAvailable
                  ? "Choose your preferred date and cinema hall to view real-time showtimes and seat availability."
                  : `Theatres & showtimes in ${selectedCity} are launching soon. Check out our Hyderabad screenings.`}
              </p>
            </div>
          </div>

          {!isCityAvailable ? (
            <CityUnavailableState
              cityName={selectedCity}
              onSwitchCity={(city) => dispatch({ type: "SET_CITY", payload: city })}
            />
          ) : (
            <>
              {/* ── 1. Date Selector Bar (Next 7 Dynamic Days) ── */}
              <div className="mb-8 p-4 sm:p-5 bg-[#F8F8FA] rounded-2xl border border-[#E5E5EA]">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-xs font-black uppercase tracking-wider text-[#1A1A1E] flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[#E50914]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
                    </svg>
                    <span>Select Show Date</span>
                  </span>
                  <span className="text-xs font-bold text-[#E50914]">
                    {selectedDate.fullDate}
                  </span>
                </div>

                <div className="flex gap-2.5 sm:gap-3 overflow-x-auto pb-2 pt-1 scrollbar-thin snap-carousel">
                  {dates.map((d) => {
                    const isDateActive = selectedDate.dateString === d.dateString;

                    return (
                      <button
                        key={d.dateString}
                        id={`date-tab-${d.dateString}`}
                        onClick={() => {
                          setSelectedDate(d);
                          setSelectedShowtime(null);
                        }}
                        className={`flex flex-col items-center justify-center min-w-[76px] sm:min-w-[86px] py-2.5 px-3 rounded-2xl border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                          isDateActive
                            ? "bg-gradient-to-br from-[#E50914] to-[#B20710] text-white border-[#E50914] shadow-md shadow-red-900/30 scale-105"
                            : "bg-white border-[#E5E5EA] text-[#1A1A1E] hover:border-[#E50914]/60 hover:bg-red-50/20"
                        }`}
                      >
                        <span className={`text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider ${isDateActive ? "text-white" : "text-[#6B6B75]"}`}>
                          {d.dayName}
                        </span>
                        <span className="text-lg sm:text-xl font-black mt-0.5 leading-none">
                          {d.dayOfMonth}
                        </span>
                        <span className={`text-[10px] font-bold mt-1 uppercase ${isDateActive ? "text-white/80" : "text-[#9A9AA2]"}`}>
                          {d.monthName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── 2. Showtime Availability Legend ── */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-medium text-[#6B6B75] mb-6 px-1">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#1A1A1E]">Seat Status:</span>
                <span className="flex items-center gap-1.5 font-bold text-[#1A1A1E]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                  <span>Available</span>
                </span>
                <span className="flex items-center gap-1.5 font-bold text-[#1A1A1E]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                  <span>Filling Fast</span>
                </span>
                <span className="flex items-center gap-1.5 font-bold text-[#9A9AA2]">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-400" />
                  <span>Sold Out (Disabled)</span>
                </span>
                {selectedDate.isToday && (
                  <span className="flex items-center gap-1.5 font-bold text-[#ADADB8]">
                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Show Ended</span>
                  </span>
                )}
              </div>

              {/* ── 3. Theatres & Color-Coded Showtimes ── */}
              <div className="space-y-4">
                {movieTheatres.map((theatre) => {
                  const isSelected = selectedTheatreId === theatre.id;

                  return (
                    <div
                      key={theatre.id}
                      className={`rounded-2xl border-2 transition-all duration-200 overflow-hidden ${
                        isSelected
                          ? "border-[#E50914] bg-red-50/20 shadow-md"
                          : "border-[#E5E5EA] bg-white hover:border-[#E50914]/40 hover:bg-[#F8F8FA]"
                      }`}
                    >
                      <div
                        className="p-5 sm:p-6 cursor-pointer"
                        onClick={() => {
                          setSelectedTheatreId(theatre.id);
                          setSelectedShowtime(null);
                        }}
                        id={`theatre-${theatre.id}`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-black text-[#1A1A1E] text-base sm:text-lg">
                                {theatre.name}
                              </h3>
                              {isSelected && (
                                <span className="badge bg-[#E50914] text-white text-[10px] font-bold">
                                  Selected
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#6B6B75] mt-1 flex items-center gap-1.5 font-medium">
                              <svg className="w-3.5 h-3.5 text-[#E50914] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                              </svg>
                              <span>{theatre.location}</span>
                            </p>
                          </div>

                          {/* Amenities Tags */}
                          <div className="flex flex-wrap gap-1.5">
                            {theatre.amenities.map((a) => (
                              <span
                                key={a}
                                className="text-[11px] font-bold px-2.5 py-1 bg-green-50 text-green-700 rounded-lg border border-green-200"
                              >
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Pricing Tiers Preview */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-4 pt-3.5 border-t border-[#E5E5EA] text-xs">
                          <span className="font-bold text-[#9A9AA2] uppercase tracking-wider text-[10px]">
                            Pricing:
                          </span>
                          {theatre.seatLayout.map((tier) => (
                            <span key={tier.tier} className="text-[#6B6B75] font-medium">
                              {tier.label.split(" (")[0]}:{" "}
                              <span className="font-black text-[#1A1A1E]">₹{tier.price}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Showtimes Pill Buttons with Availability Color-Coding */}
                      {isSelected && (
                        <div className="px-5 sm:px-6 pb-6 pt-2 bg-white border-t border-[#E5E5EA] animate-fade-in">
                          <p className="text-xs font-bold text-[#6B6B75] uppercase tracking-wider mb-3">
                            Available Showtimes for {selectedDate.displayDate}
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {theatre.showtimes.map((time) => {
                              const avail = getShowtimeAvailability(theatre, time, selectedDate.dateString);
                              const isSoldOut = avail.status === "sold_out";
                              const isFillingFast = avail.status === "filling_fast";
                              const isTimeSelected = selectedShowtime === time;
                              // Past-showtime check: only applies when today is selected
                              const isPastShow = selectedDate.isToday && isShowtimePassed(time);
                              // A past show overrides all other states
                              const isEffectivelyDisabled = isPastShow || isSoldOut;

                              return (
                                <button
                                  key={time}
                                  id={`showtime-${theatre.id}-${time.replace(/\s/g, "-")}`}
                                  disabled={isEffectivelyDisabled}
                                  onClick={() => {
                                    if (!isEffectivelyDisabled) setSelectedShowtime(time);
                                  }}
                                  className={`relative px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl border-2 transition-all duration-200 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                                    isPastShow
                                      ? "bg-[#F0F0F2] text-[#ADADB8] border-[#E0E0E5] cursor-not-allowed opacity-55 line-through decoration-[#ADADB8]"
                                      : isSoldOut
                                      ? "bg-[#F4F4F6] text-[#9A9AA2] border-[#E5E5EA] cursor-not-allowed opacity-60"
                                      : isTimeSelected
                                      ? "bg-[#E50914] text-white border-[#E50914] shadow-sm scale-105"
                                      : isFillingFast
                                      ? "bg-amber-50/40 text-[#1A1A1E] border-amber-300/80 hover:border-[#D4AF37] hover:bg-amber-100/50"
                                      : "bg-white text-[#1A1A1E] border-[#E5E5EA] hover:border-[#22C55E] hover:bg-green-50/30"
                                  }`}
                                  title={
                                    isPastShow
                                      ? "This show has already ended"
                                      : isSoldOut
                                      ? "Show is Sold Out"
                                      : `${avail.label} (${avail.availableSeats} of ${avail.totalSeats} seats open)`
                                  }
                                >
                                  {/* Indicator dot — hidden for past shows */}
                                  {!isPastShow && (
                                    <span
                                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                        isSoldOut
                                          ? "bg-neutral-400"
                                          : isTimeSelected
                                          ? "bg-white"
                                          : isFillingFast
                                          ? "bg-[#D4AF37]"
                                          : "bg-[#22C55E]"
                                      }`}
                                    />
                                  )}
                                  {isPastShow && (
                                    <svg className="w-3 h-3 text-[#ADADB8] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                  )}
                                  <span>{time}</span>
                                  {isPastShow ? (
                                    <span className="text-[10px] font-black uppercase text-[#ADADB8] bg-[#E8E8EC] px-1.5 py-0.5 rounded ml-0.5 no-underline">
                                      Show Ended
                                    </span>
                                  ) : isSoldOut ? (
                                    <span className="text-[10px] font-black uppercase text-[#E50914] bg-red-100/80 px-1.5 py-0.5 rounded ml-0.5">
                                      SOLD OUT
                                    </span>
                                  ) : isFillingFast && !isTimeSelected ? (
                                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded ml-0.5">
                                      Fast
                                    </span>
                                  ) : null}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Action Bar on selection */}
              <div className="mt-8 pt-6 border-t border-[#E5E5EA] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  {selectedTheatreId && selectedShowtime ? (
                    <p className="text-sm font-bold text-green-700 flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      <span>Ready to pick your seats!</span>
                    </p>
                  ) : (
                    <p className="text-xs text-[#9A9AA2] font-medium">
                      Please select a theatre and showtime above to continue.
                    </p>
                  )}
                </div>

                <button
                  id="proceed-to-seats-btn"
                  onClick={handleProceed}
                  disabled={!selectedTheatreId || !selectedShowtime}
                  className={`btn-primary px-8 py-3 text-sm sm:text-base font-bold rounded-xl transition-all duration-200 flex items-center gap-2 ${
                    !selectedTheatreId || !selectedShowtime
                      ? "opacity-40 cursor-not-allowed shadow-none"
                      : "shadow-md hover:shadow-lg"
                  }`}
                >
                  <span>Proceed to Seat Selection</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />

      {/* Trailer Unavailable Modal */}
      <TrailerModal
        isOpen={trailerModalOpen}
        movie={movie}
        onClose={() => setTrailerModalOpen(false)}
      />
    </div>
  );
}
