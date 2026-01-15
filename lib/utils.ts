import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param lat1 - Latitude of first point
 * @param lng1 - Longitude of first point
 * @param lat2 - Latitude of second point
 * @param lng2 - Longitude of second point
 * @returns Distance in meters
 */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Distance in meters
}

/**
 * Calculate walking time based on distance
 * Assumes average walking speed of 80 meters/minute
 * @param distance - Distance in meters
 * @returns Walking time in minutes
 */
export function calculateWalkingTime(distance: number): number {
  const walkingSpeed = 80; // meters per minute
  return Math.round(distance / walkingSpeed);
}

/**
 * Format distance for display
 * @param distance - Distance in meters
 * @returns Formatted string (e.g., "250m" or "1.2km")
 */
export function formatDistance(distance: number): string {
  if (distance < 1000) {
    return `${Math.round(distance)}m`;
  }
  return `${(distance / 1000).toFixed(1)}km`;
}

/**
 * Get directions URL based on platform
 * @param lat - Destination latitude
 * @param lng - Destination longitude
 * @param label - Location label
 * @returns URL for navigation app
 */
export function getDirectionsUrl(lat: number, lng: number, label: string): string {
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);

  if (isIOS) {
    return `maps://maps.apple.com/?daddr=${lat},${lng}&dirflg=w&t=m&q=${encodeURIComponent(label)}`;
  } else if (isAndroid) {
    return `google.navigation:q=${lat},${lng}`;
  } else {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=walking`;
  }
}

/**
 * Get status color for UI
 * @param status - Station status
 * @returns Tailwind color class
 */
export function getStatusColor(status: string): string {
  switch (status) {
    case 'operational':
      return 'bg-sky-500'; // Blue
    case 'maintenance':
      return 'bg-slate-500'; // Grey
    case 'empty':
      return 'bg-red-500'; // Red
    default:
      return 'bg-slate-500';
  }
}

/**
 * Get status badge variant
 * @param status - Station status
 * @returns Badge variant
 */
export function getStatusVariant(status: string): "default" | "secondary" | "destructive" {
  switch (status) {
    case 'operational':
      return 'default';
    case 'maintenance':
      return 'secondary';
    case 'empty':
      return 'destructive';
    default:
      return 'secondary';
  }
}
