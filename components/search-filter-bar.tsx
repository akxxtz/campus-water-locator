'use client';

import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter } from 'lucide-react';
import { FilterState, LocationType, StationStatus, WaterTemp } from '@/lib/types';

interface SearchFilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export function SearchFilterBar({ filters, onFilterChange }: SearchFilterBarProps) {
  return (
    <div className="absolute top-4 left-4 right-4 z-[1000] bg-white rounded-lg shadow-lg p-4 space-y-3">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input
          type="text"
          placeholder="Search buildings, locations..."
          value={filters.search}
          onChange={(e) =>
            onFilterChange({ ...filters, search: e.target.value })
          }
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {/* Location Type Filter */}
        <Select
          value={filters.locationType}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              locationType: value as LocationType | 'all'
            })
          }
        >
          <SelectTrigger className="w-full">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Location Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="residential">Residential</SelectItem>
            <SelectItem value="faculty">Faculty</SelectItem>
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select
          value={filters.status}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              status: value as StationStatus | 'all'
            })
          }
        >
          <SelectTrigger className="w-full">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="operational">Operational</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
            <SelectItem value="empty">Empty</SelectItem>
          </SelectContent>
        </Select>

        {/* Water Temperature Filter */}
        <Select
          value={filters.waterTemp}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              waterTemp: value as WaterTemp | 'all'
            })
          }
        >
          <SelectTrigger className="w-full">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Water Temp" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Temperatures</SelectItem>
            <SelectItem value="hot">Hot Water</SelectItem>
            <SelectItem value="cold">Cold Water</SelectItem>
            <SelectItem value="room">Room Temp</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Active Filters Count */}
      {(filters.search ||
        filters.locationType !== 'all' ||
        filters.status !== 'all' ||
        filters.waterTemp !== 'all') && (
        <div className="text-xs text-slate-600 flex items-center justify-between">
          <span>Filters active</span>
          <button
            onClick={() =>
              onFilterChange({
                search: '',
                locationType: 'all',
                status: 'all',
                waterTemp: 'all'
              })
            }
            className="text-primary hover:underline"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
