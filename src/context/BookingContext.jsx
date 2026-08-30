import React, { createContext, useContext, useReducer, useEffect } from "react";

const BookingContext = createContext(null);

const initialState = {
  selectedCity: "Hyderabad",
  selectedMovie: null,
  selectedTheatre: null,
  selectedShowtime: null,
  selectedDate: null,
  selectedSeats: [],
  paymentMethod: "card",
  bookings: [],
};

function bookingReducer(state, action) {
  switch (action.type) {
    case "SET_CITY":
      return {
        ...state,
        selectedCity: action.payload,
        // Reset theatre & seats if switching city
        selectedTheatre: null,
        selectedShowtime: null,
        selectedSeats: [],
      };
    case "SET_MOVIE":
      return {
        ...state,
        selectedMovie: action.payload,
        selectedTheatre: null,
        selectedShowtime: null,
        selectedSeats: [],
      };
    case "SET_DATE":
      return {
        ...state,
        selectedDate: action.payload,
        selectedShowtime: null,
        selectedSeats: [],
      };
    case "SET_THEATRE_SHOWTIME":
      return {
        ...state,
        selectedTheatre: action.payload.theatre,
        selectedShowtime: action.payload.showtime,
        selectedDate: action.payload.date || state.selectedDate,
        selectedSeats: [],
      };
    case "TOGGLE_SEAT": {
      const seatKey = action.payload;
      const exists = state.selectedSeats.find((s) => s.key === seatKey.key);
      if (exists) {
        return { ...state, selectedSeats: state.selectedSeats.filter((s) => s.key !== seatKey.key) };
      }
      if (state.selectedSeats.length >= 10) return state; // max 10
      return { ...state, selectedSeats: [...state.selectedSeats, seatKey] };
    }
    case "SET_PAYMENT_METHOD":
      return { ...state, paymentMethod: action.payload };
    case "CONFIRM_BOOKING": {
      const booking = {
        id: `MV${Date.now()}`,
        movie: state.selectedMovie,
        theatre: state.selectedTheatre,
        showtime: state.selectedShowtime,
        date: state.selectedDate,
        seats: state.selectedSeats,
        paymentMethod: state.paymentMethod,
        totalAmount: action.payload.totalAmount,
        bookedAt: new Date().toISOString(),
        status: "Upcoming",
      };
      const updatedBookings = [booking, ...state.bookings];
      localStorage.setItem("movieverse_bookings", JSON.stringify(updatedBookings));
      return {
        ...state,
        bookings: updatedBookings,
        latestBooking: booking,
      };
    }
    case "CANCEL_BOOKING": {
      const { bookingId, refundNote } = action.payload;
      const updatedBookings = state.bookings.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            status: "Cancelled",
            cancelledAt: new Date().toISOString(),
            refundNote: refundNote || `Refund of ₹${b.totalAmount} will be credited to original payment method.`,
          };
        }
        return b;
      });
      localStorage.setItem("movieverse_bookings", JSON.stringify(updatedBookings));
      return {
        ...state,
        bookings: updatedBookings,
      };
    }
    case "REMOVE_BOOKING": {
      const bookingId = action.payload;
      const updatedBookings = state.bookings.filter((b) => b.id !== bookingId);
      localStorage.setItem("movieverse_bookings", JSON.stringify(updatedBookings));
      return {
        ...state,
        bookings: updatedBookings,
      };
    }
    case "CLEAR_INACTIVE_BOOKINGS": {
      const idsToRemove = new Set(action.payload || []);
      const updatedBookings = state.bookings.filter((b) => !idsToRemove.has(b.id));
      localStorage.setItem("movieverse_bookings", JSON.stringify(updatedBookings));
      return {
        ...state,
        bookings: updatedBookings,
      };
    }
    case "LOAD_BOOKINGS":
      return { ...state, bookings: action.payload };
    case "CLEAR_SELECTION":
      return {
        ...state,
        selectedMovie: null,
        selectedTheatre: null,
        selectedShowtime: null,
        selectedDate: null,
        selectedSeats: [],
      };
    default:
      return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  // Load bookings from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("movieverse_bookings");
      if (saved) {
        dispatch({ type: "LOAD_BOOKINGS", payload: JSON.parse(saved) });
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  return <BookingContext.Provider value={{ state, dispatch }}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
