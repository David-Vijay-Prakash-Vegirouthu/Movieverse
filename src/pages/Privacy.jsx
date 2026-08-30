import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function Privacy() {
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
              Privacy Policy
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
                This is a demonstration placeholder page created for academic and portfolio purposes. Movieverse operates client-side and does not collect or monetize personal user data.
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Content Sections */}
        <div className="space-y-8 text-sm text-[#3F3F46] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">1. Information Stored Locally</h2>
            <p>
              Movieverse saves your active booking sessions and simulated ticket passes directly within your browser's local storage (`localStorage`). This data never leaves your device.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">2. Simulated User Preferences</h2>
            <p>
              Preferences such as selected city (e.g., Hyderabad), genre filters, and movie bookmarks are processed in-memory and client-side to ensure an instantaneous and responsive user experience.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">3. Third-Party Media & Postings</h2>
            <p>
              Movie posters, backdrops, and trailer links are sourced for demonstration and educational purposes from public media registries and movie databases.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-black text-[#1A1A1E]">4. Data Protection & Deletion</h2>
            <p>
              You can clear all saved booking history, ticket passes, and cached configurations at any time simply by clearing your browser storage or clicking the clear action in your browser settings.
            </p>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 pt-8 border-t border-[#E5E5EA] flex items-center justify-between">
          <Link to="/" className="btn-primary text-xs sm:text-sm py-3 px-6 rounded-xl">
            Return to Home
          </Link>
          <Link to="/terms" className="text-xs font-bold text-[#6B6B75] hover:text-[#E50914] transition-colors">
            View Terms of Service →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
