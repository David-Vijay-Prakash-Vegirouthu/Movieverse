import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import TicketCard from "../components/TicketCard";
import Footer from "../components/Footer";

export default function Confirmation() {
  const { state } = useBooking();
  const navigate = useNavigate();
  const booking = state.latestBooking;

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFFFFF] gap-4">
        <p className="text-[#6B6B75]">No booking found. Please book a ticket first.</p>
        <button onClick={() => navigate("/")} className="btn-primary">Go to Home</button>
      </div>
    );
  }

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Success banner */}
        <div className="text-center mb-8 no-print animate-slide-up">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 border border-green-200 shadow-sm">
            <svg className="w-8 h-8 text-[#22C55E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A1E]">Booking Confirmed!</h1>
          <p className="text-[#6B6B75] text-sm mt-1.5 font-medium">
            Your e-ticket pass has been generated with a scannable verification QR code.
          </p>
        </div>

        {/* Ticket with real QR code */}
        <div className="flex justify-center mb-8 animate-slide-up">
          <TicketCard booking={booking} forPrint={true} />
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center no-print animate-fade-in">
          <button
            id="print-ticket-btn"
            onClick={handlePrint}
            className="btn-outline flex items-center justify-center gap-2 px-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print Ticket</span>
          </button>

          <Link
            to="/my-bookings"
            id="view-bookings-btn"
            className="btn-primary flex items-center justify-center gap-2 px-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span>My Bookings</span>
          </Link>

          <Link
            to="/"
            id="book-another-btn"
            className="px-6 py-2.5 text-sm font-bold text-[#6B6B75] hover:text-[#1A1A1E] border border-[#E5E5EA] bg-white rounded-xl hover:bg-[#F8F8FA] transition-colors flex items-center justify-center shadow-2xs"
          >
            Book Another Movie
          </Link>
        </div>

        {/* Booking ID note */}
        <p className="text-center text-xs text-[#9A9AA2] mt-6 no-print font-medium">
          Booking ID: <span className="font-mono font-bold text-[#1A1A1E]">#{booking.id}</span>
        </p>
      </main>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
