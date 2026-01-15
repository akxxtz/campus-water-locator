'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Navigation, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NearMeButtonProps {
  onLocationFound: (location: [number, number]) => void;
}

export function NearMeButton({ onLocationFound }: NearMeButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location: [number, number] = [
          position.coords.latitude,
          position.coords.longitude
        ];
        onLocationFound(location);
        setLoading(false);
      },
      (error) => {
        setError('Unable to get your location');
        setLoading(false);
        console.error('Geolocation error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  };

  return (
    <div className="fixed bottom-24 right-4 z-[1000] flex flex-col items-end gap-2">
      <Button
        size="lg"
        onClick={handleGetLocation}
        disabled={loading}
        className={cn(
          "rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all",
          "bg-primary hover:bg-primary/90"
        )}
        title="Find my location"
      >
        {loading ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : (
          <Navigation className="w-6 h-6" />
        )}
      </Button>

      {error && (
        <div className="bg-destructive text-destructive-foreground px-3 py-2 rounded-md text-xs shadow-lg max-w-[200px]">
          {error}
        </div>
      )}
    </div>
  );
}
