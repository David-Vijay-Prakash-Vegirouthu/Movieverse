import React from "react";
import { genres } from "../data/movies";

export default function GenreFilter({ activeGenre, onSelect }) {
  return (
    <div className="flex items-center gap-2.5 flex-wrap">
      <span className="text-xs font-black text-[#9A9AA2] uppercase tracking-wider flex-shrink-0">Genre</span>
      <div className="flex gap-2 flex-wrap">
        {genres.map((g) => (
          <button
            key={g}
            id={`genre-chip-${g.toLowerCase()}`}
            onClick={() => onSelect(g)}
            className={`chip text-xs sm:text-sm font-bold ${activeGenre === g ? "chip-active" : "chip-inactive"}`}
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}
