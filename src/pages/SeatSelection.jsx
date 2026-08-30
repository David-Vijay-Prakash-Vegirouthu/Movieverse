import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { getDeterministicSeatLayout } from "../utils/seatAvailability";
import SeatMap from "../components/SeatMap";
import Footer from "../components/Footer";

const FALLBACK_POSTER = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80";

export default function SeatSelection() {
  const { state, dispatch } = useBooking();
  const navigate = useNavigate();
  const { selectedMovie, selectedTheatre, selectedShowtime, selectedDate, selectedSeats } = state;
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Safe redirect if context is missing or city is not Hyderabad
  if (!selectedMovie || !selectedTheatre || !selectedShowtime || state.selectedCity !== "Hyderabad") {
    const isNonHyderabad = state.selectedCity && state.selectedCity !== "Hyderabad";

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF] p-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-[#F8F8FA] rounded-full flex items-center justify-center mx-auto mb-4 text-[#9A9AA2] border border-[#E5E5EA]">
            <svg className="w-8 h-8 text-[#E50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-[#1A1A1E] mb-2">
            {isNonHyderabad ? `Booking Unavailable in ${state.selectedCity}` : "No Show Selected"}
          </h2>
          <p className="text-[#6B6B75] text-sm mb-6">
            {isNonHyderabad
              ? `Ticket booking has not launched in ${state.selectedCity} yet. We're currently live only in Hyderabad.`
              : "Please pick a movie and showtime first before choosing seats."}
          </p>
          <div className="space-y-2">
            {isNonHyderabad ? (
              <button
                onClick={() => {
                  dispatch({ type: "SET_CITY", payload: "Hyderabad" });
                  if (selectedMovie) navigate(`/movie/${selectedMovie.id}`);
                  else navigate("/");
                }}
                className="btn-primary w-full py-3"
              >
                Switch to Hyderabad
              </button>
            ) : (
              <button onClick={() => navigate("/")} className="btn-primary w-full py-3">
                Browse Movies
              </button>
            )}
            <button
              onClick={() => navigate(selectedMovie ? `/movie/${selectedMovie.id}` : "/")}
              className="w-full py-2 text-xs font-semibold text-[#6B6B75] hover:text-[#1A1A1E]"
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Generate deterministic booked-seat layout according to selected date & showtime
  const dynamicSeatLayout = useMemo(() => {
    return getDeterministicSeatLayout(selectedTheatre, selectedShowtime, selectedDate?.dateString);
  }, [selectedTheatre, selectedShowtime, selectedDate]);

  const handleToggle = (seat) => {
    dispatch({ type: "TOGGLE_SEAT", payload: seat });
  };

  const totalAmount = useMemo(() =>
    selectedSeats.reduce((sum, s) => sum + s.price, 0),
    [selectedSeats]
  );

  // Group selected seats visibly by tier
  const groupedSeatsByTier = useMemo(() => {
    const map = {};
    selectedSeats.forEach((seat) => {
      const tierName = seat.tier || "Standard";
      if (!map[tierName]) {
        map[tierName] = {
          tier: tierName,
          items: [],
          subtotal: 0,
        };
      }
      map[tierName].items.push(seat);
      map[tierName].subtotal += seat.price;
    });
    return Object.values(map);
  }, [selectedSeats]);

  const handleProceed = () => {
    if (selectedSeats.length === 0) return;
    navigate("/checkout");
  };

  const handleBack = () => {
    navigate(`/movie/${selectedMovie.id}`);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col pb-28 lg:pb-0">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full flex-1">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[#9A9AA2] mb-5 font-medium">
          <button onClick={() => navigate("/")} className="hover:text-[#E50914] transition-colors">
            Home
          </button>
          <span>/</span>
          <button onClick={handleBack} className="hover:text-[#E50914] transition-colors line-clamp-1">
            {selectedMovie.title}
          </button>
          <span>/</span>
          <span className="text-[#1A1A1E] font-semibold">Seat Selection</span>
        </nav>

        {/* Selected Movie & Hall Summary Banner */}
        <div className="bg-[#F8F8FA] rounded-3xl border border-[#E5E5EA] shadow-xs p-4 sm:p-5 mb-8 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center justify-between">
          <div className="flex items-center gap-4 min-w-0">
            {/* Poster Thumbnail with strict 2/3 ratio */}
            <div className="w-14 sm:w-16 aspect-[2/3] rounded-xl overflow-hidden shadow-md flex-shrink-0 bg-[#1A1A1E] border border-[#E5E5EA]">
              <img
                src={selectedMovie.poster}
                alt={selectedMovie.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_POSTER;
                }}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-black text-[#1A1A1E] text-base sm:text-xl line-clamp-1">
                {selectedMovie.title}
              </h1>
              <p className="text-[#6B6B75] text-xs mt-0.5 flex items-center gap-1.5 font-medium">
                <svg className="w-3.5 h-3.5 text-[#E50914] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                </svg>
                <span className="line-clamp-1">{selectedTheatre.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                <span className="badge bg-red-50 text-[#E50914] border border-red-200 text-[11px] font-bold">
                  {selectedShowtime}
                </span>
                <span className="badge bg-white text-[#1A1A1E] border border-[#E5E5EA] text-[11px] font-bold shadow-2xs">
                  📅 {selectedDate?.displayDate || selectedDate?.fullDate || "Today"}
                </span>
                <span className="text-xs text-[#6B6B75] hidden sm:inline">
                  {selectedMovie.language} • {selectedMovie.formats?.[0]}
                </span>
              </div>
            </div>
          </div>

          <div className="hidden sm:flex flex-col items-end text-right">
            <p className="text-[11px] font-bold text-[#9A9AA2] uppercase tracking-wider">
              Max 10 seats per booking
            </p>
            <p className="text-xs text-[#6B6B75] font-medium mt-0.5">Running Total</p>
            <p className="text-2xl font-black text-[#1A1A1E]">
              ₹{totalAmount.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Layout: Interactive Seat Grid + Desktop Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {/* Main Seat Map Area with Touch Action Manipulation */}
          <div
            className="lg:col-span-2 bg-[#F8F8FA] rounded-3xl border border-[#E5E5EA] shadow-md p-4 sm:p-7 overflow-hidden"
            style={{ touchAction: "manipulation" }}
          >
            {/* Mobile Scroll Hint Banner */}
            <div className="lg:hidden flex items-center justify-center gap-2 text-[11px] font-semibold text-[#6B6B75] bg-white border border-[#E5E5EA] rounded-xl py-2 px-3 mb-5 shadow-xs">
              <svg className="w-4 h-4 text-[#E50914] animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              <span>Scroll horizontally to browse Left & Right blocks</span>
            </div>

            <SeatMap
              seatLayout={dynamicSeatLayout}
              selectedSeats={selectedSeats}
              onToggle={handleToggle}
            />
          </div>

          {/* Desktop Right Panel: Selected Seats Breakdown Grouped by Tier with Remove Buttons */}
          <div className="hidden lg:block space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E5E5EA]">
                <div>
                  <h2 className="font-bold text-[#1A1A1E] text-base">Selected Seats</h2>
                  <p className="text-[11px] text-[#6B6B75] mt-0.5">
                    {selectedSeats.length > 0 ? `${selectedSeats.length} seat(s) selected` : "No seats picked yet"}
                  </p>
                </div>
                <span className="badge bg-[#F8F8FA] text-[#1A1A1E] border border-[#E5E5EA] text-xs font-extrabold">
                  {selectedSeats.length} / 10
                </span>
              </div>

              {selectedSeats.length === 0 ? (
                <div className="text-center py-8 px-2">
                  <div className="w-12 h-12 bg-[#F8F8FA] rounded-2xl flex items-center justify-center mx-auto mb-2.5 text-[#9A9AA2] border border-[#E5E5EA]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <p className="text-xs text-[#6B6B75] font-medium">
                    No seats selected. Tap on available seats in the map.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-72 overflow-y-auto pr-1 scrollbar-thin mb-4">
                  {/* Grouped Visibly by Tier */}
                  {groupedSeatsByTier.map((group) => (
                    <div
                      key={group.tier}
                      className="bg-[#F8F8FA] rounded-2xl p-3.5 border border-[#E5E5EA] space-y-2.5 animate-fade-in"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#1A1A1E] uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#E50914]" />
                          <span>{group.tier} Tier</span>
                        </span>
                        <span className="text-xs font-bold text-[#6B6B75]">
                          ₹{group.subtotal}
                        </span>
                      </div>

                      {/* Seat Chips with Remove Buttons */}
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((seat) => (
                          <div
                            key={seat.key}
                            className="inline-flex items-center gap-1.5 bg-white border border-[#E5E5EA] rounded-xl px-2.5 py-1 text-xs font-bold text-[#1A1A1E] shadow-2xs hover:border-[#E50914] transition-colors"
                          >
                            <span>{seat.label}</span>
                            <span className="text-[10px] text-[#9A9AA2] font-normal">₹{seat.price}</span>
                            <button
                              onClick={() => dispatch({ type: "TOGGLE_SEAT", payload: seat })}
                              className="w-4 h-4 rounded-full text-[#9A9AA2] hover:text-white hover:bg-[#E50914] flex items-center justify-center transition-all ml-0.5"
                              title={`Deselect ${seat.label}`}
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Price Breakdown */}
              {selectedSeats.length > 0 && (
                <div className="border-t border-[#E5E5EA] pt-3.5 mb-5 space-y-2">
                  <div className="flex justify-between text-xs text-[#6B6B75]">
                    <span>Base Fare ({selectedSeats.length} seats)</span>
                    <span className="font-bold text-[#1A1A1E]">₹{totalAmount}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-black text-[#1A1A1E] pt-2 border-t border-dashed border-[#E5E5EA]">
                    <span>Total Payable</span>
                    <span className="text-xl text-[#E50914] font-black">₹{totalAmount}</span>
                  </div>
                </div>
              )}

              {selectedSeats.length >= 10 && (
                <p className="text-[11px] text-amber-800 bg-amber-50 p-2 rounded-xl mb-3 font-semibold text-center border border-amber-200">
                  Maximum booking limit of 10 seats reached.
                </p>
              )}

              <button
                id="proceed-to-checkout-btn"
                onClick={handleProceed}
                disabled={selectedSeats.length === 0}
                className={`btn-primary w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 ${
                  selectedSeats.length === 0
                    ? "opacity-40 cursor-not-allowed shadow-none"
                    : "shadow-md hover:shadow-lg"
                }`}
              >
                <span>Proceed to Checkout</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <button
                onClick={handleBack}
                className="mt-2.5 w-full text-xs font-semibold text-[#9A9AA2] hover:text-[#1A1A1E] py-1.5 transition-colors"
              >
                ← Back to Movie Details
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* MOBILE STICKY BOTTOM SUMMARY BAR WITH LIVE SEAT LIST & EXPANDABLE DRAWER */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#E5E5EA] shadow-2xl animate-slide-up">
        {/* Mobile Expanded Drawer for Seat Management */}
        {mobileDrawerOpen && selectedSeats.length > 0 && (
          <div className="p-4 bg-[#F8F8FA] border-b border-[#E5E5EA] max-h-56 overflow-y-auto scrollbar-thin">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-[#1A1A1E]">Selected Seats Breakdown</span>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="text-xs font-semibold text-[#6B6B75] hover:text-[#1A1A1E]"
              >
                Hide ▲
              </button>
            </div>
            <div className="space-y-3">
              {groupedSeatsByTier.map((group) => (
                <div key={group.tier} className="bg-white p-2.5 rounded-xl border border-[#E5E5EA]">
                  <div className="flex justify-between text-[11px] font-bold text-[#1A1A1E] mb-1.5">
                    <span>{group.tier} Tier</span>
                    <span>₹{group.subtotal}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((seat) => (
                      <div
                        key={seat.key}
                        className="inline-flex items-center gap-1 bg-[#F8F8FA] border border-[#E5E5EA] rounded-lg px-2 py-0.5 text-xs font-bold text-[#1A1A1E]"
                      >
                        <span>{seat.label}</span>
                        <button
                          onClick={() => dispatch({ type: "TOGGLE_SEAT", payload: seat })}
                          className="w-3.5 h-3.5 rounded-full text-[#9A9AA2] hover:text-[#E50914] flex items-center justify-center font-bold"
                          title="Remove"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-3.5 sm:p-4 max-w-md mx-auto">
          {/* Live horizontal chip preview of selected seat labels */}
          {selectedSeats.length > 0 && !mobileDrawerOpen && (
            <div className="flex items-center justify-between mb-2 text-xs">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
                <span className="text-[#9A9AA2] text-[11px] font-semibold flex-shrink-0">Seats:</span>
                {selectedSeats.map((seat) => (
                  <span
                    key={seat.key}
                    className="inline-flex items-center gap-1 bg-[#F8F8FA] border border-[#E5E5EA] px-2 py-0.5 rounded-md text-[11px] font-bold text-[#1A1A1E] flex-shrink-0"
                  >
                    <span>{seat.label}</span>
                    <button
                      onClick={() => dispatch({ type: "TOGGLE_SEAT", payload: seat })}
                      className="text-[#9A9AA2] hover:text-[#E50914] ml-0.5"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
              <button
                onClick={() => setMobileDrawerOpen(true)}
                className="text-[11px] font-bold text-[#E50914] ml-2 flex-shrink-0 underline"
              >
                View
              </button>
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[#6B6B75] font-medium">
                  {selectedSeats.length > 0
                    ? `${selectedSeats.length} seat${selectedSeats.length !== 1 ? "s" : ""} selected`
                    : "No seats selected"}
                </span>
                {selectedSeats.length > 0 && (
                  <span className="text-[10px] bg-red-50 text-[#E50914] font-bold px-1.5 py-0.5 rounded border border-red-200">
                    Max 10
                  </span>
                )}
              </div>
              <p className="text-xl font-black text-[#1A1A1E] leading-tight">
                ₹{totalAmount.toLocaleString("en-IN")}
              </p>
            </div>

            <button
              onClick={handleProceed}
              disabled={selectedSeats.length === 0}
              className={`btn-primary py-2.5 px-6 rounded-xl font-bold text-sm flex items-center gap-2 ${
                selectedSeats.length === 0 ? "opacity-40 cursor-not-allowed shadow-none" : "shadow-md"
              }`}
            >
              <span>Proceed</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
