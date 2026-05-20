# AlUla Live Map 🗺️

A React web application for discovering events, heritage sites, and hidden gems in **AlUla, Saudi Arabia**.

## 📋 Project Overview

AlUla Live Map helps visitors discover where events and attractions are happening in AlUla. The app shows users what is happening, where it is happening, when it starts, and how to get there — all through one interactive map-based experience.

### Problem Solved

Event and place information in AlUla is scattered across several websites, social media posts, and map apps. AlUla Live Map combines everything into a single, intuitive web application.

## ✨ Features

- **Interactive Map** — Google Maps embed showing AlUla with color-coded category pins
- **Events Feed** — Browse all upcoming events with search, sort (date/price/name), and category filters
- **Places Browser** — Explore heritage sites, nature spots, restaurants, and shopping areas
- **Event Details** — Full event pages with venue info, pricing, live weather data, and Google Maps directions
- **User Authentication** — Firebase Email/Password authentication (sign in & register with form validation)
- **Protected Routes** — Saved events page is accessible only to authenticated users
- **Save & Plan** — Authenticated users can save/unsave events with a heart button
- **Weather API Integration** — Live weather data fetched from Open-Meteo API for each venue
- **Responsive Design** — Works on desktop, tablet, and mobile screens
- **Accessible** — Semantic HTML, ARIA labels, alt text on images, keyboard navigation

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 | Component-based UI |
| Styling | CSS (custom) | Responsive design with dark theme |
| Authentication | Firebase Auth | Email/Password sign in & registration |
| Maps | Google Maps Embed | Interactive AlUla map |
| Weather API | Open-Meteo | Live weather data (free, no API key) |
| Navigation | Google Maps Directions | External directions links |

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/alula-live-map.git

# Navigate to project directory
cd alula-live-map

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure

```
alula-live-map/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js / Navbar.css
│   │   ├── Footer.js / Footer.css
│   │   ├── EventCard.js / EventCard.css
│   │   └── CategoryBar.js / CategoryBar.css
│   ├── pages/
│   │   ├── HomePage.js / HomePage.css
│   │   ├── EventsPage.js / EventsPage.css
│   │   ├── PlacesPage.js
│   │   ├── DetailPage.js / DetailPage.css
│   │   ├── LoginPage.js / LoginPage.css
│   │   └── SavedPage.js / SavedPage.css
│   ├── firebase.js          ← Firebase configuration
│   ├── AuthContext.js        ← Authentication context provider
│   ├── data.js               ← Events and places dataset
│   ├── App.js / App.css
│   └── index.js
├── package.json
└── README.md
```

## 📸 Screenshots

### Home Page — Hero & Map
The landing page features a hero section, category filters, and an interactive Google Map of AlUla with color-coded event pins.

### Events Feed
A searchable, sortable, and filterable list of all upcoming events.

### Event Details
Each event shows full details including description, venue, pricing, live weather data, and Google Maps directions.

### Authentication (Firebase)
Sign in / Register forms with real-time validation. Powered by Firebase Email/Password authentication.

### Saved Events (Protected Route)
Authenticated users can save events and view them in a personal collection. Unauthenticated users see a sign-in prompt.

## 🏗️ Deployment (GitHub Pages)

```bash
npm install gh-pages --save-dev
npm run deploy
```

## 👥 Team Members

| Member | Role | Responsibilities |
|--------|------|-----------------|
| **Yazan** (Team Lead) | Full-Stack Lead & PM | System architecture, React setup, Firebase integration, GitHub workflow |
| **Faris** | Frontend & Map Developer | Map interface, event feed, filters, UI components, testing |
| **Yousaf** | Data & UX Designer | Event dataset, mockups, saved events feature, user testing |

## 🎓 Course Info

**King Abdulaziz University** — Faculty of Computing & Information Technology

Web Development Course — April 2026

## 📄 License

This project is for educational purposes.
