'use client';

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapPickerProps {
  lat: number;
  lng: number;
  onLocationSelect: (lat: number, lng: number) => void;
}

function LocationMarker({ lat, lng, onLocationSelect }: MapPickerProps) {
  const [position, setPosition] = useState<[number, number]>([lat, lng]);

  useEffect(() => {
    setPosition([lat, lng]);
  }, [lat, lng]);

  useMapEvents({
    click(e) {
      const newPosition: [number, number] = [e.latlng.lat, e.latlng.lng];
      setPosition(newPosition);
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });

  const icon = L.icon({
    iconUrl: 'data:image/svg+xml;base64,' + btoa(`
      <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C16 0 0 16 0 26C0 32.6274 7.16344 38 16 38C24.8366 38 32 32.6274 32 26C32 16 16 0 16 0Z" fill="#10B981"/>
        <path d="M16 0C16 0 0 16 0 26C0 32.6274 7.16344 38 16 38C24.8366 38 32 32.6274 32 26C32 16 16 0 16 0Z" stroke="#059669" stroke-width="2"/>
        <circle cx="11" cy="22" r="2" fill="white" opacity="0.5"/>
      </svg>
    `),
    iconSize: [32, 40],
    iconAnchor: [16, 40]
  });

  return <Marker position={position} icon={icon} />;
}

export function MapPicker({ lat, lng, onLocationSelect }: MapPickerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-64 bg-slate-100 rounded-md flex items-center justify-center">
        <p className="text-slate-600">Loading map...</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-sm text-slate-600">
        Click on the map to select coordinates
      </p>
      <div className="w-full h-64 rounded-md overflow-hidden border">
        <MapContainer
          center={[lat, lng]}
          zoom={16}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker lat={lat} lng={lng} onLocationSelect={onLocationSelect} />
        </MapContainer>
      </div>
    </div>
  );
}
