import React from "react";

const tierStyleMap = {
  silver: {
    badge: "bg-slate-100 text-[#1A1A1E] border-[#E5E5EA]",
    available: "border-[#E5E5EA] bg-[#F8F8FA] text-[#1A1A1E] hover:border-[#E50914] hover:bg-red-50/60 hover:text-[#E50914] hover:scale-110",
    booked: "border-[#E5E5EA] bg-[#D4D4D8] text-[#9A9AA2] cursor-not-allowed opacity-80",
    selected: "border-[#E50914] bg-[#E50914] text-white font-bold shadow-md scale-105 ring-2 ring-red-200",
    nameColor: "text-[#1A1A1E]",
  },
  gold: {
    badge: "bg-amber-50 text-amber-900 border-amber-200",
    available: "border-amber-300/80 bg-amber-50/50 text-[#1A1A1E] hover:border-[#D4AF37] hover:bg-amber-100 hover:text-amber-900 hover:scale-110",
    booked: "border-[#E5E5EA] bg-[#D4D4D8] text-[#9A9AA2] cursor-not-allowed opacity-80",
    selected: "border-[#E50914] bg-[#E50914] text-white font-bold shadow-md scale-105 ring-2 ring-red-200",
    nameColor: "text-amber-900",
  },
  recliner: {
    badge: "bg-[#FDF6E9] text-amber-900 border-[#D4AF37]",
    available: "border-[#D4AF37] bg-gradient-to-b from-[#FDF6E9] to-amber-50 text-[#1A1A1E] hover:border-[#B8860B] hover:bg-amber-100 hover:scale-110",
    sofaAvailable: "border-[#D4AF37] bg-gradient-to-b from-[#FDF6E9] to-amber-100/70 text-[#1A1A1E] hover:border-[#B8860B] hover:from-amber-100 hover:to-amber-200 hover:scale-105",
    booked: "border-[#E5E5EA] bg-[#D4D4D8] text-[#9A9AA2] cursor-not-allowed opacity-80",
    selected: "border-[#E50914] bg-gradient-to-r from-[#E50914] to-[#B20710] text-white font-bold shadow-md scale-105 ring-2 ring-red-200",
    nameColor: "text-[#1A1A1E]",
  },
};

const ALL_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function SeatMap({ seatLayout, selectedSeats, onToggle }) {
  const selectedKeys = new Set(selectedSeats.map((s) => s.key));

  return (
    <div className="flex flex-col items-center justify-center select-none w-full max-w-4xl mx-auto">
      {/* Symmetrical Curved Glowing SCREEN Indicator */}
      <div className="w-full flex flex-col items-center justify-center mb-10 pt-2 text-center">
        <div className="curved-screen-container px-4">
          <div className="curved-screen" />
        </div>
        <div className="flex items-center justify-center gap-2 mt-3.5 text-[#6B6B75]">
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
          <span className="text-[11px] font-black tracking-[0.28em] uppercase text-[#6B6B75]">
            CURVED CINEMA SCREEN • ALL EYES THIS WAY
          </span>
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
        </div>
      </div>

      {/* Seat Tiers Container */}
      <div className="w-full space-y-7 flex flex-col items-center">
        {seatLayout.map((tier, tierIdx) => {
          const style = tierStyleMap[tier.color] || tierStyleMap.silver;
          const bookedSet = new Set(tier.bookedSeats);
          const startLetterIdx = ALL_LETTERS.indexOf(tier.rowStartLetter || "A");
          const totalCols = tier.leftCols + tier.rightCols;
          const availableCount = tier.rows * totalCols - tier.bookedSeats.length;

          return (
            <div
              key={tier.tier + tierIdx}
              className="w-full bg-white rounded-3xl p-4 sm:p-6 border border-[#E5E5EA] shadow-xs flex flex-col items-center"
            >
              {/* Tier Header with Badge & Price */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-[#E5E5EA]">
                <div className="flex items-center gap-2.5">
                  <span className={`font-black text-xs sm:text-sm ${style.nameColor}`}>
                    {tier.label}
                  </span>
                  <span className={`badge border text-[11px] font-extrabold ${style.badge}`}>
                    ₹{tier.price}
                  </span>
                  {tier.hasSofas && (
                    <span className="badge bg-[#FDF6E9] text-amber-900 border border-[#D4AF37] text-[11px] font-bold">
                      🛋️ 2-Seater Sofa: ₹{tier.sofaPrice}
                    </span>
                  )}
                </div>
                <span className="text-xs text-[#9A9AA2] font-semibold">
                  {availableCount} seats left
                </span>
              </div>

              {/* Centered Auditorium Rows with Left Block, Center Aisle, Right Block */}
              <div className="w-full overflow-x-auto pb-2 scrollbar-thin flex justify-center">
                <div className="inline-block min-w-max mx-auto px-2">
                  <div className="flex flex-col gap-3 items-center">
                    {Array.from({ length: tier.rows }, (_, r) => {
                      const rowLetter = ALL_LETTERS[(startLetterIdx >= 0 ? startLetterIdx : 0) + r] || `R${r + 1}`;
                      const isLastRowOfTier = r === tier.rows - 1;
                      const isSofaRow = tier.hasSofas && isLastRowOfTier;

                      // For Sofa rows, seats are paired in 2s
                      const leftSofaCount = Math.floor(tier.leftCols / 2);
                      const rightSofaCount = Math.floor(tier.rightCols / 2);

                      return (
                        <div key={r} className="flex items-center gap-2 sm:gap-3 justify-center">
                          {/* Row Letter (Left Side) */}
                          <span className="w-6 text-center font-mono font-bold text-xs text-[#9A9AA2] flex-shrink-0">
                            {rowLetter}
                          </span>

                          {/* LEFT SEATING BLOCK */}
                          {isSofaRow ? (
                            /* 2-Seater Luxury Plush Sofas */
                            <div className="flex gap-2 sm:gap-2.5">
                              {Array.from({ length: leftSofaCount }, (_, sIdx) => {
                                const c1 = sIdx * 2;
                                const c2 = c1 + 1;
                                const isBooked = bookedSet.has(`${r}-${c1}`) || bookedSet.has(`${r}-${c2}`);
                                const key = `${tier.tier}-${r}-sofa-${sIdx}`;
                                const isSelected = selectedKeys.has(key);
                                const label = `${rowLetter}${c1 + 1}-${c2 + 1} (Sofa)`;

                                return (
                                  <button
                                    key={key}
                                    id={`sofa-${key}`}
                                    disabled={isBooked}
                                    onClick={() =>
                                      onToggle({
                                        key,
                                        tier: tier.tier,
                                        price: tier.sofaPrice,
                                        row: rowLetter,
                                        col: `${c1 + 1}-${c2 + 1}`,
                                        label,
                                        type: "🛋️ VIP Sofa (2 Seats)",
                                      })
                                    }
                                    title={
                                      isBooked
                                        ? `2-Seater Sofa ${label} (Booked)`
                                        : `2-Seater VIP Sofa ${label} • ₹${tier.sofaPrice}`
                                    }
                                    className={`w-20 sm:w-24 h-8 sm:h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 border-2 transition-all duration-200 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                                      isBooked
                                        ? style.booked
                                        : isSelected
                                        ? style.selected
                                        : style.sofaAvailable
                                    }`}
                                  >
                                    <span className="text-xs">🛋️</span>
                                    <span>{c1 + 1}-{c2 + 1}</span>
                                    {isSelected && <span className="text-xs font-black">✓</span>}
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            /* Standard Single Seats */
                            <div
                              className="grid gap-1.5 sm:gap-2"
                              style={{
                                gridTemplateColumns: `repeat(${tier.leftCols}, minmax(0, 1fr))`,
                              }}
                            >
                              {Array.from({ length: tier.leftCols }, (_, c) => {
                                const seatCoord = `${r}-${c}`;
                                const key = `${tier.tier}-${r}-${c}`;
                                const isBooked = bookedSet.has(seatCoord);
                                const isSelected = selectedKeys.has(key);
                                const seatNum = c + 1;
                                const seatLabel = `${rowLetter}${seatNum}`;

                                return (
                                  <button
                                    key={key}
                                    id={`seat-${key}`}
                                    disabled={isBooked}
                                    onClick={() =>
                                      onToggle({
                                        key,
                                        tier: tier.tier,
                                        price: tier.price,
                                        row: rowLetter,
                                        col: seatNum,
                                        label: seatLabel,
                                        type: "Standard",
                                      })
                                    }
                                    title={
                                      isBooked
                                        ? `Seat ${seatLabel} (Booked)`
                                        : `Seat ${seatLabel} • ₹${tier.price}`
                                    }
                                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-semibold flex items-center justify-center border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                                      isBooked
                                        ? style.booked
                                        : isSelected
                                        ? style.selected
                                        : style.available
                                    }`}
                                  >
                                    {isBooked ? (
                                      <svg className="w-3 h-3 text-[#9A9AA2] stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                      </svg>
                                    ) : isSelected ? (
                                      <svg className="w-3.5 h-3.5 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                      </svg>
                                    ) : (
                                      seatNum
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* CENTER AISLE GAP */}
                          <div className="w-6 sm:w-10 flex items-center justify-center">
                            <div className="h-6 w-px bg-[#E5E5EA] border-dashed" />
                          </div>

                          {/* RIGHT SEATING BLOCK */}
                          {isSofaRow ? (
                            /* 2-Seater Luxury Plush Sofas (Right Side) */
                            <div className="flex gap-2 sm:gap-2.5">
                              {Array.from({ length: rightSofaCount }, (_, sIdx) => {
                                const c1 = tier.leftCols + sIdx * 2;
                                const c2 = c1 + 1;
                                const isBooked = bookedSet.has(`${r}-${c1}`) || bookedSet.has(`${r}-${c2}`);
                                const key = `${tier.tier}-${r}-sofa-r-${sIdx}`;
                                const isSelected = selectedKeys.has(key);
                                const label = `${rowLetter}${c1 + 1}-${c2 + 1} (Sofa)`;

                                return (
                                  <button
                                    key={key}
                                    id={`sofa-${key}`}
                                    disabled={isBooked}
                                    onClick={() =>
                                      onToggle({
                                        key,
                                        tier: tier.tier,
                                        price: tier.sofaPrice,
                                        row: rowLetter,
                                        col: `${c1 + 1}-${c2 + 1}`,
                                        label,
                                        type: "🛋️ VIP Sofa (2 Seats)",
                                      })
                                    }
                                    title={
                                      isBooked
                                        ? `2-Seater Sofa ${label} (Booked)`
                                        : `2-Seater VIP Sofa ${label} • ₹${tier.sofaPrice}`
                                    }
                                    className={`w-20 sm:w-24 h-8 sm:h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 border-2 transition-all duration-200 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                                      isBooked
                                        ? style.booked
                                        : isSelected
                                        ? style.selected
                                        : style.sofaAvailable
                                    }`}
                                  >
                                    <span className="text-xs">🛋️</span>
                                    <span>{c1 + 1}-{c2 + 1}</span>
                                    {isSelected && <span className="text-xs font-black">✓</span>}
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            /* Standard Single Seats (Right Side) */
                            <div
                              className="grid gap-1.5 sm:gap-2"
                              style={{
                                gridTemplateColumns: `repeat(${tier.rightCols}, minmax(0, 1fr))`,
                              }}
                            >
                              {Array.from({ length: tier.rightCols }, (_, c) => {
                                const globalColIdx = tier.leftCols + c;
                                const seatCoord = `${r}-${globalColIdx}`;
                                const key = `${tier.tier}-${r}-${globalColIdx}`;
                                const isBooked = bookedSet.has(seatCoord);
                                const isSelected = selectedKeys.has(key);
                                const seatNum = globalColIdx + 1;
                                const seatLabel = `${rowLetter}${seatNum}`;

                                return (
                                  <button
                                    key={key}
                                    id={`seat-${key}`}
                                    disabled={isBooked}
                                    onClick={() =>
                                      onToggle({
                                        key,
                                        tier: tier.tier,
                                        price: tier.price,
                                        row: rowLetter,
                                        col: seatNum,
                                        label: seatLabel,
                                        type: "Standard",
                                      })
                                    }
                                    title={
                                      isBooked
                                        ? `Seat ${seatLabel} (Booked)`
                                        : `Seat ${seatLabel} • ₹${tier.price}`
                                    }
                                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-semibold flex items-center justify-center border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${
                                      isBooked
                                        ? style.booked
                                        : isSelected
                                        ? style.selected
                                        : style.available
                                    }`}
                                  >
                                    {isBooked ? (
                                      <svg className="w-3 h-3 text-[#9A9AA2] stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                      </svg>
                                    ) : isSelected ? (
                                      <svg className="w-3.5 h-3.5 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                      </svg>
                                    ) : (
                                      seatNum
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Row Letter (Right Side) */}
                          <span className="w-6 text-center font-mono font-bold text-xs text-[#9A9AA2] flex-shrink-0">
                            {rowLetter}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Complete Always-Visible Legend */}
      <div className="w-full mt-6 pt-5 border-t border-[#E5E5EA]">
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-6 text-xs text-[#6B6B75] font-semibold">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md border border-[#E5E5EA] bg-[#F8F8FA] flex items-center justify-center text-[10px] text-[#6B6B75] font-bold">1</div>
            <span>Silver (Front)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md border border-amber-300 bg-amber-50 flex items-center justify-center text-[10px] text-amber-900 font-bold">1</div>
            <span>Gold (Middle)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md border border-[#D4AF37] bg-[#FDF6E9] flex items-center justify-center text-[10px] text-amber-900 font-bold">1</div>
            <span>VIP Recliner</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-2 py-0.5 rounded-md border border-[#D4AF37] bg-[#FDF6E9] text-amber-900 font-bold text-[10px] flex items-center gap-1">
              <span>🛋️</span>
              <span>2-Seater Sofa</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md border border-[#E50914] bg-[#E50914] text-white flex items-center justify-center text-[10px] font-bold">✓</div>
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md border border-[#E5E5EA] bg-[#D4D4D8] text-[#9A9AA2] flex items-center justify-center text-[10px] font-bold">✕</div>
            <span>Booked</span>
          </div>
        </div>
      </div>
    </div>
  );
}
