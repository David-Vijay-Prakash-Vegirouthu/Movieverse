import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollToSection = (e, sectionId) => {
    if (location.pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleCinemaClick = (e, theatreId) => {
    if (location.pathname === "/") {
      // If already on home page, update URL search params and scroll
      e.preventDefault();
      navigate(`/?theatre=${theatreId}#now-showing`);
      const el = document.getElementById("now-showing");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleFormatClick = (e) => {
    if (location.pathname === "/") {
      // If already on home page, update URL search params and scroll
      e.preventDefault();
      navigate("/?format=premium#now-showing");
      const el = document.getElementById("now-showing");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-[#0B0B0F] text-[#A1A1AA] border-t border-[#27272A] mt-20">
      {/* Upper Main Footer Band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group inline-flex">
              <div className="w-9 h-9 bg-gradient-to-br from-[#E50914] to-[#B20710] rounded-xl flex items-center justify-center shadow-lg shadow-red-900/30">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
                </svg>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Movie<span className="text-[#E50914]">verse</span>
              </span>
            </Link>

            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              Hyderabad’s premier movie ticketing platform. Experience seamless seat reservations, real-time seat availability, instant digital passes, and curated blockbuster cinema.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                Cinema Experience Elevated
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/#now-showing"
                  onClick={(e) => handleScrollToSection(e, "now-showing")}
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  Now Showing
                </Link>
              </li>
              <li>
                <Link
                  to="/my-bookings"
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  My Bookings & Passes
                </Link>
              </li>
              <li>
                <Link
                  to="/#trending"
                  onClick={(e) => handleScrollToSection(e, "trending")}
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  Top Recommended
                </Link>
              </li>
              <li>
                <Link
                  to="/?format=premium#now-showing"
                  onClick={handleFormatClick}
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  IMAX & 3D Formats
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Hyderabad Cinemas */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Top Cinemas
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/?theatre=1#now-showing"
                  onClick={(e) => handleCinemaClick(e, 1)}
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  PVR Jubilee Hills
                </Link>
              </li>
              <li>
                <Link
                  to="/?theatre=5#now-showing"
                  onClick={(e) => handleCinemaClick(e, 5)}
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  Prasads IMAX Tank Bund
                </Link>
              </li>
              <li>
                <Link
                  to="/?theatre=2#now-showing"
                  onClick={(e) => handleCinemaClick(e, 2)}
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  INOX Banjara Hills
                </Link>
              </li>
              <li>
                <Link
                  to="/?theatre=3#now-showing"
                  onClick={(e) => handleCinemaClick(e, 3)}
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  Cinepolis Kukatpally
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Support & Security */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Assistance & Trust
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/terms"
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/cancellation-policy"
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  Cancellation & Refund
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
                >
                  24/7 Concierge Support
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Secondary Bottom Band */}
      <div className="bg-[#141419] border-t border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} Movieverse Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-[#A1A1AA]">Designed with React & Tailwind CSS</span>
            <span>•</span>
            <span className="text-[#D4AF37] font-semibold select-none">
              Verified Cinema Partner
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

