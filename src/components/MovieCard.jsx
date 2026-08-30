import React from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

const DEFAULT_FALLBACK = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80";

const ratingColor = (r) => {
  if (r >= 8) return "bg-green-50 text-green-700 border-green-200";
  if (r >= 7.0) return "bg-amber-50 text-amber-800 border-amber-200";
  return "bg-neutral-50 text-neutral-800 border-[#E5E5EA]";
};

export default function MovieCard({ movie, className = "" }) {
  const navigate = useNavigate();
  const { dispatch } = useBooking();

  const handleBookNow = () => {
    dispatch({ type: "SET_MOVIE", payload: movie });
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div
      className={`card group flex flex-col overflow-hidden bg-white hover:border-[#E50914]/40 transition-all duration-300 ${className}`}
      id={`movie-card-${movie.id}`}
    >
      {/* Poster with strict 2/3 Aspect Ratio, object-cover, object-top, lazy load & hover zoom */}
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-[#1A1A1E] cursor-pointer" onClick={handleBookNow}>
        <img
          src={movie.poster}
          alt={`${movie.title} poster`}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300 ease-out"
          onError={(e) => {
            if (movie.posterFallback && e.currentTarget.src !== movie.posterFallback) {
              e.currentTarget.src = movie.posterFallback;
            } else {
              e.currentTarget.src = DEFAULT_FALLBACK;
            }
          }}
        />

        {/* Rating badge */}
        <div className={`absolute top-2.5 right-2.5 badge border ${ratingColor(movie.rating)} shadow-sm backdrop-blur-sm`}>
          <svg className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
          <span className="font-black">{movie.rating.toFixed(1)}</span>
        </div>

        {/* Language badge */}
        <div className="absolute top-2.5 left-2.5 badge bg-white/95 text-[#1A1A1E] border border-[#E5E5EA] shadow-sm backdrop-blur-sm font-bold">
          {movie.language}
        </div>

        {/* Overlay preview on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 text-white pointer-events-none">
          <p className="text-xs font-medium line-clamp-3 text-neutral-100 leading-snug">{movie.description}</p>
          <div className="mt-2 text-[11px] text-[#D4AF37] font-bold flex items-center gap-1">
            <span>View details & showtimes</span>
            <span>→</span>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4 gap-2">
        <h3
          className="font-black text-[#1A1A1E] text-sm sm:text-base leading-tight line-clamp-1 group-hover:text-[#E50914] transition-colors cursor-pointer"
          onClick={handleBookNow}
          title={movie.title}
        >
          {movie.title}
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-[#6B6B75]">
          <span>{movie.duration}</span>
          <span>•</span>
          <span>{movie.year}</span>
        </div>

        {/* Genre tags */}
        <div className="flex flex-wrap gap-1">
          {movie.genre.slice(0, 2).map((g) => (
            <span key={g} className="text-[11px] font-semibold px-2 py-0.5 bg-[#F8F8FA] text-[#6B6B75] rounded-md border border-[#E5E5EA]">
              {g}
            </span>
          ))}
          {movie.genre.length > 2 && (
            <span className="text-[10px] text-[#9A9AA2] font-semibold self-center">
              +{movie.genre.length - 2}
            </span>
          )}
        </div>

        {/* Formats */}
        <div className="flex flex-wrap gap-1 mt-auto pt-1.5">
          {movie.formats.map((f) => (
            <span key={f} className="text-[10px] font-bold px-1.5 py-0.5 border border-[#E5E5EA] text-[#6B6B75] bg-white rounded">
              {f}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <button
          id={`book-now-${movie.id}`}
          onClick={handleBookNow}
          className="mt-2 btn-primary w-full text-xs sm:text-sm py-2 sm:py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5"
        >
          <span>Book Tickets</span>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
