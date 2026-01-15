'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { WaterStation, StationStatus, LocationType, WaterTemp } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

const MapPicker = dynamic(
  () => import('./map-picker').then((mod) => mod.MapPicker),
  { ssr: false }
);

interface StationFormProps {
  station?: WaterStation | null;
  onSubmit: (station: Omit<WaterStation, 'id'> & { id?: string }) => void;
  onCancel: () => void;
}

export function StationForm({ station, onSubmit, onCancel }: StationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    building: '',
    lat: 3.1192,
    lng: 101.6550,
    floor: '',
    description: '',
    status: 'operational' as StationStatus,
    locationType: 'faculty' as LocationType,
    waterTemp: [] as WaterTemp[]
  });

  useEffect(() => {
    if (station) {
      setFormData({
        name: station.name,
        building: station.building,
        lat: station.location.lat,
        lng: station.location.lng,
        floor: station.location.floor,
        description: station.location.description,
        status: station.status,
        locationType: station.locationType,
        waterTemp: station.waterTemp
      });
    }
  }, [station]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const stationData: Omit<WaterStation, 'id'> & { id?: string } = {
      ...(station?.id && { id: station.id }),
      name: formData.name,
      building: formData.building,
      location: {
        lat: formData.lat,
        lng: formData.lng,
        floor: formData.floor,
        description: formData.description
      },
      status: formData.status,
      locationType: formData.locationType,
      waterTemp: formData.waterTemp,
      lastVerified: new Date().toISOString()
    };

    onSubmit(stationData);
  };

  const toggleWaterTemp = (temp: WaterTemp) => {
    setFormData((prev) => ({
      ...prev,
      waterTemp: prev.waterTemp.includes(temp)
        ? prev.waterTemp.filter((t) => t !== temp)
        : [...prev.waterTemp, temp]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="space-y-4">
        <h3 className="font-semibold">Basic Information</h3>

        <div>
          <label htmlFor="name" className="text-sm font-medium block mb-2">
            Station Name *
          </label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Main Library Station"
            required
          />
        </div>

        <div>
          <label htmlFor="building" className="text-sm font-medium block mb-2">
            Building *
          </label>
          <Input
            id="building"
            value={formData.building}
            onChange={(e) => setFormData({ ...formData, building: e.target.value })}
            placeholder="e.g., Central Library"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="locationType" className="text-sm font-medium block mb-2">
              Location Type *
            </label>
            <Select
              value={formData.locationType}
              onValueChange={(value) =>
                setFormData({ ...formData, locationType: value as LocationType })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="residential">Residential</SelectItem>
                <SelectItem value="faculty">Faculty</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="status" className="text-sm font-medium block mb-2">
              Status *
            </label>
            <Select
              value={formData.status}
              onValueChange={(value) =>
                setFormData({ ...formData, status: value as StationStatus })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="operational">Operational</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="empty">Empty</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Location Details */}
      <div className="space-y-4">
        <h3 className="font-semibold">Location Details</h3>

        <div>
          <label htmlFor="floor" className="text-sm font-medium block mb-2">
            Floor *
          </label>
          <Input
            id="floor"
            value={formData.floor}
            onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
            placeholder="e.g., Level 2"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="text-sm font-medium block mb-2">
            Description *
          </label>
          <Input
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="e.g., Near the elevator, beside restrooms"
            required
          />
        </div>
      </div>

      {/* Coordinates */}
      <div className="space-y-4">
        <h3 className="font-semibold">Coordinates</h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="lat" className="text-sm font-medium block mb-2">
              Latitude *
            </label>
            <Input
              id="lat"
              type="number"
              step="any"
              value={formData.lat}
              onChange={(e) => setFormData({ ...formData, lat: parseFloat(e.target.value) })}
              required
            />
          </div>

          <div>
            <label htmlFor="lng" className="text-sm font-medium block mb-2">
              Longitude *
            </label>
            <Input
              id="lng"
              type="number"
              step="any"
              value={formData.lng}
              onChange={(e) => setFormData({ ...formData, lng: parseFloat(e.target.value) })}
              required
            />
          </div>
        </div>

        <MapPicker
          lat={formData.lat}
          lng={formData.lng}
          onLocationSelect={(lat, lng) => setFormData({ ...formData, lat, lng })}
        />
      </div>

      {/* Water Temperature */}
      <div className="space-y-4">
        <h3 className="font-semibold">Water Temperature Options *</h3>
        <div className="flex flex-wrap gap-2">
          {(['hot', 'cold', 'room'] as WaterTemp[]).map((temp) => (
            <Badge
              key={temp}
              variant={formData.waterTemp.includes(temp) ? 'default' : 'outline'}
              className="cursor-pointer capitalize"
              onClick={() => toggleWaterTemp(temp)}
            >
              {temp === 'room' ? 'Room Temp' : temp}
              {formData.waterTemp.includes(temp) && <X className="w-3 h-3 ml-1" />}
            </Badge>
          ))}
        </div>
        {formData.waterTemp.length === 0 && (
          <p className="text-xs text-destructive">Please select at least one temperature option</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t">
        <Button type="submit" className="flex-1" disabled={formData.waterTemp.length === 0}>
          {station ? 'Update Station' : 'Add Station'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
