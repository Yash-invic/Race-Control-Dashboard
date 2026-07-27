# IITB Racing | Race Control Dashboard

A responsive, high-density telemetry and race management dashboard designed for the Formula Student pit-wall. This application tracks live weekend sessions, driver standings, and constructor data.

## 🚀 Features & Implementation

- **Live Session Tracking & Countdown:** Calculates time remaining to the next scheduled Grand Prix session. *Assumption: If the OpenF1 API returns only historical data for the current season, the countdown defaults to the latest available session or uses a 7-day mock forward-projection to demonstrate timer logic.*
- **Driver & Constructor Standings:** Live WDC tracking with interactive modals displaying deeper driver profiles, nationality, and race wins.
- **Client-Side Search & Filtering:** High-performance, zero-latency search through the standings table without triggering additional network requests.
- **Persistent Storage:** A LocalStorage-backed "Favorites" system allows race engineers to pin specific drivers, persisting across browser reloads.
- **Dark Mode UI:** A strict, low-glare "carbon fiber and racing red" design system optimized for outdoor pit-lane visibility.

## 🛠️ Technical Stack
- **Frontend Framework:** React (Vite)
- **Styling:** Tailwind CSS v4
- **Data Source:** OpenF1 API (REST)

## ⚙️ Local Development Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
