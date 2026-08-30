import React from "react";
import { languages } from "../data/movies";

export default function LanguageFilter({ activeLanguage, onSelect }) {
  return (
    <div className="flex items-center gap-2.5 flex-wrap">
      <span className="text-xs font-black text-[#9A9AA2] uppercase tracking-wider flex-shrink-0">Language</span>
      <div className="flex gap-2 flex-wrap">
        {languages.map((lang) => (
          <button
            key={lang}
            id={`lang-chip-${lang.toLowerCase()}`}
            onClick={() => onSelect(lang)}
            className={`chip text-xs sm:text-sm font-bold ${activeLanguage === lang ? "chip-active" : "chip-inactive"}`}
          >
            {lang}
          </button>
        ))}
      </div>
    </div>
  );
}
