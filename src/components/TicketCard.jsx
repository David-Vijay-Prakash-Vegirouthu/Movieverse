import React from "react";
import { QRCodeSVG } from "qrcode.react";

const FALLBACK_POSTER = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80";

export default function TicketCard({ booking, forPrint = false }) {
  if (!booking) return null;
  const { movie, theatre, showtime, date, seats, totalAmount, id, bookedAt } = booking;

  // Format show date (from user's selected date) or fallback to bookedAt
  const showDateStr = date?.fullDate || date?.displayDate || (typeof date === "string" ? date : new Date(bookedAt).toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  }));

  // Real structured booking verification payload encoded into the QR code
  const qrPayload = JSON.stringify({
    ticketId: id,
    movie: movie?.title,
    theatre: theatre?.name,
    seats: seats?.map((s) => s.label).join(", "),
    showtime,
    date: showDateStr,
    amount: `₹${totalAmount}`,
    status: "CONFIRMED",
    issuer: "Movieverse",
  });

  return (
    <div
      id={forPrint ? "ticket-print-area" : undefined}
      className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-lg w-full border border-[#E5E5EA] relative print:border-neutral-900 print:shadow-none"
    >
      {/* Top Header Ribbon */}
      <div className="bg-gradient-to-r from-[#E50914] to-[#B20710] px-6 py-4 flex items-center justify-between text-white shadow-sm print:bg-neutral-900 print:text-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-xs">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-white/80">E-Ticket Pass</p>
            <p className="font-mono font-black text-sm tracking-wider">#{id}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full text-white font-bold text-xs border border-white/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse print:hidden" />
          <span>Confirmed</span>
        </div>
      </div>

      {/* Main Ticket Body */}
      <div className="p-6 flex gap-4 sm:gap-6 items-start bg-white">
        {/* Poster with strict 2/3 ratio */}
        <div className="w-24 sm:w-28 aspect-[2/3] rounded-2xl overflow-hidden shadow-md flex-shrink-0 bg-[#1A1A1E] border border-[#E5E5EA]">
          <img
            src={movie?.poster}
            alt={movie?.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_POSTER;
            }}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Ticket Details */}
        <div className="flex-1 min-w-0">
          <h3 className="font-black text-[#1A1A1E] text-lg leading-tight line-clamp-1">
            {movie?.title}
          </h3>
          <p className="text-[#6B6B75] text-xs mt-0.5 font-medium">
            {movie?.language} • {movie?.formats?.[0]}
          </p>

          <div className="mt-4 space-y-2 text-xs">
            <div className="flex items-start gap-2 text-[#1A1A1E]">
              <svg className="w-4 h-4 text-[#E50914] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              </svg>
              <span className="font-semibold line-clamp-1">{theatre?.name}</span>
            </div>

            {/* Date & Time Row with high visibility */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <div className="flex items-center gap-1 text-[#1A1A1E] font-bold">
                <svg className="w-3.5 h-3.5 text-[#E50914] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
                </svg>
                <span>Date: <span className="font-extrabold text-[#1A1A1E]">{showDateStr}</span></span>
              </div>
              <span className="text-[#9A9AA2] hidden sm:inline">•</span>
              <div className="flex items-center gap-1 text-[#E50914] font-bold">
                <svg className="w-3.5 h-3.5 text-[#E50914] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
                </svg>
                <span>Time: {showtime}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[#1A1A1E]">
              <svg className="w-4 h-4 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
              </svg>
              <span className="font-bold text-[#E50914]">
                Seats: {seats?.map((s) => s.label).join(", ")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Perforated Cutout Line */}
      <div className="relative flex items-center bg-white">
        <div className="absolute -left-3.5 w-7 h-7 rounded-full bg-[#F8F8FA] border border-[#E5E5EA] shadow-inner print:border-neutral-400" />
        <div className="w-full border-t-2 border-dashed border-[#E5E5EA] mx-6 print:border-neutral-400" />
        <div className="absolute -right-3.5 w-7 h-7 rounded-full bg-[#F8F8FA] border border-[#E5E5EA] shadow-inner print:border-neutral-400" />
      </div>

      {/* Ticket QR Footer with Real Dynamic Scannable QR Code */}
      <div className="p-6 bg-[#F8F8FA] flex items-center justify-between gap-4 print:bg-white">
        <div className="flex items-center gap-3">
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white p-2 rounded-2xl border-2 border-[#E5E5EA] shadow-xs flex items-center justify-center flex-shrink-0 print:border-neutral-900 print:shadow-none">
            <QRCodeSVG
              value={qrPayload}
              size={96}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#1A1A1E"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-[10px] font-bold text-[#9A9AA2] uppercase tracking-wider">Gate Access</p>
            <p className="text-xs font-bold text-[#1A1A1E] mt-0.5">Scan at Cinema Turnstile</p>
            <span className="inline-block mt-1 text-[10px] text-[#22C55E] font-bold bg-green-50 px-2 py-0.5 rounded-md border border-green-200 print:border-neutral-400">
              ✓ Scannable Pass
            </span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-[11px] font-bold text-[#9A9AA2] uppercase tracking-wider">
            Total Amount
          </p>
          <p className="text-2xl sm:text-3xl font-black text-[#1A1A1E] mt-0.5">
            ₹{totalAmount}
          </p>
          <p className="text-xs font-semibold text-[#22C55E] mt-0.5">
            ✓ Verified
          </p>
        </div>
      </div>
    </div>
  );
}
