import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { getBookingStatus } from "../utils/seatAvailability";
import BookingHistoryCard from "../components/BookingHistoryCard";
import EmptyState from "../components/EmptyState";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

export default function MyBookings() {
  const { state, dispatch } = useBooking();
  const { bookings } = state;

  const [bookingToCancel, setBookingToCancel] = useState(null);
  const [bookingToRemove, setBookingToRemove] = useState(null);
  const [showClearAllModal, setShowClearAllModal] = useState(false);

  // Filter only Completed or Cancelled bookings eligible for clearing (Upcoming are protected)
  const clearableBookings = useMemo(() => {
    return bookings.filter((b) => {
      const { status } = getBookingStatus(b);
      return status === "Completed" || status === "Cancelled";
    });
  }, [bookings]);

  const handleConfirmCancel = () => {
    if (!bookingToCancel) return;

    const refundMsg = `Refund of ₹${bookingToCancel.totalAmount} initiated to ${bookingToCancel.paymentMethod ? bookingToCancel.paymentMethod.toUpperCase() : "Account"}.`;

    dispatch({
      type: "CANCEL_BOOKING",
      payload: {
        bookingId: bookingToCancel.id,
        refundNote: refundMsg,
      },
    });

    toast.success(`🎬 Booking #${bookingToCancel.id} cancelled. Refund of ₹${bookingToCancel.totalAmount} processed!`, {
      duration: 4500,
      style: { fontWeight: 700, borderRadius: "14px", background: "#1A1A1E", color: "#FFFFFF" },
    });

    setBookingToCancel(null);
  };

  const handleConfirmRemove = () => {
    if (!bookingToRemove) return;

    dispatch({
      type: "REMOVE_BOOKING",
      payload: bookingToRemove.id,
    });

    toast.success(`Booking #${bookingToRemove.id} removed from history.`, {
      duration: 3500,
      style: { fontWeight: 700, borderRadius: "14px", background: "#1A1A1E", color: "#FFFFFF" },
    });

    setBookingToRemove(null);
  };

  const handleConfirmClearAll = () => {
    if (clearableBookings.length === 0) return;

    const idsToClear = clearableBookings.map((b) => b.id);
    dispatch({
      type: "CLEAR_INACTIVE_BOOKINGS",
      payload: idsToClear,
    });

    toast.success(`Cleared ${idsToClear.length} completed/cancelled booking${idsToClear.length !== 1 ? "s" : ""} from history.`, {
      duration: 4000,
      style: { fontWeight: 700, borderRadius: "14px", background: "#1A1A1E", color: "#FFFFFF" },
    });

    setShowClearAllModal(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="section-title text-2xl">My Bookings & Passes</h1>

              {/* Clear All — always visible; disabled when nothing is clearable */}
              <button
                id="clear-all-history-btn"
                onClick={() => clearableBookings.length > 0 && setShowClearAllModal(true)}
                disabled={clearableBookings.length === 0}
                title={
                  clearableBookings.length === 0
                    ? "No completed or cancelled bookings to clear"
                    : `Clear ${clearableBookings.length} completed/cancelled booking${clearableBookings.length !== 1 ? "s" : ""}`
                }
                className={`text-xs font-bold border px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 shadow-2xs ${
                  clearableBookings.length > 0
                    ? "text-[#E50914] hover:text-[#B20710] border-red-200 bg-red-50/60 hover:bg-red-100/80 cursor-pointer"
                    : "text-[#ADADB8] border-[#E5E5EA] bg-[#F8F8FA] cursor-not-allowed opacity-60"
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>
                  Clear All
                  {clearableBookings.length > 0 && (
                    <span className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#E50914] text-white text-[9px] font-black">
                      {clearableBookings.length}
                    </span>
                  )}
                </span>
              </button>
            </div>
            <p className="text-[#6B6B75] text-sm mt-0.5 font-medium">
              {bookings.length} booking{bookings.length !== 1 ? "s" : ""} found
            </p>
          </div>
          <Link to="/" id="browse-movies-link" className="btn-primary text-sm py-2 px-5 self-start sm:self-auto">
            Browse Movies
          </Link>
        </div>

        {bookings.length === 0 ? (
          <EmptyState
            title="No bookings yet"
            description="You haven't booked any tickets yet. Explore current blockbusters and reserve your cinema seats!"
            actionLabel="Browse Movies"
            onAction={() => (window.location.href = "/")}
          />
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <BookingHistoryCard
                key={booking.id}
                booking={booking}
                onCancel={(b) => setBookingToCancel(b)}
                onRemove={(b) => setBookingToRemove(b)}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Cancel Booking Confirmation Modal ── */}
      {bookingToCancel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setBookingToCancel(null)}
          />

          {/* Dialog Body */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-[#E5E5EA] z-10 animate-slide-up">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#E50914] flex items-center justify-center mb-4 border border-red-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>

            <h2 className="text-xl font-black text-[#1A1A1E] tracking-tight mb-2">
              Cancel Ticket Booking?
            </h2>

            <p className="text-[#6B6B75] text-sm leading-relaxed mb-4">
              Are you sure you want to cancel your booking for{" "}
              <strong className="text-[#1A1A1E]">
                {bookingToCancel.movie?.title}
              </strong>{" "}
              at <strong className="text-[#1A1A1E]">{bookingToCancel.theatre?.name}</strong>?
            </p>

            {/* Refund info callout */}
            <div className="bg-[#FDF6E9] border border-[#D4AF37]/50 rounded-2xl p-4 mb-5 text-xs">
              <p className="font-black text-[#1A1A1E] flex items-center gap-1.5 mb-1">
                <span>💰 Refund Summary</span>
              </p>
              <p className="text-[#6B6B75]">
                Full refund of <strong className="text-[#E50914] font-black">₹{bookingToCancel.totalAmount}</strong> will be processed to your{" "}
                <strong className="text-[#1A1A1E] uppercase">{bookingToCancel.paymentMethod || "Card"}</strong>.
              </p>
              <p className="text-[#9A9AA2] text-[11px] mt-1.5">
                Released seats ({bookingToCancel.seats?.map((s) => s.label).join(", ")}) will be made available for other moviegoers.
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setBookingToCancel(null)}
                className="px-4 py-2.5 rounded-xl border border-[#E5E5EA] text-[#6B6B75] hover:text-[#1A1A1E] hover:bg-[#F8F8FA] font-bold text-xs sm:text-sm transition-colors"
              >
                Keep Booking
              </button>
              <button
                id="confirm-cancel-modal-btn"
                onClick={handleConfirmCancel}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E50914] to-[#B20710] hover:from-[#F6121D] hover:to-[#E50914] text-white font-bold text-xs sm:text-sm shadow-md shadow-red-900/30 transition-all active:scale-95"
              >
                Yes, Cancel Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Remove from History Confirmation Modal ── */}
      {bookingToRemove && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setBookingToRemove(null)}
          />

          {/* Dialog Body */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-[#E5E5EA] z-10 animate-slide-up">
            <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-600 flex items-center justify-center mb-4 border border-neutral-200">
              <svg className="w-6 h-6 text-[#E50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>

            <h2 className="text-xl font-black text-[#1A1A1E] tracking-tight mb-2">
              Remove from History?
            </h2>

            <p className="text-[#6B6B75] text-sm leading-relaxed mb-6">
              Are you sure you want to permanently delete the booking pass for{" "}
              <strong className="text-[#1A1A1E]">{bookingToRemove.movie?.title}</strong> (Booking #{bookingToRemove.id}) from this device's history?
            </p>

            {/* Action buttons */}
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setBookingToRemove(null)}
                className="px-4 py-2.5 rounded-xl border border-[#E5E5EA] text-[#6B6B75] hover:text-[#1A1A1E] hover:bg-[#F8F8FA] font-bold text-xs sm:text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                id="confirm-remove-modal-btn"
                onClick={handleConfirmRemove}
                className="px-5 py-2.5 rounded-xl bg-[#1A1A1E] hover:bg-black text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
              >
                Remove Pass
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Clear All Inactive Bookings Confirmation Modal ── */}
      {showClearAllModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowClearAllModal(false)}
          />

          {/* Dialog Body */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-[#E5E5EA] z-10 animate-slide-up">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#D4AF37] flex items-center justify-center mb-4 border border-amber-200">
              <svg className="w-6 h-6 text-[#E50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>

            <h2 className="text-xl font-black text-[#1A1A1E] tracking-tight mb-2">
              Clear Inactive History?
            </h2>

            <p className="text-[#6B6B75] text-sm leading-relaxed mb-4">
              This will remove all completed and cancelled bookings ({clearableBookings.length}) from your history. <strong className="text-[#1A1A1E]">Upcoming active bookings will not be affected.</strong> Continue?
            </p>

            <div className="bg-[#F8F8FA] border border-[#E5E5EA] rounded-2xl p-3.5 mb-6 text-xs text-[#6B6B75]">
              <span className="font-bold text-[#1A1A1E]">Protected:</span> Any active upcoming tickets remain safe in your account.
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowClearAllModal(false)}
                className="px-4 py-2.5 rounded-xl border border-[#E5E5EA] text-[#6B6B75] hover:text-[#1A1A1E] hover:bg-[#F8F8FA] font-bold text-xs sm:text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                id="confirm-clear-all-modal-btn"
                onClick={handleConfirmClearAll}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E50914] to-[#B20710] hover:from-[#F6121D] hover:to-[#E50914] text-white font-bold text-xs sm:text-sm shadow-md shadow-red-900/30 transition-all active:scale-95"
              >
                Clear Inactive History
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

