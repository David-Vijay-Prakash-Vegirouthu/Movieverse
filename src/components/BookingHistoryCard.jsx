import React from "react";
import { getBookingStatus } from "../utils/seatAvailability";

const FALLBACK_POSTER = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80";

export default function BookingHistoryCard({ booking, onCancel, onRemove }) {
  const { movie, theatre, showtime, date, seats, totalAmount, id, bookedAt, status: rawStatus, refundNote } = booking;
  const bookedDate = new Date(bookedAt);
  const bookedDateStr = bookedDate.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const bookedTimeStr = bookedDate.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  const showDateStr = date?.displayDate || date?.fullDate || (typeof date === "string" ? date : bookedDateStr);

  const { status, badgeLabel, badgeColor, canCancel, reason } = getBookingStatus(booking);
  const isCancelled = status === "Cancelled";
  const isCompleted = status === "Completed";
  const isUpcoming = status === "Upcoming";

  return (
    <div
      className={`card p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 group animate-fade-in border transition-all duration-200 ${
        isCancelled
          ? "border-red-200 bg-red-50/20 opacity-85"
          : isCompleted
          ? "border-[#E5E5EA] bg-[#F8F8FA]/70"
          : "border-[#E5E5EA] bg-white shadow-md hover:shadow-xl"
      }`}
      id={`booking-card-${id}`}
    >
      {/* Top Header Row on Mobile: Poster + Title */}
      <div className="flex gap-4 sm:gap-5 flex-1 min-w-0">
        {/* Poster Thumbnail with strict 2/3 ratio */}
        <div className="w-20 sm:w-24 aspect-[2/3] rounded-2xl overflow-hidden shadow-sm flex-shrink-0 bg-[#1A1A1E] border border-[#E5E5EA] relative">
          <img
            src={movie?.poster}
            alt={movie?.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_POSTER;
            }}
            className={`w-full h-full object-cover object-top ${isCancelled ? "grayscale" : ""}`}
          />
          {isCancelled && (
            <div className="absolute inset-0 bg-red-950/40 flex items-center justify-center p-1 text-center">
              <span className="text-[10px] font-black text-white uppercase bg-[#E50914] px-1.5 py-0.5 rounded">
                Cancelled
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className={`font-black text-sm sm:text-base leading-tight ${isCancelled ? "text-[#6B6B75] line-through" : "text-[#1A1A1E]"}`}>
                  {movie?.title}
                </h3>
                <p className="text-[#6B6B75] text-xs mt-0.5 font-medium">
                  {movie?.language} • {movie?.formats?.[0]}
                </p>
              </div>

              {/* Status Badge & Remove Top Button (Only for Completed/Cancelled) */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className={`badge ${badgeColor} text-[11px] font-bold`}>
                  {isUpcoming && <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />}
                  {isCancelled && <span>✕</span>}
                  {isCompleted && <span>●</span>}
                  <span>{badgeLabel}</span>
                </span>

                {/* Remove from history button — restricted to Completed or Cancelled bookings only */}
                {!isUpcoming && (
                  <button
                    onClick={() => onRemove(booking)}
                    id={`remove-booking-${id}`}
                    title="Remove from history"
                    className="p-1.5 rounded-lg text-[#9A9AA2] hover:text-[#E50914] hover:bg-red-50 transition-colors"
                    aria-label="Remove booking"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-1.5 text-xs text-[#6B6B75]">
              <p className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#E50914] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                </svg>
                <span className="font-bold text-[#1A1A1E] line-clamp-1">{theatre?.name}</span>
              </p>
              <p className="flex items-center gap-1.5 text-[#6B6B75]">
                <svg className="w-3.5 h-3.5 text-[#E50914] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
                </svg>
                <span>
                  Show: <strong className="text-[#1A1A1E] font-bold">{showDateStr}</strong> • <strong className="text-[#E50914] font-bold">{showtime}</strong>
                </span>
              </p>
              <p className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
                </svg>
                <span className={`font-black ${isCancelled ? "text-[#9A9AA2] line-through" : "text-[#E50914]"}`}>
                  Seats: {seats?.map((s) => s.label).join(", ")}
                </span>
              </p>
              <p className="flex items-center gap-1.5 text-[#9A9AA2] text-[11px]">
                <svg className="w-3.5 h-3.5 text-[#9A9AA2] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
                </svg>
                <span>Booked on {bookedDateStr} at {bookedTimeStr}</span>
              </p>
            </div>

            {/* Cancelled simulated refund note */}
            {isCancelled && (
              <div className="mt-2.5 p-2 rounded-xl bg-red-50 border border-red-200 text-xs text-[#E50914] font-medium flex items-center gap-1.5">
                <span>💰</span>
                <span>{refundNote || `Refund of ₹${totalAmount} processed to original payment method.`}</span>
              </div>
            )}
          </div>

          {/* Bottom Card Footer: Amount + Cancellation Action */}
          <div className="mt-4 pt-3 border-t border-[#E5E5EA] flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[10px] text-[#9A9AA2] font-bold uppercase tracking-wider">
                {isCancelled ? "Refunded Amount" : "Amount Paid"}
              </span>
              <p className={`text-base font-black ${isCancelled ? "text-[#6B6B75] line-through" : "text-[#1A1A1E]"}`}>
                ₹{totalAmount}
              </p>
            </div>

            {/* Actions: Cancel button or reason */}
            <div className="flex items-center gap-2">
              {isUpcoming && canCancel && (
                <button
                  onClick={() => onCancel(booking)}
                  id={`cancel-btn-${id}`}
                  className="px-3.5 py-1.5 rounded-xl border-2 border-[#E50914] bg-white text-[#E50914] hover:bg-[#E50914] hover:text-white font-bold text-xs transition-all duration-200 active:scale-95 shadow-xs"
                >
                  Cancel Booking
                </button>
              )}

              {isUpcoming && !canCancel && (
                <div className="relative group/tooltip">
                  <button
                    disabled
                    className="px-3.5 py-1.5 rounded-xl border border-[#E5E5EA] bg-[#F4F4F6] text-[#9A9AA2] font-bold text-xs cursor-not-allowed opacity-80"
                  >
                    Cancel Booking
                  </button>
                  <div className="absolute bottom-full right-0 mb-2 hidden group-hover/tooltip:block z-30 w-60 p-2.5 bg-[#1A1A1E] text-white text-[11px] font-medium rounded-xl shadow-xl leading-tight border border-white/10">
                    <p className="text-amber-300 font-bold mb-0.5">⚠️ Cancellation Unavailable</p>
                    <p className="text-neutral-300">{reason}</p>
                  </div>
                </div>
              )}

              <span className="text-xs text-[#1A1A1E] font-mono font-bold bg-[#F8F8FA] px-2.5 py-1 rounded-lg border border-[#E5E5EA]">
                #{id}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

