# Movieverse — Complete Project Documentation & Developer Guide

> **Note for Developers & Classmates:**
> This document is a standalone internal guide written to explain every part of the **Movieverse** web application from top to bottom. It is **not** imported or referenced anywhere in the React application code. Any developer, reviewer, or classmate can read this single file to understand the architecture, files, components, state management, and user flows without needing to inspect the source code first.

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Folder & File Structure](#2-folder--file-structure)
3. [Component-by-Component Breakdown](#3-component-by-component-breakdown)
4. [Global State Management (BookingContext)](#4-global-state-management-bookingcontext)
5. [Data Flow & Full User Journey](#5-data-flow--full-user-journey)
6. [Mock Data Structure & Availability Logic](#6-mock-data-structure--availability-logic)
7. [Key Features & Concept-Level Implementation](#7-key-features--concept-level-implementation)
8. [Routing Table](#8-routing-table)
9. [Responsive Design Notes](#9-responsive-design-notes)
10. [Features Checklist](#10-features-checklist)
11. [Known Limitations & Mocked Elements](#11-known-limitations--mocked-elements)

---

## 1. Project Overview

### What is Movieverse?
**Movieverse** is a modern, responsive, client-side movie ticket booking web application inspired by platforms like BookMyShow. It allows users to browse movies, filter by genre and language, explore movie details and cast information, select dates and showtimes across theatres in Hyderabad, choose interactive seats in a curved auditorium map (including single seats and 2-seater VIP luxury couches), simulate a secure checkout, receive a printable digital ticket with a scannable QR code, and manage/cancel their bookings with a 10-hour policy.

### Technology Stack
- **Core Framework**: React 19 (Functional Components, Hooks, Context API + useReducer)
- **Build Tool & Dev Server**: Vite (Fast HMR and optimized production bundle)
- **Styling**: Tailwind CSS (Utility-first CSS, custom animations, glassmorphism, fluid typography via `clamp()`)
- **Routing**: React Router DOM v7 (`BrowserRouter`, `Routes`, `Route`, `useNavigate`, `useLocation`, `useSearchParams`, `useParams`)
- **QR Code Generation**: `qrcode.react` (Generates real scannable QR codes for ticket validation)
- **Notifications**: `react-hot-toast` (Toast alerts for booking updates, seat limits, and cancellations)
- **State Persistence**: Browser `localStorage` (Persists booking history and selected city across reloads)

### Project Directory Tree
```text
Movieverse/
├── public/                     # Static public assets (favicon, etc.)
├── src/
│   ├── assets/                 # Local images, icons, and SVG assets
│   ├── components/             # Reusable UI components & modals
│   │   ├── BookingHistoryCard.jsx
│   │   ├── CityUnavailableState.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Footer.jsx
│   │   ├── GenreFilter.jsx
│   │   ├── LanguageFilter.jsx
│   │   ├── MovieCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── SeatMap.jsx
│   │   ├── Skeleton.jsx
│   │   ├── TicketCard.jsx
│   │   └── TrailerModal.jsx
│   ├── context/                # Global React Context & Reducer
│   │   └── BookingContext.jsx
│   ├── data/                   # Mock dataset (movies & theatres)
│   │   ├── movies.js
│   │   └── theatres.js
│   ├── pages/                  # Route view pages
│   │   ├── CancellationPolicy.jsx
│   │   ├── Checkout.jsx
│   │   ├── Confirmation.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── MyBookings.jsx
│   │   ├── NotFound.jsx
│   │   ├── Privacy.jsx
│   │   ├── SeatSelection.jsx
│   │   └── Terms.jsx
│   ├── utils/                  # Helper algorithms & date/seat math
│   │   └── seatAvailability.js
│   ├── App.css                 # Application-level styles
│   ├── App.jsx                 # Main root component & Route declarations
│   ├── index.css               # Design system tokens, tailwind imports & components
│   └── main.jsx                # React DOM entry point
├── DOCUMENTATION.md            # This standalone developer manual
├── index.html                  # HTML5 shell entry
├── package.json                # Project dependencies & scripts
├── postcss.config.js           # PostCSS configuration for Tailwind
├── tailwind.config.js          # Custom colors, theme extensions, animations
└── vite.config.js              # Vite configuration
```

---

## 2. Folder & File Structure

### Purpose of Each Directory
- **`src/components/`**: Houses reusable UI widgets (cards, filters, navbar, footer, modals, seat map) that are shared across pages.
- **`src/pages/`**: Contains page-level components corresponding directly to URL routes.
- **`src/context/`**: Manages global application state (selected city, current booking workflow, stored booking history).
- **`src/data/`**: Stores static mock databases for movies and cinema theatres.
- **`src/utils/`**: Houses utility functions, deterministic seat generation algorithms, and date helpers.

### One-Line File Summary

| File | One-Line Summary |
| :--- | :--- |
| **`src/main.jsx`** | Mounts the root React application into the DOM's `#root` container. |
| **`src/App.jsx`** | Top-level component configuring the router, `BookingProvider`, `Toaster`, `Navbar`, and all page routes. |
| **`src/App.css`** | Optional auxiliary stylesheet for custom overrides. |
| **`src/index.css`** | Primary stylesheet containing Inter font import, Tailwind layers, fluid typography classes, and custom utility classes. |
| **`src/context/BookingContext.jsx`** | Global state provider and reducer managing active booking selections and `localStorage`-synced booking history. |
| **`src/data/movies.js`** | Mock database of 15 movies (10 Indian blockbusters + 5 Hollywood films) with poster, backdrop, cast, and genres. |
| **`src/data/theatres.js`** | Mock database of 6 Hyderabad multiplexes with screens, formats, amenities, pricing tiers, and showtimes. |
| **`src/utils/seatAvailability.js`** | Deterministic seat generation, dynamic 7-day date math, showtime availability calculations, and occupancy color coding. |
| **`src/components/Navbar.jsx`** | Sticky glassmorphism header containing the logo, city selector dropdown, live search input, and mobile drawer. |
| **`src/components/Footer.jsx`** | Informative dark footer with quick links, city directory, technology badges, copyright disclaimer, and social icons. |
| **`src/components/MovieCard.jsx`** | 2:3 aspect ratio portrait movie card with hover synopsis preview, rating badges, language badge, and book button. |
| **`src/components/GenreFilter.jsx`** | Horizontal scrollable chip bar allowing users to filter movies by genre (Action, Drama, Sci-Fi, etc.). |
| **`src/components/LanguageFilter.jsx`** | Horizontal chip bar for filtering movies by spoken language (Telugu, Hindi, English). |
| **`src/components/SeatMap.jsx`** | Centered auditorium seat layout with curved glowing screen, left/right blocks, center aisle, Silver/Gold/VIP Lounger tiers. |
| **`src/components/TicketCard.jsx`** | Printable cinema ticket card with movie backdrop, booking reference ID, seat breakdown, and scannable QR code. |
| **`src/components/BookingHistoryCard.jsx`** | Expandable card displaying a saved booking with dynamic status badges, 10-hour cancellation action, and ticket details. |
| **`src/components/TrailerModal.jsx`** | Dark-themed modal informing users that trailers are not streamed in-app, providing a copyright-safe YouTube search link. |
| **`src/components/CityUnavailableState.jsx`** | Friendly alert and illustration shown when a user selects a "Coming Soon" city (e.g. Mumbai, Bengaluru). |
| **`src/components/Skeleton.jsx`** | Shimmer loading skeleton grid displayed while movie listings simulate loading. |
| **`src/components/EmptyState.jsx`** | Clean fallback illustration and "Clear Filters" button shown when search or filter criteria return 0 results. |
| **`src/pages/Home.jsx`** | Landing page featuring the ambient blurred-backdrop hero carousel, live search, genre/language filters, and movie grid. |
| **`src/pages/MovieDetails.jsx`** | Movie overview page with wide backdrop banner, synopsis, cast cards, date picker, theatre list, and showtimes. |
| **`src/pages/SeatSelection.jsx`** | Interactive seat booking page with tier legend, seat map, maximum seat limits (6), and sticky checkout summary bar. |
| **`src/pages/Checkout.jsx`** | Payment simulation page with contact input, tabbed UPI/Card forms, 2% convenience fee calculation, and order summary. |
| **`src/pages/Confirmation.jsx`** | Success screen displaying the generated digital ticket with QR code, print button, and quick navigation links. |
| **`src/pages/MyBookings.jsx`** | Dashboard displaying all user bookings filtered by Active and Completed/Cancelled tabs with cancellation and clear actions. |
| **`src/pages/Terms.jsx`** | Legal terms of service page explaining ticketing terms, admission rules, and intellectual property disclaimers. |
| **`src/pages/Privacy.jsx`** | Privacy policy page explaining local client-side data handling, no third-party tracking, and data retention. |
| **`src/pages/CancellationPolicy.jsx`** | Clear 10-hour cancellation policy explanation with refund timeline breakdown and cancellation rules. |
| **`src/pages/Contact.jsx`** | Contact and help desk page with customer support form, direct helpline cards, and FAQ accordions. |
| **`src/pages/NotFound.jsx`** | 404 error page with animated film reel graphic and "Back to Home" button. |

---

## 3. Component-by-Component Breakdown

### Navbar.jsx
- **Location**: `src/components/Navbar.jsx`
- **Purpose**: Provides sticky top navigation across all pages, city selection, global search input, and mobile menu drawer.
- **Props**:
  - `searchQuery`: Current text string typed into the search box.
  - `setSearchQuery`: State setter function to update search query in parent `App.jsx`.
- **State/Hooks Used**:
  - `useState` for `cityOpen` (toggle city selector dropdown) and `mobileMenuOpen` (toggle mobile drawer).
  - `useBooking` (context) to access `selectedCity` and dispatch `SET_CITY`.
  - `useNavigate` and `useLocation` to route back to Home on search and auto-close the mobile menu on route changes.
  - `useEffect` to close mobile drawer on URL changes.
- **Renders**: Brand logo with movie clapper icon, city selector button with "Live"/"Soon" tags, live search input with clear button, "My Bookings" link, and responsive mobile hamburger menu.
- **Connects To**: Rendered at top of `App.jsx`; modifies search state in `App.jsx` and global city in `BookingContext.jsx`.

---

### Footer.jsx
- **Location**: `src/components/Footer.jsx`
- **Purpose**: Displays comprehensive footer information, site navigation links, supported cities, educational disclaimers, and social links.
- **Props**: None (self-contained).
- **State/Hooks Used**: None.
- **Renders**: 4-column responsive layout (Brand bio, Explore links, Support & Legal links, Cities covered) + Bottom bar with tech badges (React, Tailwind, Vite) and copyright notice.
- **Connects To**: Rendered at bottom of all major page views (`Home`, `MovieDetails`, `MyBookings`, etc.).

---

### MovieCard.jsx
- **Location**: `src/components/MovieCard.jsx`
- **Purpose**: Renders an individual movie in the catalog grid with hover effects and metadata.
- **Props**:
  - `movie`: The movie object (title, poster, rating, language, duration, year, genre, formats, description).
  - `className`: Optional custom Tailwind classes.
- **State/Hooks Used**:
  - `useNavigate` to redirect to `/movie/${movie.id}` on click.
  - `useBooking` context to dispatch `SET_MOVIE` on card click.
- **Renders**: Portrait container (`aspect-[2/3]`) with `object-cover` poster, rating badge, language tag, hover synopsis overlay with slide-up transition, genre pills, format tags, and "Book Tickets" primary button.
- **Connects To**: Used inside the movie grid in `Home.jsx`.

---

### GenreFilter.jsx & LanguageFilter.jsx
- **Location**: `src/components/GenreFilter.jsx` & `src/components/LanguageFilter.jsx`
- **Purpose**: Provides interactive pill/chip filters to filter the movie catalog.
- **Props**:
  - `genres` / `languages`: Array of filter options (e.g. `["All", "Action", "Drama", ...]`).
  - `activeGenre` / `activeLanguage`: Currently selected string.
  - `onSelectGenre` / `onSelectLanguage`: Callback function when a pill is clicked.
- **State/Hooks Used**: None (controlled components).
- **Renders**: Horizontal row of pill buttons with active red accent styling (`chip-active`) and inactive subtle border styling (`chip-inactive`).
- **Connects To**: Rendered in `Home.jsx` above the movie grid.

---

### SeatMap.jsx
- **Location**: `src/components/SeatMap.jsx`
- **Purpose**: Renders the realistic curved auditorium seating layout with Silver, Gold, and VIP tiers, aisles, and couple sofas.
- **Props**:
  - `theatre`: Selected theatre object (contains tiers and pricing).
  - `showtime`: Selected showtime string.
  - `date`: Selected date string (e.g. "2026-08-31").
  - `selectedSeats`: Array of currently picked seat objects `[{ id, row, number, tier, price, type }]`.
  - `onSeatClick`: Callback function `(seat) => void` triggered when a seat is clicked.
- **State/Hooks Used**:
  - `useMemo` to deterministically calculate occupied seats based on `(movieId, theatreId, showtime, date)`.
- **Renders**:
  - Glowing curved screen bar with "ALL EYES THIS WAY" subtitle.
  - Three distinct seating tiers: **VIP Recliners & 2-Seater Plush Couches** (Rows A-B), **Gold Tier** (Rows C-F), and **Silver Tier** (Rows G-H).
  - Left Seating Block, Center Walkway Aisle, Right Seating Block.
  - Interactive seat buttons styled according to status: Available (white border), Selected (solid red `#E50914`), Occupied (dimmed gray, disabled).
  - Bottom color legend (Available, Selected, Occupied, VIP Sofa).
- **Connects To**: Rendered inside `SeatSelection.jsx`.

---

### TicketCard.jsx
- **Location**: `src/components/TicketCard.jsx`
- **Purpose**: Renders the digital ticket with cinematic visual styling, tear-off perforated divider, and scannable QR code.
- **Props**:
  - `booking`: Complete booking object containing booking ID, movie details, theatre name, showtime, date, seats array, total price, and timestamp.
  - `onPrint`: Optional callback function to trigger ticket printing.
- **State/Hooks Used**: None (pure presentation).
- **Renders**:
  - Header with movie backdrop image, title, language, format badge, and rating.
  - Middle body with formatted date, showtime, theatre screen name, and booked seat tags.
  - Perforated dashed divider with circular side cutouts.
  - Bottom section with real scannable QR code (`QRCodeSVG`), booking reference ID, price breakdown, and "Print Ticket" button.
- **Connects To**: Rendered in `Confirmation.jsx` and inside the modal/drawer of `MyBookings.jsx`.

---

### BookingHistoryCard.jsx
- **Location**: `src/components/BookingHistoryCard.jsx`
- **Purpose**: Displays an individual booking in the user's booking history dashboard with expandable details and cancellation controls.
- **Props**:
  - `booking`: The stored booking object.
  - `onCancel`: Callback function `(bookingId) => void` to initiate cancellation.
  - `onViewTicket`: Callback function `(booking) => void` to open the full ticket view.
- **State/Hooks Used**:
  - `useState` for `expanded` (toggle details accordion).
- **Renders**: Card with movie poster thumbnail, title, theatre, showtime, seat count, dynamic status badge (`Active`, `Completed`, `Cancelled`), 10-hour rule timer notice, "View Ticket" button, and "Cancel Booking" button with confirmation alert.
- **Connects To**: Rendered inside `MyBookings.jsx`.

---

### TrailerModal.jsx
- **Location**: `src/components/TrailerModal.jsx`
- **Purpose**: Displays a friendly modal informing users that trailers are not streamed directly inside the app, with a copyright-safe YouTube search button.
- **Props**:
  - `isOpen`: Boolean controlling visibility.
  - `movie`: Active movie object containing `title`.
  - `onClose`: Callback function to dismiss the modal.
- **State/Hooks Used**:
  - `useEffect` for `Escape` key listener and locking `document.body.style.overflow`.
- **Renders**: Dark modal (`#1B1B22`) with `bg-black/75 backdrop-blur-sm` overlay, cinema clapper icon, dynamic message including the movie name, gold "Search on YouTube" button (links to `youtube.com/results?search_query=...`), and "Close" button.
- **Connects To**: Used in `Home.jsx` (Hero spotlight) and `MovieDetails.jsx` (Banner and Sidebar trailer triggers).

---

### CityUnavailableState.jsx
- **Location**: `src/components/CityUnavailableState.jsx`
- **Purpose**: Shown when the user chooses a non-live city (e.g. Mumbai, Bengaluru) to explain that showtimes are currently live in Hyderabad only.
- **Props**:
  - `currentCity`: Name of selected non-live city.
  - `onSwitchToLive`: Callback function to switch back to Hyderabad.
- **State/Hooks Used**: None.
- **Renders**: Illustrated notification card with amber badges, "Coming Soon" explanation, "Switch to Hyderabad" primary CTA, and quick city switch buttons.
- **Connects To**: Rendered in `MovieDetails.jsx` and `Home.jsx` when non-Hyderabad cities are active.

---

### Skeleton.jsx & EmptyState.jsx
- **Location**: `src/components/Skeleton.jsx` & `src/components/EmptyState.jsx`
- **Purpose**: Visual placeholders for loading state (`SkeletonGrid`) and 0-result search/filter states (`EmptyState`).
- **Props**:
  - `SkeletonGrid`: `count` (number of skeleton cards to render).
  - `EmptyState`: `title`, `description`, `actionLabel`, `onAction`.
- **State/Hooks Used**: None.
- **Renders**: Shimmer cards (`animate-shimmer`) for skeletons; empty search illustration with action button for empty states.
- **Connects To**: Used across `Home.jsx` and `MyBookings.jsx`.

---

### Home.jsx (Page)
- **Location**: `src/pages/Home.jsx`
- **Purpose**: Primary landing page for browsing movies, searching, filtering, and spotlight premiere carousel.
- **Props**: `searchQuery`, `setSearchQuery` (from `App.jsx`).
- **State/Hooks Used**:
  - `useState` for `activeGenre`, `activeLanguage`, `loading` (simulates 400ms load), `heroIndex` (active hero slide), `trailerModalMovie`.
  - `useEffect` for 6-second auto-rotation interval on the hero spotlight carousel and hash navigation (`#trending`, `#now-showing`).
  - `useMemo` for filtering movies based on search term, genre, and language.
- **Renders**:
  1. Ambient blurred-poster hero spotlight with 5 featured movies (Animal, RRR, Salaar, Spider-Man, Interstellar), sharp 2:3 poster, fluid title, badges, "Book Tickets" CTA, "Watch Trailer" modal trigger, and slide dots.
  2. Filter bar with Genre chips, Language chips, and active filters clear button.
  3. Movie grid displaying all filtered `MovieCard` components or `SkeletonGrid` / `EmptyState`.
  4. Trailer modal dialog.
- **Connects To**: Root page (`/`); navigates to `/movie/:id` on movie click.

---

### MovieDetails.jsx (Page)
- **Location**: `src/pages/MovieDetails.jsx`
- **Purpose**: Full movie overview page showing cinematic banner, cast members, format tags, dynamic 7-day date selector, theatre list, and showtimes.
- **Props**: None (reads `id` from route params).
- **State/Hooks Used**:
  - `useParams` to extract movie `id`.
  - `useNavigate` to proceed to seat selection.
  - `useBooking` context to read `selectedCity` and dispatch `SET_THEATRE`, `SET_SHOWTIME`, `SET_DATE`.
  - `useState` for `selectedTheatreId`, `selectedShowtime`, `selectedDate`, `trailerModalOpen`.
  - `useMemo` to generate upcoming 7 dates from system clock via `getUpcomingDates(7)`.
- **Renders**:
  - Wide 21:9 landscape hero banner with backdrop, title, rating, genre tags, and trailer button.
  - Main 2-column layout: Left column (About synopsis, Starring Cast cards, Formats) & Right column (Trailer action card, City availability helper).
  - Date selector bar (7 upcoming days with day-of-week and date pills).
  - Theatres and Showtimes section with screen types, amenities, and color-coded showtimes (Green = High availability, Yellow = Filling fast, Red = Almost full).
  - Sticky bottom action bar with "Proceed to Seat Selection" CTA.
- **Connects To**: Route `/movie/:id`; navigates to `/movie/:id/seats`.

---

### SeatSelection.jsx (Page)
- **Location**: `src/pages/SeatSelection.jsx`
- **Purpose**: Dedicated seat picking interface with live pricing calculation, seat limit guards (max 6), and mobile summary drawer.
- **Props**: None.
- **State/Hooks Used**:
  - `useParams` for movie `id`.
  - `useNavigate` to proceed to checkout or redirect if booking state is missing.
  - `useBooking` context to access `selectedMovie`, `selectedTheatre`, `selectedShowtime`, `selectedDate`, `selectedSeats`, and dispatch `TOGGLE_SEAT`, `CLEAR_SEATS`.
  - `useState` for mobile order summary expansion.
- **Renders**:
  - Header with breadcrumbs, movie title, theatre name, and showtime info.
  - Centered auditorium map via `SeatMap.jsx`.
  - Desktop sticky sidebar & Mobile sticky bottom bar with picked seat badges, itemized subtotal by tier, 2% convenience fee, and "Proceed to Checkout" button.
- **Connects To**: Route `/movie/:id/seats`; navigates to `/checkout`.

---

### Checkout.jsx (Page)
- **Location**: `src/pages/Checkout.jsx`
- **Purpose**: Simulates payment processing with customer details validation, UPI ID format checking, credit card formatting, and convenience fees.
- **Props**: None.
- **State/Hooks Used**:
  - `useNavigate` to navigate to `/confirmation` upon successful payment.
  - `useBooking` context to read current booking state and dispatch `ADD_BOOKING`.
  - `useState` for `paymentMethod` ("upi" | "card"), form fields (name, email, phone, upiId, cardNumber, expiry, cvv), validation errors, and `isProcessing` spinner.
- **Renders**:
  - Left column: Contact information inputs + Payment method selector tabs (UPI / Credit & Debit Card) + dummy input fields with auto-formatting.
  - Right column: Order summary card with movie poster, theatre details, seat badges, convenience fee, and "Pay & Confirm" button.
- **Connects To**: Route `/checkout`; redirects to `/confirmation` on payment success.

---

### Confirmation.jsx (Page)
- **Location**: `src/pages/Confirmation.jsx`
- **Purpose**: Displays the celebratory booking success screen, rendered digital ticket, and print action.
- **Props**: None.
- **State/Hooks Used**:
  - `useLocation` to retrieve `booking` passed via route navigation state.
  - `useBooking` context fallback to most recent booking in `bookingHistory`.
  - `useNavigate` to return to home or view bookings.
- **Renders**: Animated green success badge, confirmation headline, `TicketCard` with real scannable QR code, "Download/Print Ticket" button, "View All Bookings" button, and "Book Another Movie" button.
- **Connects To**: Route `/confirmation`.

---

### MyBookings.jsx (Page)
- **Location**: `src/pages/MyBookings.jsx`
- **Purpose**: User booking dashboard displaying all previous and active reservations stored in `localStorage`.
- **Props**: None.
- **State/Hooks Used**:
  - `useBooking` context to read `bookingHistory` and dispatch `CANCEL_BOOKING`, `CLEAR_HISTORY`.
  - `useState` for active tab ("active" | "all" | "cancelled"), `selectedTicketForModal` (to open modal preview), and `showClearConfirm` (clear history confirmation modal).
- **Renders**:
  - Dashboard stats (Total Bookings, Active Tickets, Total Spent).
  - Tab navigation (Active Tickets, Completed, Cancelled).
  - List of `BookingHistoryCard` components.
  - Clear history button (only removes completed/cancelled bookings, safeguarding active ones).
  - Modal ticket preview when "View Ticket" is clicked.
- **Connects To**: Route `/my-bookings`.

---

### Static / Informational Pages
- **`CancellationPolicy.jsx`** (`/cancellation-policy`, `/cancellation`): Outlines the 10-hour cancellation window, refund timeline, and step-by-step instructions.
- **`Terms.jsx`** (`/terms`): Displays ticketing terms, age ratings, cinema house rules, and legal limitations.
- **`Privacy.jsx`** (`/privacy`): Details local-only data storage, zero tracker usage, and user privacy guarantees.
- **`Contact.jsx`** (`/contact`): Customer support contact page with interactive enquiry form, direct phone/email support cards, and FAQ accordions.
- **`NotFound.jsx`** (`*`): 404 error page for unmatched routes.

---

## 4. Global State Management (BookingContext)

The application manages global state using React's **Context API (`BookingContext`)** paired with a **`useReducer`** pattern. This avoids prop drilling and ensures that booking details and history are accessible across all pages.

### State Structure
```javascript
{
  selectedCity: "Hyderabad",       // Active city ("Hyderabad", "Bengaluru", etc.)
  selectedMovie: null,             // Currently active movie object
  selectedTheatre: null,           // Currently active theatre object
  selectedShowtime: null,          // Selected showtime string (e.g. "06:30 PM")
  selectedDate: null,              // Selected ISO date string (e.g. "2026-08-31")
  selectedSeats: [],               // Array of selected seat objects [{ id, row, number, tier, price, type }]
  bookingHistory: []               // Array of completed/cancelled booking objects (synced to localStorage)
}
```

### Reducer Actions Explained

| Action Type | Payload | What It Does |
| :--- | :--- | :--- |
| **`SET_CITY`** | `city` (string) | Changes the current city. If changed, resets current movie/theatre selections. Saves to `localStorage`. |
| **`SET_MOVIE`** | `movie` (object) | Sets the active movie for the current booking session. |
| **`SET_THEATRE`** | `theatre` (object) | Sets the active cinema theatre. |
| **`SET_SHOWTIME`** | `showtime` (string) | Sets the selected showtime string. |
| **`SET_DATE`** | `date` (string) | Sets the selected booking date. |
| **`TOGGLE_SEAT`** | `seat` (object) | Adds the seat to `selectedSeats` if not present (capped at 6 max); removes it if already selected. |
| **`CLEAR_SEATS`** | None | Empties the `selectedSeats` array. |
| **`ADD_BOOKING`** | `booking` (object) | Prepends a newly confirmed booking to `bookingHistory` and persists it to `localStorage`. Clears active seat selections. |
| **`CANCEL_BOOKING`**| `bookingId` (string) | Updates the status of the specified booking to `"Cancelled"`, records cancellation timestamp, and updates `localStorage`. |
| **`CLEAR_HISTORY`** | None | Deletes all `"Completed"` and `"Cancelled"` bookings from history while preserving `"Active"` tickets. |
| **`RESET_CURRENT_BOOKING`** | None | Resets active movie, theatre, showtime, date, and seat selections to start fresh. |

---

## 5. Data Flow & Full User Journey

```mermaid
graph TD
    A[1. Home Page] -->|Search/Filter & Pick Movie| B[2. Movie Details Page]
    B -->|Select Date, Theatre & Showtime| C[3. Seat Selection Page]
    C -->|Choose up to 6 Seats| D[4. Checkout Page]
    D -->|Enter Contact & Pay Dummy Card/UPI| E[5. Confirmation Page]
    E -->|View / Print Scannable Ticket| F[Digital Ticket]
    E -->|Stored in localStorage| G[6. My Bookings Dashboard]
    G -->|Cancel within 10h window| H[Refund & Cancelled Status]
```

### Detailed Step-by-Step Flow:
1. **Browse & Filter (Home)**:
   - User arrives at `/` and sees the spotlight hero carousel with 5 featured blockbusters.
   - User can filter by Genre (e.g. Action) and Language (e.g. Telugu) or use the live search bar.
   - Clicking "Watch Trailer" opens the friendly in-app modal with a safe YouTube search button.
   - User clicks "Book Tickets" on any movie card.
2. **Select Showtime (Movie Details)**:
   - The app navigates to `/movie/:id` and loads movie synopsis, cast, and backdrop.
   - User selects one of the 7 dynamically generated upcoming dates.
   - User views multiplexes showing that movie in Hyderabad and picks a theatre + showtime (color-coded by availability).
   - User clicks "Proceed to Seat Selection".
3. **Pick Seats (Seat Selection)**:
   - The app navigates to `/movie/:id/seats`.
   - The interactive auditorium map displays Silver, Gold, and VIP couple sofa seats.
   - User selects up to 6 seats; the summary panel live-calculates ticket prices + 2% convenience fee.
   - User clicks "Proceed to Checkout".
4. **Payment Simulation (Checkout)**:
   - The app navigates to `/checkout`.
   - User fills in name, email, phone number, and chooses UPI ID or Card payment.
   - Clicking "Pay & Confirm" simulates a 1.2-second secure transaction.
5. **Confirmation & Digital Ticket (Confirmation)**:
   - The app creates a booking record with a unique ID (e.g. `MV-1725048200-482`) and stores it in `localStorage`.
   - The page renders `TicketCard` with an actual scannable QR code generated using `qrcode.react`.
   - User can click "Print Ticket" (`window.print()`).
6. **Manage Bookings (My Bookings)**:
   - Navigating to `/my-bookings` displays active and past tickets.
   - User can inspect ticket details or cancel active tickets if the showtime is more than 10 hours away.

---

## 6. Mock Data Structure & Availability Logic

### `src/data/movies.js`
Contains 15 movie records. Each record contains:
- `id` (number): Unique movie identifier.
- `title` (string): Movie name.
- `poster` (string): 2:3 portrait image URL for cards, tickets, and checkout.
- `posterFallback` (string): Backup image URL if the primary CDN fails.
- `backdrop` (string): 16:9/21:9 landscape still for banners.
- `genre` (array): List of genre strings (e.g. `["Action", "Drama"]`).
- `language` (string): Primary language (`Telugu`, `Hindi`, `English`).
- `rating` (number): IMDB-style rating out of 10.
- `duration` (string): Formatted runtime (e.g. `"203 min"`).
- `year` (number): Release year.
- `formats` (array): Supported formats (`["2D", "3D", "IMAX"]`).
- `description` (string): Full synopsis.
- `cast` (array): List of lead actors.
- `theatreIds` (array): IDs of theatres screening this movie.

### `src/data/theatres.js`
Contains 6 Hyderabad multiplex records (Prasads Multiplex, AMB Cinemas, PVR Next Galleria, INOX GVK One, Cinepolis CCPL, Asian Radhika Multiplex) with:
- `id`, `name`, `location`, `rating`, `screen` (e.g. "Screen 1 (IMAX Laser)").
- `formats` (e.g. `["2D", "3D", "IMAX"]`), `amenities` (e.g. `["Dolby Atmos", "Recliner Loungers", "Food Court"]`).
- `tiers` (Silver, Gold, VIP Recliners with specific price points).
- `showtimes` (e.g. `["09:30 AM", "01:15 PM", "05:00 PM", "08:45 PM", "10:30 PM"]`).

### Deterministic Seat Generation & Color Coding (`seatAvailability.js`)
Instead of using hardcoded or random seat maps that change on every re-render, Movieverse uses a **deterministic hashing algorithm**:
1. A unique string seed is created: `const seed = `${movieId}-${theatreId}-${showtime}-${dateStr}`;`
2. A simple 32-bit integer hash is calculated from the seed string:
   ```javascript
   function hashString(str) {
     let hash = 0;
     for (let i = 0; i < str.length; i++) {
       hash = (hash << 5) - hash + str.charCodeAt(i);
       hash |= 0;
     }
     return Math.abs(hash);
   }
   ```
3. Each seat's occupancy is computed by combining the seed hash with the seat's row and number. This ensures:
   - Changing the date or showtime produces a realistic, different pattern of taken seats.
   - Returning to the same date and showtime always displays the **exact same occupied seats**.
4. Showtime color coding:
   - **Green badge (≥ 50% available)**: "Available / Fast Filling"
   - **Yellow badge (20% – 49% available)**: "Filling Fast"
   - **Red badge (< 20% available)**: "Almost Full"

---

## 7. Key Features & Implementation Concepts

### 1. Ambient Blurred-Poster Hero Background
- **How it works**: Uses a 3-layer CSS stacking technique inspired by Spotify & Apple Music.
  - **Layer 1**: The active movie poster scaled up (`scale(1.25)`), blurred (`filter: blur(40px)`), and rendered with `opacity: 0.65` across the entire container.
  - **Layer 2**: Two dark gradient overlays (`bg-gradient-to-t from-black/90` and `bg-gradient-to-r from-black/80`) to ensure high text contrast.
  - **Layer 3**: Sharp, high-resolution foreground content (sharp 2:3 poster thumbnail, fluid title, badges, and buttons).

### 2. Curved Auditorium Seat Map with VIP Loungers
- **Curved Screen**: Rendered with pure CSS border-radius arc (`rounded-t-[100px]`) and a red ambient glow (`box-shadow: 0 -8px 24px -2px rgba(229, 9, 20, 0.35)`).
- **Tier Distances**:
  - Front rows (G-H): Silver tier (budget pricing).
  - Middle rows (C-F): Gold tier (prime viewing angle).
  - Back rows (A-B): VIP Single Recliners and double-wide **2-Seater Plush Couches / Sofas** (`🛋️`) for couples/VIPs.

### 3. Real Scannable QR Code Generation
- Generated on the client using `qrcode.react` (`QRCodeSVG`).
- Encodes a JSON payload containing the booking verification token:
  ```json
  {
    "app": "Movieverse",
    "bookingId": "MV-1725048200-482",
    "movie": "Kalki 2898 AD",
    "seats": ["C4", "C5"],
    "date": "2026-08-31",
    "showtime": "05:00 PM"
  }
  ```
- Any smartphone camera or QR scanner can scan the ticket directly off the screen.

### 4. Dynamic Date Selector
- Does not use hardcoded calendar dates.
- Uses `getUpcomingDates(7)` which reads `new Date()` from the client system and dynamically builds an array of the next 7 consecutive calendar dates with formatted weekdays (e.g. "Today", "Mon", "Tue"), month names, and ISO date strings.

### 5. 10-Hour Cancellation Policy Logic
- Users are allowed to cancel tickets up to 10 hours prior to the scheduled showtime.
- The app compares the combined showtime timestamp against `new Date().getTime()`:
  ```javascript
  const hoursUntilShow = (showtimeTimestamp - Date.now()) / (1000 * 60 * 60);
  const isCancellable = hoursUntilShow >= 10;
  ```
- If eligible, the user can cancel for a 100% refund, updating the status to "Cancelled". If within 10 hours, the cancellation button is disabled with an explanatory tooltip.

### 6. "Clear All" History Safety Rule
- The "Clear History" button in `MyBookings` only purges `"Completed"` and `"Cancelled"` bookings.
- `"Active"` upcoming bookings are strictly preserved so users never accidentally delete an active ticket.

### 7. City Availability Handling
- Shows a "Live" badge on Hyderabad and a "Coming Soon" badge on other metropolitan cities (Mumbai, Bengaluru, Chennai, Delhi, Pune).
- Selecting a coming-soon city cleanly displays `CityUnavailableState` with a one-click "Switch to Hyderabad" action.

### 8. "Trailer Not Available" Informational Modal
- To avoid broken iframe embeds or copyright liabilities from hosting third-party video players, all "Watch Trailer" triggers open `TrailerModal`.
- Dynamically injects the movie title into the friendly message and provides a gold "Search on YouTube" button that opens `https://www.youtube.com/results?search_query=[Movie+Title]+official+trailer` in a safe new tab.

### 9. Frosted Glass Navbar (`backdrop-blur`)
- Built using CSS `backdrop-filter: blur(24px)` and semi-transparent background (`bg-black/40 border-b border-white/10`).
- Content smoothly blurs as the user scrolls beneath the header.

---

## 8. Routing Table

| URL Route | Rendered Page Component | Dynamic Parameters | Purpose |
| :--- | :--- | :--- | :--- |
| **`/`** | `Home.jsx` | None | Landing page, hero carousel, search, genre/language filter, movie catalog. |
| **`/movie/:id`** | `MovieDetails.jsx` | `:id` (Movie ID, e.g. `1`, `4`) | Movie synopsis, cast, dynamic 7-day date selector, theatre & showtime picker. |
| **`/movie/:id/seats`**| `SeatSelection.jsx` | `:id` (Movie ID) | Interactive curved auditorium seat map, tier selection, live pricing. |
| **`/checkout`** | `Checkout.jsx` | None | Payment simulation (UPI/Card), contact information, convenience fee. |
| **`/confirmation`** | `Confirmation.jsx` | None | Booking success screen, printable digital ticket with scannable QR code. |
| **`/my-bookings`** | `MyBookings.jsx` | None | Booking history dashboard, active/past filter tabs, cancellation action. |
| **`/cancellation-policy`**<br>**`/cancellation`** | `CancellationPolicy.jsx` | None | 10-hour cancellation rules, refund breakdown, and FAQs. |
| **`/terms`** | `Terms.jsx` | None | Terms of service and ticketing rules. |
| **`/privacy`** | `Privacy.jsx` | None | Privacy policy and local data handling statement. |
| **`/contact`** | `Contact.jsx` | None | Support contact form, helpline numbers, email support, FAQs. |
| **`*`** | `NotFound.jsx` | Catch-all wildcard | 404 error page for non-existent URLs. |

---

## 9. Responsive Design Notes

### Breakpoints Used
- **Mobile (`< 640px`)**: Default styles without prefix. Optimized for 375px–414px viewports.
- **Small Tablet (`sm: 640px`)**: Side-by-side hero transitions, expanded grid columns (2 to 3 columns).
- **Tablet / Laptop (`md: 768px`)**: 4-column movie grid, visible slide navigation controls, desktop search width.
- **Desktop (`lg: 1024px` / `xl: 1280px`)**: 5-column movie grid, 3-column movie details layout with sticky sidebar.

### Specific Mobile Layout Solutions
1. **Hero Spotlight Carousel**:
   - Switched from fixed desktop side-by-side to responsive stacked layout (`flex flex-col sm:flex-row items-center sm:items-start`).
   - Sharp poster thumbnail uses `w-28 xs:w-32 sm:w-56 md:w-64 lg:w-72 aspect-[2/3]` so it scales proportionally on mobile instead of being hidden.
   - Container uses `min-h-[520px] sm:min-h-[440px]` so stacked badges, fluid title, and CTA buttons fit comfortably without vertical clipping.
2. **Seat Selection on Mobile**:
   - Seat map supports smooth horizontal panning and touch gestures.
   - Desktop sidebar converts into a **sticky bottom summary bar** with an expandable drawer so users can review selected seats without losing their scroll position.
3. **Mobile Drawer Navigation**:
   - Replaces desktop navigation bar with a smooth hamburger drawer menu that locks background scroll and auto-closes on route transitions.

---

## 10. Features Checklist

- [x] **Ambient Spotify-Style Hero Carousel**: 5 featured blockbusters with blurred backdrop and auto-advance.
- [x] **Live Real-Time Search**: Instant filtering by movie title and language as the user types.
- [x] **Genre & Language Filter Chips**: Filter by Action, Drama, Sci-Fi, Telugu, Hindi, English.
- [x] **City Selector Dropdown**: Hyderabad (Live) + 5 metropolitan cities with "Coming Soon" status.
- [x] **Curated Movie Catalog**: 15 blockbusters with dual fallback image URLs.
- [x] **Dynamic 7-Day Calendar**: Built from real system clock dates (`new Date()`).
- [x] **Multi-Theatre Showtimes**: 6 multiplexes with screen info, amenities, and availability color coding.
- [x] **Curved Auditorium Seating Map**: Left/Right blocks, center aisle, glowing screen indicator.
- [x] **Tiered Pricing**: Silver, Gold, and 2-Seater VIP Plush Lounger Couches (`🛋️`).
- [x] **Deterministic Occupancy Seeding**: Consistent occupied seats per date/showtime.
- [x] **6-Seat Selection Limit**: Toast alert warning if exceeding maximum allowable seats.
- [x] **Live Price Calculator**: Itemized subtotal by tier + 2% convenience fee.
- [x] **Dummy Payment Gateway**: Tabbed UPI (with format validation) and Credit Card (with auto-spacing).
- [x] **Digital Ticket with Scannable QR Code**: Generated via `qrcode.react` with ticket payload.
- [x] **Printable Ticket**: Styled with `@media print` CSS for clean hardcopy output.
- [x] **Booking History Sync**: Persisted in browser `localStorage`.
- [x] **10-Hour Cancellation Policy**: Time calculation preventing late cancellations while allowing full refunds earlier.
- [x] **"Clear History" Safe Action**: Only removes cancelled/completed bookings, safeguarding active tickets.
- [x] **"Trailer Not Available" Modal**: In-app notice with direct YouTube search query link.
- [x] **Responsive Mobile Layout**: Validated across 375px, 414px, tablet, and desktop screens.
- [x] **Legal & Support Pages**: Terms of Service, Privacy Policy, Cancellation Policy, Contact Support with FAQ.
- [x] **404 Not Found Page**: Friendly film-themed error page.

---

## 11. Known Limitations & Mocked Elements

1. **No Real Backend / Database**: All state persistence relies on browser `localStorage`. Clearing browser cache will reset booking history.
2. **Simulated Payment Processing**: No actual credit card charge or bank gateway is executed; payments succeed automatically after form validation.
3. **Deterministic Mock Data**: Seat availability and showtimes are generated algorithmically rather than fetched from real cinema APIs.
4. **No Direct Video Streaming**: In-app video playback is replaced by the `TrailerModal` to ensure copyright compliance and avoid broken iframe embeds.
5. **Single Live City**: Ticketing is currently enabled for Hyderabad cinemas; other cities display an informational "Coming Soon" state.

---
*End of Documentation. Maintained by the Movieverse Development Team.*
