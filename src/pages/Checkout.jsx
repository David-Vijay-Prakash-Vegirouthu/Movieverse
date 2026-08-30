import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

const FALLBACK_POSTER = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80";

export default function Checkout() {
  const { state, dispatch } = useBooking();
  const navigate = useNavigate();
  const { selectedMovie, selectedTheatre, selectedShowtime, selectedDate, selectedSeats, paymentMethod } = state;

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  if (!selectedMovie || !selectedTheatre || selectedSeats.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF]">
        <div className="text-center max-w-sm p-4">
          <p className="text-[#6B6B75] mb-4 text-sm font-medium">No booking in progress. Please start from home.</p>
          <button onClick={() => navigate("/")} className="btn-primary w-full">Go to Home</button>
        </div>
      </div>
    );
  }

  const totalAmount = selectedSeats.reduce((s, seat) => s + seat.price, 0);
  const convenienceFee = Math.round(totalAmount * 0.02);
  const grandTotal = totalAmount + convenienceFee;

  const validateCard = () => {
    const e = {};
    if (!cardName.trim()) e.cardName = "Name on card is required";
    if (cardNumber.replace(/\s/g, "").length !== 16) e.cardNumber = "Enter a valid 16-digit card number";
    if (!expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = "Use MM/YY format";
    if (cvv.length < 3) e.cvv = "CVV must be 3-4 digits";
    return e;
  };

  const validateUpi = () => {
    const e = {};
    if (!upiId.includes("@")) e.upiId = "Enter a valid UPI ID (e.g. name@okhdfcbank)";
    return e;
  };

  const handleConfirm = async () => {
    let e = {};
    if (paymentMethod === "card") e = validateCard();
    else e = validateUpi();

    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }

    setProcessing(true);
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 1400));
    dispatch({ type: "CONFIRM_BOOKING", payload: { totalAmount: grandTotal } });
    toast.success("🎬 Booking confirmed! Enjoy the movie!", {
      duration: 4000,
      style: { fontWeight: 700, borderRadius: "14px", background: "#1A1A1E", color: "#FFFFFF" },
    });
    setProcessing(false);
    navigate("/confirmation");
  };

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <h1 className="section-title text-2xl mb-6">Review & Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Left: Payment form */}
          <div className="md:col-span-3 space-y-5">
            {/* Payment method tabs */}
            <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-5 sm:p-6">
              <h2 className="font-black text-[#1A1A1E] text-base mb-4">Payment Method</h2>
              <div className="flex gap-2.5 sm:gap-3">
                {[
                  { value: "card", label: "💳 Card" },
                  { value: "upi", label: "📱 UPI" },
                  { value: "netbanking", label: "🏦 Net Banking" },
                ].map((method) => (
                  <label
                    key={method.value}
                    className={`flex-1 border-2 rounded-2xl p-3 text-center cursor-pointer transition-all duration-200 text-xs sm:text-sm font-bold ${
                      paymentMethod === method.value
                        ? "border-[#E50914] bg-red-50/50 text-[#E50914] shadow-xs"
                        : "border-[#E5E5EA] text-[#6B6B75] hover:border-[#E50914]/40 hover:bg-[#F8F8FA]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={paymentMethod === method.value}
                      onChange={() => {
                        dispatch({ type: "SET_PAYMENT_METHOD", payload: method.value });
                        setErrors({});
                      }}
                      className="sr-only"
                      id={`payment-${method.value}`}
                    />
                    {method.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Card Form */}
            {paymentMethod === "card" && (
              <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-5 sm:p-6 space-y-4 animate-fade-in">
                <div>
                  <label className="block text-xs font-bold text-[#6B6B75] mb-1">Name on Card</label>
                  <input
                    id="card-name-input"
                    className={`input-field ${errors.cardName ? "border-red-400" : ""}`}
                    placeholder="Full name as printed on card"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                  />
                  {errors.cardName && <p className="text-[#E50914] text-xs mt-1 font-semibold">{errors.cardName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B6B75] mb-1">Card Number</label>
                  <input
                    id="card-number-input"
                    className={`input-field font-mono tracking-widest ${errors.cardNumber ? "border-red-400" : ""}`}
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  />
                  {errors.cardNumber && <p className="text-[#E50914] text-xs mt-1 font-semibold">{errors.cardNumber}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#6B6B75] mb-1">Expiry</label>
                    <input
                      id="card-expiry-input"
                      className={`input-field ${errors.expiry ? "border-red-400" : ""}`}
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    />
                    {errors.expiry && <p className="text-[#E50914] text-xs mt-1 font-semibold">{errors.expiry}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#6B6B75] mb-1">CVV</label>
                    <input
                      id="card-cvv-input"
                      type="password"
                      className={`input-field ${errors.cvv ? "border-red-400" : ""}`}
                      placeholder="•••"
                      maxLength={4}
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                    />
                    {errors.cvv && <p className="text-[#E50914] text-xs mt-1 font-semibold">{errors.cvv}</p>}
                  </div>
                </div>
                <p className="text-xs text-[#9A9AA2] flex items-center gap-1 font-medium">
                  <svg className="w-3.5 h-3.5 text-[#22C55E]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  256-Bit Encrypted Secure Demo Gateway
                </p>
              </div>
            )}

            {/* UPI Form */}
            {paymentMethod === "upi" && (
              <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-5 sm:p-6 animate-fade-in">
                <label className="block text-xs font-bold text-[#6B6B75] mb-1">UPI ID / VPA</label>
                <input
                  id="upi-id-input"
                  className={`input-field ${errors.upiId ? "border-red-400" : ""}`}
                  placeholder="yourname@bank"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                {errors.upiId && <p className="text-[#E50914] text-xs mt-1 font-semibold">{errors.upiId}</p>}
                <p className="text-xs text-[#9A9AA2] mt-3 flex items-center gap-1 font-medium">
                  <svg className="w-3.5 h-3.5 text-[#22C55E]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Approve payment notification on your UPI app (GPay, PhonePe, Paytm).
                </p>
              </div>
            )}

            {/* Net Banking placeholder */}
            {paymentMethod === "netbanking" && (
              <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-6 animate-fade-in text-center">
                <p className="text-sm text-[#6B6B75]">
                  Net banking is currently in demo mode. Please switch to Card or UPI to complete booking.
                </p>
              </div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-3xl border border-[#E5E5EA] shadow-md p-5 sm:p-6 sticky top-24">
              <h2 className="font-black text-[#1A1A1E] text-base mb-4 pb-3 border-b border-[#E5E5EA]">
                Order Summary
              </h2>

              {/* Movie info */}
              <div className="flex gap-3 mb-4 pb-4 border-b border-[#E5E5EA]">
                <img
                  src={selectedMovie.poster}
                  alt={selectedMovie.title}
                  onError={(e) => { e.currentTarget.src = FALLBACK_POSTER; }}
                  className="w-14 h-20 object-cover object-top rounded-xl flex-shrink-0 border border-[#E5E5EA]"
                />
                <div>
                  <p className="font-black text-sm text-[#1A1A1E] leading-tight">{selectedMovie.title}</p>
                  <p className="text-xs text-[#6B6B75] mt-0.5">{selectedMovie.language} • {selectedMovie.formats?.[0]}</p>
                  <p className="text-xs text-[#1A1A1E] mt-1 font-semibold">{selectedTheatre.name}</p>
                  <p className="text-xs font-bold text-[#E50914] mt-0.5">
                    {selectedShowtime} • <span className="text-[#1A1A1E] font-semibold">{selectedDate?.displayDate || selectedDate?.fullDate || "Today"}</span>
                  </p>
                </div>
              </div>

              {/* Seats */}
              <div className="mb-4 pb-4 border-b border-[#E5E5EA]">
                <p className="text-xs font-bold text-[#9A9AA2] uppercase tracking-wider mb-2">Reserved Seats</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSeats.map((s) => (
                    <span key={s.key} className="badge bg-[#F8F8FA] text-[#1A1A1E] border border-[#E5E5EA] font-bold">
                      {s.label} (₹{s.price})
                    </span>
                  ))}
                </div>
              </div>

              {/* Price breakdown */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#6B6B75]">
                  <span>Subtotal ({selectedSeats.length} seats)</span>
                  <span className="font-semibold text-[#1A1A1E]">₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-[#6B6B75]">
                  <span>Convenience Fee (2%)</span>
                  <span className="font-semibold text-[#1A1A1E]">₹{convenienceFee}</span>
                </div>
                <div className="flex justify-between font-black text-[#1A1A1E] text-base pt-3 border-t border-[#E5E5EA]">
                  <span>Total Payable</span>
                  <span className="text-xl text-[#E50914] font-black">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button
                id="confirm-booking-btn"
                onClick={handleConfirm}
                disabled={processing || paymentMethod === "netbanking"}
                className={`btn-primary w-full mt-6 py-3 rounded-xl text-base flex items-center justify-center gap-2 ${
                  (processing || paymentMethod === "netbanking") ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {processing ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    <span>Securing Pass…</span>
                  </>
                ) : (
                  <span>Pay ₹{grandTotal.toLocaleString("en-IN")} & Book</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
