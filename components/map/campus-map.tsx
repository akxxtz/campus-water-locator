'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { WaterStation } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Navigation, Droplets, MapPin } from 'lucide-react';
import { formatDistance, calculateDistance, calculateWalkingTime, getDirectionsUrl, getStatusVariant } from '@/lib/utils';

interface CampusMapProps {
  stations: WaterStation[];
  center: [number, number];
  zoom: number;
  userLocation: [number, number] | null;
  onMarkerClick: (station: WaterStation) => void;
}

// Component to update map view when center changes
function ChangeMapView({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
}

export function CampusMap({ stations, center, zoom, userLocation, onMarkerClick }: CampusMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Create custom icons
  const createCustomIcon = (status: string) => {
    const iconUrl = status === 'operational'
      ? '/icons/water-drop-blue.svg'
      : status === 'maintenance'
      ? '/icons/water-drop-grey.svg'
      : '/icons/water-drop-red.svg';

    return L.icon({
      iconUrl,
      iconSize: [32, 40],
      iconAnchor: [16, 40],
      popupAnchor: [0, -40]
    });
  };

  // User location icon
  const userIcon = L.icon({
    iconUrl: 'data:image/svg+xml;base64,' + btoa(`
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="8" fill="#3B82F6" stroke="white" stroke-width="2"/>
        <circle cx="12" cy="12" r="4" fill="white"/>
      </svg>
    `),
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <Droplets className="w-12 h-12 mx-auto mb-2 text-sky-500 animate-pulse" />
          <p className="text-slate-600">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="w-full h-full"
      zoomControl={true}
    >
      <ChangeMapView center={center} zoom={zoom} />

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Water station markers */}
      {stations.map((station) => (
        <Marker
          key={station.id}
          position={[station.location.lat, station.location.lng]}
          icon={createCustomIcon(station.status)}
          eventHandlers={{
            click: () => onMarkerClick(station)
          }}
        >
          <Popup>
            <div className="p-2 min-w-[200px]">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-sm">{station.name}</h3>
                <Badge variant={getStatusVariant(station.status)} className="text-xs">
                  {station.status}
                </Badge>
              </div>

              <div className="space-y-1 text-xs text-slate-600 mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{station.building}</span>
                </div>
                <p>{station.location.floor}</p>
                <p>{station.location.description}</p>
              </div>

              {userLocation && (
                <div className="text-xs text-slate-600 mb-2">
                  {(() => {
                    const distance = calculateDistance(
                      userLocation[0],
                      userLocation[1],
                      station.location.lat,
                      station.location.lng
                    );
                    const walkTime = calculateWalkingTime(distance);
                    return (
                      <p>
                        <strong>{formatDistance(distance)}</strong> away (~{walkTime} min walk)
                      </p>
                    );
                  })()}
                </div>
              )}

              <Button
                size="sm"
                className="w-full"
                onClick={() => {
                  window.open(
                    getDirectionsUrl(station.location.lat, station.location.lng, station.name),
                    '_blank'
                  );
                }}
              >
                <Navigation className="w-3 h-3 mr-1" />
                Get Directions
              </Button>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* User location marker */}
      {userLocation && (
        <Marker position={userLocation} icon={userIcon}>
          <Popup>
            <div className="p-2">
              <p className="font-semibold text-sm">Your Location</p>
            </div>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}
