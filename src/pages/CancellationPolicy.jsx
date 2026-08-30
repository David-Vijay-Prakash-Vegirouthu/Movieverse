import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function CancellationPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col justify-between">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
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
            <span className="w-2.5 h-6 bg-[#E50914] rounded-full" />
            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1A1E] tracking-tight">
              Cancellation & Refund Policy
            </h1>
          </div>
          <p className="text-xs text-[#6B6B75] mt-1 ml-5">
            Last Updated: August 2026 • Movieverse Hyderabad Ticketing Platform
          </p>
        </div>

        {/* Demonstration Disclaimer Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 mb-8 text-sm leading-relaxed">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-bold">Academic & Demonstration Project Notice</p>
              <p className="text-xs mt-1 text-amber-800">
                This is a placeholder policy page for demonstration purposes. In this mock application, no financial transactions occur and tickets can be managed directly in the My Bookings section.
              </p>
            </div>
          </div>
        </div>

        {/* Policy Content Sections */}
        <div className="space-y-8 text-sm text-[#3F3F46] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">1. Cancellation Window</h2>
            <p>
              Ticket cancellations are permitted up to <strong>10 hours prior to the scheduled showtime</strong> for participating Hyderabad cinema partners. Once the 10-hour cutoff has passed, seat reservations are locked.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">2. Refund Processing & Method</h2>
            <p>
              For eligible cancellations, refunds are credited back to the original source of payment (UPI, Credit/Debit Card, or Net Banking) within 5 to 7 business days.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">3. Convenience Fees & Taxes</h2>
            <p>
              Convenience fees, internet handling charges, and applicable GST collected on behalf of payment gateways are non-refundable upon cancellation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">4. Show Cancellations by Cinema Partners</h2>
            <p>
              In the rare event of a technical disruption, weather emergency, or cinema show cancellation, 100% of the ticket value including fees is automatically refunded to the patron.
            </p>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 pt-8 border-t border-[#E5E5EA] flex items-center justify-between">
          <Link to="/my-bookings" className="btn-primary text-xs sm:text-sm py-3 px-6 rounded-xl">
            View My Bookings & Passes
          </Link>
          <Link to="/contact" className="text-xs font-bold text-[#6B6B75] hover:text-[#E50914] transition-colors">
            Contact Concierge Support →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
