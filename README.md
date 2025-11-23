# EstateHub - Real Estate Website

A fully functional real estate website built with React, Vite, and Tailwind CSS, similar to Hemnet. This project includes property search, filtering, favorites, and agent dashboard features.

## Features

- 🏠 **Home Page** with advanced search bar
- 🔍 **Search Results** with comprehensive filters
- 📋 **Property Details** with image gallery, full description, and map
- ❤️ **Favorites** saved in localStorage
- 👤 **User Authentication** (Login/Signup)
- 🏢 **Agent Dashboard** for managing listings
- 🗺️ **Interactive Maps** using Leaflet
- 📱 **Fully Responsive** design

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Leaflet** - Maps integration

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout.jsx       # Main layout with header/footer
│   ├── SearchBar.jsx    # Advanced search component
│   ├── PropertyCard.jsx # Property listing card
│   ├── FilterSidebar.jsx # Filter sidebar
│   └── PropertyMap.jsx  # Leaflet map component
├── pages/               # Page components
│   ├── Home.jsx         # Home page
│   ├── SearchResults.jsx # Search results page
│   ├── PropertyDetails.jsx # Property detail page
│   ├── Login.jsx        # Login page
│   ├── Signup.jsx       # Signup page
│   ├── Favorites.jsx    # Favorites page
│   └── AgentDashboard.jsx # Agent dashboard
├── store/               # State management
│   └── useStore.js      # Zustand store
├── data/                # Mock data
│   └── mockProperties.js # Property data
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Features Overview

### Search & Filtering
- Live search by location, city, or address
- Filter by property type (house/apartment)
- Filter by listing type (sale/rent)
- Price range filtering
- Room and bathroom filtering
- Area (m²) filtering
- City/region filtering

### Property Details
- Image gallery with thumbnail navigation
- Full property description
- Property details (rooms, bathrooms, area)
- Building details (year built, floor, parking, etc.)
- Interactive map showing property location
- Agent contact information

### Favorites
- Save properties to favorites
- Favorites persist in localStorage
- View all favorites on dedicated page

### Authentication
- User login/signup
- Session management
- Protected routes (Agent Dashboard)

### Agent Dashboard
- View agent's listings
- Add new property listings (form UI)
- Edit/Delete listings (UI ready)

## Mock Data

The project includes 10 mock properties with:
- Various property types (houses, apartments)
- Different cities (Stockholm, Gothenburg, Malmö, Uppsala)
- Mix of sale and rent listings
- Complete property details and images

## Notes

- This is a training/demo project with mock data
- Authentication is simplified (no backend)
- Property images use Unsplash placeholder URLs
- Map uses OpenStreetMap tiles
- Favorites are stored in browser localStorage

## License

This project is for educational purposes.

