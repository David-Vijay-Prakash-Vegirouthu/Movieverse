import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { movies } from "../data/movies";
import { theatres } from "../data/theatres";
import { useBooking } from "../context/BookingContext";
import MovieCard from "../components/MovieCard";
import GenreFilter from "../components/GenreFilter";
import LanguageFilter from "../components/LanguageFilter";
import { SkeletonGrid } from "../components/Skeleton";
import EmptyState from "../components/EmptyState";
import Footer from "../components/Footer";
import TrailerModal from "../components/TrailerModal";

const HERO_MOVIE_IDS = [1, 2, 5, 11, 14]; // Featured blockbuster IDs (Animal, RRR, Salaar, Spider-Man, Interstellar)

export default function Home({ searchQuery, setSearchQuery }) {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, dispatch } = useBooking();
  const selectedCity = state.selectedCity || "Hyderabad";
  const isCityAvailable = selectedCity === "Hyderabad";

  const theatreParam = searchParams.get("theatre");
  const formatParam = searchParams.get("format");

  const [activeGenre, setActiveGenre] = useState("All");
  const [activeLanguage, setActiveLanguage] = useState("All");
  const [loading, setLoading] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);
  const [trailerModalMovie, setTrailerModalMovie] = useState(null);
  const carouselRef = useRef(null);

  const activeTheatre = useMemo(() => {
    if (!theatreParam) return null;
    return theatres.find((t) => t.id === Number(theatreParam));
  }, [theatreParam]);

  // Handle hash scrolling (e.g., #now-showing or #trending)
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    }
  }, [location.hash, location.search]);

  // Simulate fast loading skeleton
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance hero carousel every 6s
  useEffect(() => {
    if (searchQuery) return;
    const interval = setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_MOVIE_IDS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [searchQuery]);

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      const matchSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchGenre = activeGenre === "All" || m.genre.includes(activeGenre);
      const matchLang = activeLanguage === "All" || m.language === activeLanguage;
      const matchTheatre = !activeTheatre || (m.theatreIds && m.theatreIds.includes(activeTheatre.id));
      const matchFormat =
        !formatParam ||
        (m.formats &&
          (formatParam === "premium"
            ? m.formats.includes("IMAX") || m.formats.includes("3D") || m.formats.includes("4DX")
            : m.formats.some((f) => f.toLowerCase() === formatParam.toLowerCase())));
      return matchSearch && matchGenre && matchLang && matchTheatre && matchFormat;
    });
  }, [searchQuery, activeGenre, activeLanguage, activeTheatre, formatParam]);

  // Top trending / recommended movies (rating >= 7.8)
  const trendingMovies = useMemo(() => {
    return movies.filter((m) => m.rating >= 7.8);
  }, []);

  const heroMovie = movies.find((m) => m.id === HERO_MOVIE_IDS[heroIndex]) || movies[0];

  const clearTheatreFilter = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("theatre");
    setSearchParams(newParams);
  };

  const clearFormatFilter = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("format");
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setActiveGenre("All");
    setActiveLanguage("All");
    setSearchQuery("");
    setSearchParams({});
  };

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const offset = direction === "left" ? -340 : 340;
      carouselRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const nextHero = () => {
    setHeroIndex((i) => (i + 1) % HERO_MOVIE_IDS.length);
  };

  const prevHero = () => {
    setHeroIndex((i) => (i - 1 + HERO_MOVIE_IDS.length) % HERO_MOVIE_IDS.length);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
      {/* Hero Spotlight Section — Blurred-Poster Ambient Background (Spotify/Apple Music Style) */}
      {!searchQuery && (
        <section className="relative w-full overflow-hidden bg-[#0B0B0F] min-h-[520px] sm:min-h-[440px] sm:max-h-[600px] sm:aspect-[16/9]">
          {heroMovie && (
            <div key={heroMovie.id} className="absolute inset-0 animate-fade-in">

              {/* ── Layer 1: Blurred ambient background (poster scaled & blurred) ── */}
              <img
                src={heroMovie.poster}
                alt=""
                aria-hidden="true"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ transform: "scale(1.25)", filter: "blur(40px)", opacity: 0.65 }}
                onError={(e) => { e.currentTarget.style.opacity = "0"; }}
              />

              {/* ── Layer 2: Dark gradient overlay for text contrast ── */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />

              {/* ── Layer 3: Sharp foreground content ── */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 w-full flex flex-col sm:flex-row items-center sm:items-start md:items-center gap-4 sm:gap-8 justify-between">

                  {/* Sharp poster thumbnail (visible & scaled on all screen sizes) */}
                  <div
                    className="flex-shrink-0 w-28 xs:w-32 sm:w-56 md:w-64 lg:w-72 aspect-[2/3] rounded-2xl overflow-hidden border-[2.5px] sm:border-[3px] border-white/25 relative z-10 shadow-2xl"
                    style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.7), 0 2px 12px rgba(0,0,0,0.5)" }}
                  >
                    <img
                      src={heroMovie.poster}
                      alt={heroMovie.title}
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        if (heroMovie.posterFallback && e.currentTarget.src !== heroMovie.posterFallback) {
                          e.currentTarget.src = heroMovie.posterFallback;
                        }
                      }}
                    />
                  </div>

                  {/* Movie Info & CTAs */}
                  <div className="flex-1 min-w-0 text-white relative z-10 text-center sm:text-left">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2.5 sm:mb-3">
                      <span className="badge bg-gradient-to-r from-[#E50914] to-[#B20710] text-white font-black px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] shadow-sm">
                        ★ Spotlight Premiere
                      </span>
                      <span className="badge bg-white/20 backdrop-blur-md text-white border border-white/20 text-[10px] sm:text-[11px] font-bold">
                        {heroMovie.language}
                      </span>
                      <span className="badge bg-[#D4AF37] text-[#1A1A1E] font-black text-[10px] sm:text-[11px] shadow-sm">
                        ★ {heroMovie.rating.toFixed(1)} / 10
                      </span>
                      <span className="text-xs text-neutral-300 font-medium hidden sm:inline">
                        {heroMovie.duration} • {heroMovie.year}
                      </span>
                    </div>

                    <h1 className="fluid-hero-title font-black text-white leading-tight tracking-tight drop-shadow-lg">
                      {heroMovie.title}
                    </h1>

                    <p className="text-neutral-200 text-xs sm:text-sm mt-2.5 line-clamp-2 leading-relaxed max-w-xl hidden sm:block">
                      {heroMovie.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 mt-4 sm:mt-5">
                      <Link
                        to={`/movie/${heroMovie.id}`}
                        id={`hero-book-now-${heroMovie.id}`}
                        className="btn-primary text-xs sm:text-sm py-2 sm:py-3 px-5 sm:px-7 rounded-xl flex items-center gap-2 shadow-lg shadow-red-900/40"
                      >
                        <span>Book Tickets</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>

                      <button
                        type="button"
                        onClick={() => setTrailerModalMovie(heroMovie)}
                        id={`hero-trailer-btn-${heroMovie.id}`}
                        className="px-4 sm:px-5 py-2 sm:py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs sm:text-sm font-bold border border-white/25 transition-all flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
                      >
                        <svg className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <span>Watch Trailer</span>
                      </button>
                    </div>
                  </div>

                  {/* Slide Navigation & Indicators */}
                  <div className="hidden md:flex flex-col items-end gap-3 flex-shrink-0 relative z-10">
                    <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/10 shadow-lg">
                      <button
                        onClick={prevHero}
                        className="w-7 h-7 rounded-lg hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                        aria-label="Previous Slide"
                      >
                        ‹
                      </button>

                      <div className="flex items-center gap-1.5 px-2">
                        {HERO_MOVIE_IDS.map((id, i) => (
                          <button
                            key={id}
                            onClick={() => setHeroIndex(i)}
                            aria-label={`Slide ${i + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              i === heroIndex ? "w-6 bg-[#E50914]" : "w-2 bg-white/40 hover:bg-white"
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        onClick={nextHero}
                        className="w-7 h-7 rounded-lg hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                        aria-label="Next Slide"
                      >
                        ›
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Main Container */}
      <main id="now-showing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full flex-1">
        {/* City Not Available Notice Banner */}
        {!isCityAvailable && (
          <div
            id="city-unavailable-home-banner"
            className="mb-8 p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-[#FFFDF8] via-[#FFF9EE] to-[#FFF4DE] border-2 border-[#F0D5A8] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in"
          >
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#1A1A1E] to-[#2E2E38] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] flex-shrink-0 shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-black text-[#1A1A1E]">
                    Movieverse hasn't launched in {selectedCity} yet
                  </p>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200/70 text-amber-900 border border-amber-300">
                    Coming Soon
                  </span>
                </div>
                <p className="text-xs text-[#5C5C66] mt-0.5 font-medium">
                  We're currently live only in <strong className="text-[#1A1A1E]">Hyderabad</strong> — stay tuned! You can still browse and search all movies below.
                </p>
              </div>
            </div>

            <button
              id="home-switch-to-hyderabad-btn"
              onClick={() => dispatch({ type: "SET_CITY", payload: "Hyderabad" })}
              className="btn-primary text-xs sm:text-sm py-2.5 px-5 rounded-xl flex items-center justify-center gap-2 flex-shrink-0 shadow-md shadow-red-900/20"
            >
              <span>Switch to Hyderabad</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        {/* Active search or active cinema/format banner */}
        {searchQuery && (
          <div className="mb-6 p-4 rounded-2xl bg-[#F8F8FA] border border-[#E5E5EA] shadow-xs flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-2 text-sm text-[#1A1A1E]">
              <svg className="w-4 h-4 text-[#E50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>
                Search results for <strong className="text-[#1A1A1E]">"{searchQuery}"</strong> ({filteredMovies.length} found)
              </span>
            </div>
            <button
              onClick={() => setSearchQuery("")}
              className="text-xs font-bold text-[#E50914] hover:text-[#B20710] hover:underline px-2 py-1 rounded-lg"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Active Cinema Filter Banner */}
        {activeTheatre && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50/80 border border-amber-200 shadow-xs flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-2.5 text-sm text-amber-950">
              <div className="w-7 h-7 rounded-lg bg-amber-100 border border-amber-300 text-[#D4AF37] flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <span>
                Showing movies & showtimes screening at <strong className="font-black text-[#1A1A1E]">{activeTheatre.name}</strong> ({filteredMovies.length} found)
              </span>
            </div>
            <button
              onClick={clearTheatreFilter}
              className="text-xs font-bold text-[#E50914] hover:text-[#B20710] hover:underline px-3 py-1.5 rounded-xl border border-red-200 bg-white/80 transition-colors"
            >
              Show All Cinemas
            </button>
          </div>
        )}

        {/* Active Format Filter Banner */}
        {formatParam && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50/80 border border-red-200 shadow-xs flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-2.5 text-sm text-red-950">
              <span className="badge bg-[#E50914] text-white text-[11px] font-black uppercase">
                {formatParam === "premium" ? "IMAX & 3D" : formatParam.toUpperCase()}
              </span>
              <span>
                Showing movies available in <strong className="font-black text-[#1A1A1E]">{formatParam === "premium" ? "IMAX & 3D Formats" : formatParam.toUpperCase()}</strong> ({filteredMovies.length} found)
              </span>
            </div>
            <button
              onClick={clearFormatFilter}
              className="text-xs font-bold text-[#E50914] hover:text-[#B20710] hover:underline px-3 py-1.5 rounded-xl border border-red-200 bg-white/80 transition-colors"
            >
              Clear Format Filter
            </button>
          </div>
        )}

        {/* Filter Bar: Genre & Language */}
        <div className="bg-[#F8F8FA] rounded-3xl border border-[#E5E5EA] shadow-xs p-4 sm:p-5 mb-10 space-y-4">
          <GenreFilter activeGenre={activeGenre} onSelect={setActiveGenre} />
          <div className="border-t border-[#E5E5EA] pt-3.5">
            <LanguageFilter activeLanguage={activeLanguage} onSelect={setActiveLanguage} />
          </div>
        </div>

        {/* Horizontal Snap Carousel Section (Top Recommended & Trending) */}
        {!searchQuery && activeGenre === "All" && activeLanguage === "All" && !theatreParam && !formatParam && (
          <section id="trending" className="mb-14">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-6 bg-gradient-to-b from-[#E50914] to-[#B20710] rounded-full" />
                  <h2 className="fluid-h2 font-black text-[#1A1A1E] tracking-tight">
                    Top Recommended & Trending
                  </h2>
                </div>
                <p className="text-xs text-[#6B6B75] mt-1 ml-4.5">
                  High-rated blockbusters & audience favorites
                </p>
              </div>

              {/* Carousel Navigation Arrow Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scrollCarousel("left")}
                  className="w-9 h-9 rounded-xl border border-[#E5E5EA] bg-white hover:bg-[#F8F8FA] hover:border-[#E50914] flex items-center justify-center text-[#1A1A1E] transition-all shadow-xs"
                  aria-label="Scroll left"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => scrollCarousel("right")}
                  className="w-9 h-9 rounded-xl border border-[#E5E5EA] bg-white hover:bg-[#F8F8FA] hover:border-[#E50914] flex items-center justify-center text-[#1A1A1E] transition-all shadow-xs"
                  aria-label="Scroll right"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Horizontal Snap-Scroll Container */}
            <div
              ref={carouselRef}
              className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-carousel scrollbar-thin scroll-smooth"
            >
              {trendingMovies.map((movie) => (
                <div key={movie.id} className="w-44 sm:w-52 md:w-56 flex-shrink-0">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Main Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-6 bg-[#D4AF37] rounded-full" />
              <h2 className="fluid-h2 font-black text-[#1A1A1E] tracking-tight">
                {searchQuery ? "Search Results" : activeTheatre ? `Now Showing at ${activeTheatre.name}` : formatParam ? `Movies in ${formatParam === "premium" ? "IMAX & 3D" : formatParam.toUpperCase()}` : "Now Showing in Cinemas"}
              </h2>
            </div>
            <p className="text-xs text-[#6B6B75] mt-1 ml-4.5">
              Showing {filteredMovies.length} movie{filteredMovies.length !== 1 ? "s" : ""}
            </p>
          </div>

          {(activeGenre !== "All" || activeLanguage !== "All" || searchQuery || theatreParam || formatParam) && (
            <button
              onClick={clearFilters}
              className="text-xs font-bold text-[#E50914] hover:text-[#B20710] hover:underline px-3 py-1.5 rounded-xl border border-red-200 bg-red-50/50 transition-colors"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Movie Grid Layout */}
        {loading ? (
          <SkeletonGrid count={10} />
        ) : filteredMovies.length === 0 ? (
          <EmptyState
            title="No movies found"
            description={`We couldn't find any movies matching "${searchQuery || activeGenre || activeLanguage}".`}
            actionLabel="View All Movies"
            onAction={clearFilters}
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* Trailer Unavailable Modal */}
      <TrailerModal
        isOpen={!!trailerModalMovie}
        movie={trailerModalMovie}
        onClose={() => setTrailerModalMovie(null)}
      />
    </div>
  );
}
