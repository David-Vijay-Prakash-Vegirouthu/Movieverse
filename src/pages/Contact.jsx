import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Footer from "../components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bookingId: "",
    category: "Ticket & Seat Assistance",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Support ticket created! Our 24/7 Concierge will reach out shortly.");
      setFormData({
        name: "",
        email: "",
        bookingId: "",
        category: "Ticket & Seat Assistance",
        message: "",
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col justify-between">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
        {/* Breadcrumb / Back Link */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#E50914] hover:text-[#B20710] transition-colors uppercase tracking-wider"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Movies</span>
          </Link>
        </div>

        {/* Header */}
        <div className="border-b border-[#E5E5EA] pb-6 mb-8">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2.5 h-6 bg-[#D4AF37] rounded-full" />
            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1A1E] tracking-tight">
              24/7 Concierge Support
            </h1>
          </div>
          <p className="text-xs text-[#6B6B75] mt-1 ml-5">
            Premium assistance for movie reservations, venue inquiries, and digital passes across Hyderabad.
          </p>
        </div>

        {/* Demonstration Disclaimer Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 mb-8 text-sm leading-relaxed">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-bold">Demonstration Helpdesk Interface</p>
              <p className="text-xs mt-1 text-amber-800">
                This is a mock concierge contact portal built for demonstration purposes. Submissions simulate live support response alerts.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details & Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-[#F8F8FA] border border-[#E5E5EA] rounded-3xl p-6 space-y-4">
              <h2 className="text-sm font-black uppercase tracking-wider text-[#1A1A1E]">
                Concierge Helpdesk
              </h2>
              <div className="space-y-3 text-xs text-[#3F3F46]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-red-50 text-[#E50914] flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A1E]">Hyderabad Support Desk</p>
                    <p className="text-[#6B6B75] mt-0.5">+91 (040) 800-MOVIE</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-[#D4AF37] flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A1E]">Concierge Email</p>
                    <p className="text-[#6B6B75] mt-0.5">concierge@movieverse.internal</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A1E]">Operating Hours</p>
                    <p className="text-[#6B6B75] mt-0.5">24 Hours / 7 Days a Week</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1A1E] text-white rounded-3xl p-6 space-y-2.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37]">
                Quick Assistance
              </span>
              <h3 className="text-base font-bold">Have an urgent booking question?</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Check your active passes and booking confirmation details directly in your profile.
              </p>
              <div className="pt-2">
                <Link
                  to="/my-bookings"
                  className="inline-block text-xs font-bold text-[#D4AF37] hover:underline"
                >
                  Go to My Bookings →
                </Link>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-2 bg-[#F8F8FA] border border-[#E5E5EA] rounded-3xl p-6 sm:p-8">
            <h2 className="text-lg font-black text-[#1A1A1E] mb-1">Send a Message</h2>
            <p className="text-xs text-[#6B6B75] mb-6">
              Fill out the details below and a concierge specialist will assist you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1A1A1E] mb-1">
                    Your Name <span className="text-[#E50914]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5EA] bg-white text-sm text-[#1A1A1E] focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1A1A1E] mb-1">
                    Email Address <span className="text-[#E50914]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. rahul@example.com"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5EA] bg-white text-sm text-[#1A1A1E] focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1A1A1E] mb-1">
                    Booking ID <span className="text-[#6B6B75] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="bookingId"
                    value={formData.bookingId}
                    onChange={handleChange}
                    placeholder="e.g. MV-20260830-492"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5EA] bg-white text-sm text-[#1A1A1E] focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1A1A1E] mb-1">
                    Inquiry Topic
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5EA] bg-white text-sm text-[#1A1A1E] focus:outline-none focus:border-[#E50914] transition-colors"
                  >
                    <option value="Ticket & Seat Assistance">Ticket & Seat Assistance</option>
                    <option value="Cancellation & Refunds">Cancellation & Refunds</option>
                    <option value="Cinema Venue Questions">Cinema Venue Questions</option>
                    <option value="Corporate / Bulk Bookings">Corporate / Bulk Bookings</option>
                    <option value="Other Inquiries">Other Inquiries</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A1E] mb-1">
                  Message / Details <span className="text-[#E50914]">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can our concierge help you today?"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5E5EA] bg-white text-sm text-[#1A1A1E] focus:outline-none focus:border-[#E50914] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full sm:w-auto py-3 px-8 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-red-900/20"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Concierge Request</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
