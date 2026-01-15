'use client';

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { WaterStation } from '@/lib/types';
import {
  MapPin,
  Building2,
  Droplets,
  Navigation,
  Clock,
  Thermometer
} from 'lucide-react';
import { formatDistance, calculateDistance, calculateWalkingTime, getDirectionsUrl, getStatusVariant } from '@/lib/utils';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';

interface StationDetailDrawerProps {
  station: WaterStation | null;
  userLocation: [number, number] | null;
  open: boolean;
  onClose: () => void;
}

export function StationDetailDrawer({
  station,
  userLocation,
  open,
  onClose
}: StationDetailDrawerProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!station) return null;

  const distance = userLocation
    ? calculateDistance(
        userLocation[0],
        userLocation[1],
        station.location.lat,
        station.location.lng
      )
    : null;

  const walkTime = distance ? calculateWalkingTime(distance) : null;

  const content = (
    <div className="space-y-4">
      {/* Status Badge */}
      <div className="flex items-center justify-between">
        <Badge variant={getStatusVariant(station.status)} className="text-sm">
          {station.status.charAt(0).toUpperCase() + station.status.slice(1)}
        </Badge>
        <Badge variant="outline" className="text-sm">
          {station.locationType.charAt(0).toUpperCase() + station.locationType.slice(1)}
        </Badge>
      </div>

      {/* Location Details */}
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <Building2 className="w-5 h-5 text-slate-500 mt-0.5" />
          <div>
            <p className="font-medium">{station.building}</p>
            <p className="text-sm text-slate-600">{station.location.floor}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-slate-500 mt-0.5" />
          <p className="text-sm text-slate-600">{station.location.description}</p>
        </div>

        {/* Water Temperature Options */}
        <div className="flex items-start gap-3">
          <Thermometer className="w-5 h-5 text-slate-500 mt-0.5" />
          <div>
            <p className="text-sm font-medium mb-1">Available temperatures:</p>
            <div className="flex flex-wrap gap-1">
              {station.waterTemp.map((temp) => (
                <Badge key={temp} variant="secondary" className="text-xs">
                  {temp.charAt(0).toUpperCase() + temp.slice(1)}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Distance Information */}
        {distance !== null && walkTime !== null && (
          <div className="flex items-start gap-3">
            <Navigation className="w-5 h-5 text-slate-500 mt-0.5" />
            <div>
              <p className="text-sm">
                <span className="font-semibold text-primary">
                  {formatDistance(distance)}
                </span>{' '}
                away
              </p>
              <p className="text-xs text-slate-600">
                Approximately {walkTime} minute{walkTime !== 1 ? 's' : ''} walk
              </p>
            </div>
          </div>
        )}

        {/* Last Verified */}
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-slate-500 mt-0.5" />
          <div>
            <p className="text-sm text-slate-600">
              Last verified:{' '}
              <span className="font-medium">
                {format(new Date(station.lastVerified), 'MMM d, yyyy')}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Get Directions Button */}
      <Button
        className="w-full"
        size="lg"
        onClick={() => {
          window.open(
            getDirectionsUrl(station.location.lat, station.location.lng, station.name),
            '_blank'
          );
        }}
      >
        <Navigation className="w-4 h-4 mr-2" />
        Get Directions
      </Button>
    </div>
  );

  // Use Drawer for mobile, Dialog for desktop
  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onClose}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-primary" />
              {station.name}
            </DrawerTitle>
            <DrawerDescription>Water refill station details</DrawerDescription>
          </DrawerHeader>
          <div className="px-4 pb-8">{content}</div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-primary" />
            {station.name}
          </DialogTitle>
          <DialogDescription>Water refill station details</DialogDescription>
        </DialogHeader>
        <div>{content}</div>
      </DialogContent>
    </Dialog>
  );
}
