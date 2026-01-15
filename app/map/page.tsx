'use client';

import { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { mockStations, CAMPUS_CENTER, DEFAULT_ZOOM } from '@/lib/data/mock-stations';
import { WaterStation, FilterState } from '@/lib/types';
import { SearchFilterBar } from '@/components/search-filter-bar';
import { NearMeButton } from '@/components/near-me-button';
import { StationDetailDrawer } from '@/components/station-detail-drawer';
import { Button } from '@/components/ui/button';
import { Shield } from 'lucide-react';
import Link from 'next/link';

// Dynamically import map component (client-side only)
const CampusMap = dynamic(
  () => import('@/components/map/campus-map').then((mod) => mod.CampusMap),
  { ssr: false }
);

export default function MapPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    locationType: 'all',
    status: 'all',
    waterTemp: 'all'
  });

  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([
    CAMPUS_CENTER.lat,
    CAMPUS_CENTER.lng
  ]);
  const [selectedStation, setSelectedStation] = useState<WaterStation | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [stations, setStations] = useState<WaterStation[]>(mockStations);

  // Load stations from localStorage on mount (for admin changes persistence)
  useEffect(() => {
    const storedStations = localStorage.getItem('waterStations');
    if (storedStations) {
      try {
        const parsed = JSON.parse(storedStations);
        // Check if localStorage data is outdated (fewer stations than mockStations)
        if (parsed.length < mockStations.length) {
          console.log('Updating localStorage with new station data');
          setStations(mockStations);
          localStorage.setItem('waterStations', JSON.stringify(mockStations));
        } else {
          setStations(parsed);
        }
      } catch (error) {
        console.error('Error loading stations from localStorage:', error);
        setStations(mockStations);
      }
    } else {
      setStations(mockStations);
    }
  }, []);

  // Filter stations based on filters
  const filteredStations = useMemo(() => {
    return stations.filter((station) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          station.name.toLowerCase().includes(searchLower) ||
          station.building.toLowerCase().includes(searchLower) ||
          station.location.description.toLowerCase().includes(searchLower) ||
          station.location.floor.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Location type filter
      if (filters.locationType !== 'all' && station.locationType !== filters.locationType) {
        return false;
      }

      // Status filter
      if (filters.status !== 'all' && station.status !== filters.status) {
        return false;
      }

      // Water temperature filter
      if (filters.waterTemp !== 'all' && !station.waterTemp.includes(filters.waterTemp)) {
        return false;
      }

      return true;
    });
  }, [stations, filters]);

  const handleLocationFound = (location: [number, number]) => {
    setUserLocation(location);
    setMapCenter(location);
  };

  const handleMarkerClick = (station: WaterStation) => {
    setSelectedStation(station);
    setDrawerOpen(true);
  };

  return (
    <div className="relative w-full h-screen">
      {/* Search and Filter Bar */}
      <SearchFilterBar filters={filters} onFilterChange={setFilters} />

      {/* Admin Link */}
      <Link href="/admin" className="absolute top-4 right-4 z-[1000]">
        <Button variant="outline" size="sm" className="bg-white shadow-lg">
          <Shield className="w-4 h-4 mr-2" />
          Admin
        </Button>
      </Link>

      {/* Map */}
      <CampusMap
        stations={filteredStations}
        center={mapCenter}
        zoom={DEFAULT_ZOOM}
        userLocation={userLocation}
        onMarkerClick={handleMarkerClick}
      />

      {/* Near Me Button */}
      <NearMeButton onLocationFound={handleLocationFound} />

      {/* Station Detail Drawer */}
      <StationDetailDrawer
        station={selectedStation}
        userLocation={userLocation}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      {/* Results Count */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-white rounded-lg shadow-lg px-4 py-2 text-sm">
        <span className="font-semibold text-primary">{filteredStations.length}</span>{' '}
        station{filteredStations.length !== 1 ? 's' : ''} found
      </div>
    </div>
  );
}
