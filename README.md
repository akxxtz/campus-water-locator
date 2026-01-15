# Campus Water Refill Station Locator

A mobile-first web application for locating water refill stations on campus with an admin dashboard for managing stations. Built with Next.js 15, Leaflet maps, and an eco-friendly UI.

## Features

### User Features
- **Interactive Campus Map**: Full-screen responsive map with custom water drop markers
- **Real-time Filtering**: Search and filter stations by location, status, and water temperature
- **Geolocation**: "Near Me" button to find closest stations with distance and walking time
- **Station Details**: Detailed information drawer with directions to external map apps
- **Status Indicators**: Color-coded markers (Blue: Operational, Grey: Maintenance, Red: Empty)

### Admin Features
- **Secure Login**: Simple authentication system (demo: admin@campus.edu / admin123)
- **Station Management**: Full CRUD operations for water stations
- **Interactive Map Picker**: Click-to-select coordinates when adding/editing stations
- **Statistics Dashboard**: Real-time overview of station counts by status
- **Data Persistence**: Changes saved to localStorage for session persistence

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom eco-friendly theme
- **Components**: Shadcn UI
- **Icons**: Lucide React
- **Maps**: Leaflet with React-Leaflet
- **Date Handling**: date-fns

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
npm start
```

## Usage

### User Interface

1. **Browse Stations**: View all water stations on the interactive map
2. **Search**: Use the search bar to find stations by building or location name
3. **Filter**: Apply filters for location type, status, or water temperature
4. **Find Nearby**: Click the "Near Me" button to locate closest stations
5. **View Details**: Click any marker to see detailed station information
6. **Get Directions**: Use the "Get Directions" button to navigate using your preferred map app

### Admin Dashboard

1. **Login**: Navigate to `/admin/login`
   - Email: `admin@campus.edu`
   - Password: `admin123`

2. **Manage Stations**:
   - **Add**: Click "Add Station" and fill in the form
   - **Edit**: Click the edit icon on any station row
   - **Delete**: Click the delete icon and confirm
   - **Reset**: Use "Reset to Default" to restore original data

3. **Map Picker**: When adding/editing, click on the map to select coordinates

## Customization

### Campus Coordinates

Update campus center in `lib/data/mock-stations.ts`:

```typescript
export const CAMPUS_CENTER = {
  lat: YOUR_LATITUDE,
  lng: YOUR_LONGITUDE
};
```

### Mock Data

Edit station data in `lib/data/mock-stations.ts` to match your campus locations.

### Theme Colors

Modify colors in `app/globals.css` (CSS variables in `:root`).

## Data Persistence

- **User Side**: Reads from localStorage (merged with mock data)
- **Admin Side**: All changes saved to localStorage
- **Reset**: Admin can reset to default mock data

## Browser Compatibility

- Modern browsers with ES6+ support
- Geolocation API required for "Near Me" feature
- localStorage required for admin persistence
