// Utility for Dynamic Date Generation & Deterministic Seat Availability

/**
 * Generates an array of upcoming dates starting from the current system date.
 * @param {number} numDays Number of days to generate (default 7)
 */
export function getUpcomingDates(numDays = 7) {
  const dates = [];
  const today = new Date();

  for (let i = 0; i < numDays; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const dateString = `${year}-${month}-${day}`;

    const dayName = i === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" });
    const dayOfMonth = d.getDate();
    const monthName = d.toLocaleDateString("en-US", { month: "short" });
    const fullDayName = d.toLocaleDateString("en-US", { weekday: "long" });

    const displayDate = `${d.toLocaleDateString("en-US", { weekday: "short" })}, ${dayOfMonth} ${monthName}`;
    const fullDate = `${fullDayName}, ${dayOfMonth} ${monthName} ${year}`;
    const isWeekend = d.getDay() === 0 || d.getDay() === 6; // Sunday or Saturday

    dates.push({
      dateString,
      dayName,
      dayOfMonth,
      monthName,
      displayDate,
      fullDate,
      isToday: i === 0,
      isWeekend,
      dayOfWeek: d.getDay(),
    });
  }

  return dates;
}

/**
 * Fast deterministic pseudo-random generator (Mulberry32)
 */
function createPRNG(seedStr) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = Math.imul(31, hash) + seedStr.charCodeAt(i) | 0;
  }
  return function () {
    let t = (hash += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministically computes booked seats for a specific tier given date, theatre, and showtime.
 */
export function getBookedSeatsForTier(theatreId, showtime, tier, dateString) {
  const seed = `${theatreId}-${showtime}-${tier.tier}-${dateString}`;
  const rng = createPRNG(seed);

  const isWeekend = (() => {
    if (!dateString) return false;
    const parts = dateString.split("-");
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.getDay() === 0 || d.getDay() === 6;
  })();

  // Evening & night shows have higher demand
  const isPrimeTime = showtime.includes("06:") || showtime.includes("07:") || showtime.includes("08:") || showtime.includes("09:") || showtime.includes("10:");

  // Simulated sold-out probability (very rare, e.g., only 1 in 25 specific slot combinations on weekends)
  const isSoldOutSlot = rng() < (isWeekend && isPrimeTime ? 0.12 : 0.02);

  const totalSeats = tier.rows * (tier.leftCols + tier.rightCols);

  if (isSoldOutSlot) {
    // Return all seats as booked
    const allBooked = [];
    for (let r = 0; r < tier.rows; r++) {
      const totalCols = tier.leftCols + tier.rightCols;
      for (let c = 0; c < totalCols; c++) {
        allBooked.push(`${r}-${c}`);
      }
    }
    return allBooked;
  }

  // Base booking ratio between 18% and 75% depending on weekend/prime time + seed variation
  let targetRatio;
  if (isWeekend) {
    targetRatio = isPrimeTime ? 0.55 + rng() * 0.32 : 0.40 + rng() * 0.28;
  } else {
    targetRatio = isPrimeTime ? 0.35 + rng() * 0.30 : 0.18 + rng() * 0.25;
  }

  // Cap ratio between 0.15 and 0.90 so some seats remain
  targetRatio = Math.max(0.15, Math.min(0.90, targetRatio));

  const count = Math.floor(totalSeats * targetRatio);
  const booked = new Set();

  let attempts = 0;
  while (booked.size < count && attempts < totalSeats * 4) {
    attempts++;
    const r = Math.floor(rng() * tier.rows);
    const isLeft = rng() > 0.5;
    const c = isLeft
      ? Math.floor(rng() * tier.leftCols)
      : tier.leftCols + Math.floor(rng() * tier.rightCols);
    booked.add(`${r}-${c}`);
  }

  // Add any active (non-cancelled) user bookings from localStorage for this show
  try {
    const saved = typeof window !== "undefined" ? localStorage.getItem("movieverse_bookings") : null;
    if (saved) {
      const allBookings = JSON.parse(saved);
      allBookings.forEach((b) => {
        if (
          b.status !== "Cancelled" &&
          b.theatre?.id === theatreId &&
          b.showtime === showtime
        ) {
          const bDateStr = b.date?.dateString || (b.bookedAt ? b.bookedAt.split("T")[0] : "");
          if (bDateStr === dateString) {
            b.seats?.forEach((s) => {
              if (s.tier === tier.tier) {
                booked.add(s.key);
              }
            });
          }
        }
      });
    }
  } catch {
    // Ignore localStorage parse errors
  }

  return Array.from(booked);
}

/**
 * Returns a theatre seat layout with dynamically computed booked seats for the selected date & showtime.
 */
export function getDeterministicSeatLayout(theatre, showtime, dateString) {
  if (!theatre || !theatre.seatLayout) return [];

  return theatre.seatLayout.map((tier) => ({
    ...tier,
    bookedSeats: getBookedSeatsForTier(theatre.id, showtime, tier, dateString),
  }));
}

/**
 * Computes the overall availability status for a showtime across all tiers of a theatre.
 * Returns: { status: 'available'|'filling_fast'|'sold_out', availableSeats, totalSeats, percentAvailable }
 */
export function getShowtimeAvailability(theatre, showtime, dateString) {
  if (!theatre || !theatre.seatLayout) {
    return { status: "available", availableSeats: 100, totalSeats: 100, percentAvailable: 100 };
  }

  let totalCapacity = 0;
  let totalBooked = 0;

  theatre.seatLayout.forEach((tier) => {
    const tierCapacity = tier.rows * (tier.leftCols + tier.rightCols);
    const booked = getBookedSeatsForTier(theatre.id, showtime, tier, dateString);
    totalCapacity += tierCapacity;
    totalBooked += booked.length;
  });

  const availableSeats = Math.max(0, totalCapacity - totalBooked);
  const percentAvailable = totalCapacity > 0 ? (availableSeats / totalCapacity) * 100 : 100;

  if (availableSeats === 0 || percentAvailable === 0) {
    return {
      status: "sold_out",
      availableSeats: 0,
      totalSeats: totalCapacity,
      percentAvailable: 0,
      label: "Sold Out",
    };
  }

  if (percentAvailable <= 45) {
    return {
      status: "filling_fast",
      availableSeats,
      totalSeats: totalCapacity,
      percentAvailable: Math.round(percentAvailable),
      label: "Filling Fast",
    };
  }

  return {
    status: "available",
    availableSeats,
    totalSeats: totalCapacity,
    percentAvailable: Math.round(percentAvailable),
    label: "Available",
  };
}

/**
 * Parses a booking's show date & time into a real JavaScript Date object for time-comparison.
 */
export function parseShowDateTime(dateObjOrString, showtimeStr, bookedAt) {
  let dateStr = "";
  if (dateObjOrString && typeof dateObjOrString === "object" && dateObjOrString.dateString) {
    dateStr = dateObjOrString.dateString;
  } else if (typeof dateObjOrString === "string" && dateObjOrString.match(/^\d{4}-\d{2}-\d{2}$/)) {
    dateStr = dateObjOrString;
  } else if (bookedAt) {
    const d = new Date(bookedAt);
    dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  } else {
    const d = new Date();
    dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  const [year, month, day] = dateStr.split("-").map(Number);

  // Parse showtime (e.g. "01:15 PM", "10:30 AM")
  let hours = 12;
  let minutes = 0;
  if (showtimeStr) {
    const match = showtimeStr.match(/(\d+):(\d+)\s*(AM|PM)?/i);
    if (match) {
      hours = parseInt(match[1], 10);
      minutes = parseInt(match[2], 10);
      const ampm = (match[3] || "").toUpperCase();
      if (ampm === "PM" && hours < 12) hours += 12;
      if (ampm === "AM" && hours === 12) hours = 0;
    }
  }

  return new Date(year, month - 1, day, hours, minutes, 0);
}

/**
 * Determines the lifecycle status and cancellation eligibility of a booking.
 * Rules:
 * - Status: 'Cancelled' | 'Completed' | 'Upcoming'
 * - Cancellation only allowed for 'Upcoming' shows > 10 hours away.
 */
export function getBookingStatus(booking) {
  if (booking.status === "Cancelled" || booking.status === "cancelled") {
    return {
      status: "Cancelled",
      badgeLabel: "Cancelled",
      badgeColor: "bg-red-50 text-[#E50914] border-red-200",
      canCancel: false,
      reason: "Booking was cancelled",
      hoursLeft: 0,
    };
  }

  const showDate = parseShowDateTime(booking.date, booking.showtime, booking.bookedAt);
  const now = new Date();
  const diffMs = showDate.getTime() - now.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffMs <= 0) {
    return {
      status: "Completed",
      badgeLabel: "Completed",
      badgeColor: "bg-neutral-100 text-neutral-600 border-neutral-300",
      canCancel: false,
      reason: "Show has already passed",
      hoursLeft: diffHours,
    };
  }

  if (diffHours <= 10) {
    const hrs = Math.floor(diffHours);
    const mins = Math.max(1, Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60)));
    const timeRemainingStr = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;

    return {
      status: "Upcoming",
      badgeLabel: "Upcoming",
      badgeColor: "bg-green-50 text-green-700 border-green-200",
      canCancel: false,
      reason: `Cancellation unavailable within 10 hours of showtime (${timeRemainingStr} remaining)`,
      hoursLeft: diffHours,
    };
  }

  return {
    status: "Upcoming",
    badgeLabel: "Upcoming",
    badgeColor: "bg-green-50 text-green-700 border-green-200",
    canCancel: true,
    reason: null,
    hoursLeft: diffHours,
  };
}

