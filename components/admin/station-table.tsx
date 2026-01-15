'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { WaterStation } from '@/lib/types';
import { Edit, Trash2, Search } from 'lucide-react';
import { format } from 'date-fns';
import { getStatusVariant } from '@/lib/utils';
import { useState, useMemo } from 'react';

interface StationTableProps {
  stations: WaterStation[];
  onEdit: (station: WaterStation) => void;
  onDelete: (stationId: string) => void;
}

export function StationTable({ stations, onEdit, onDelete }: StationTableProps) {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'name' | 'building' | 'status' | 'lastVerified'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const filteredAndSortedStations = useMemo(() => {
    let filtered = stations;

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = stations.filter(
        (station) =>
          station.name.toLowerCase().includes(searchLower) ||
          station.building.toLowerCase().includes(searchLower) ||
          station.location.description.toLowerCase().includes(searchLower)
      );
    }

    // Sort
    return [...filtered].sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortField) {
        case 'name':
          aValue = a.name;
          bValue = b.name;
          break;
        case 'building':
          aValue = a.building;
          bValue = b.building;
          break;
        case 'status':
          aValue = a.status;
          bValue = b.status;
          break;
        case 'lastVerified':
          aValue = new Date(a.lastVerified).getTime();
          bValue = new Date(b.lastVerified).getTime();
          break;
        default:
          aValue = a.name;
          bValue = b.name;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortDirection === 'asc'
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });
  }, [stations, search, sortField, sortDirection]);

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input
          type="text"
          placeholder="Search stations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => handleSort('name')}
              >
                Name {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => handleSort('building')}
              >
                Building {sortField === 'building' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead>Location Type</TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => handleSort('status')}
              >
                Status {sortField === 'status' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead
                className="cursor-pointer hover:bg-slate-50"
                onClick={() => handleSort('lastVerified')}
              >
                Last Updated {sortField === 'lastVerified' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedStations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-slate-500 py-8">
                  No stations found
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSortedStations.map((station) => (
                <TableRow key={station.id}>
                  <TableCell className="font-medium">{station.name}</TableCell>
                  <TableCell>{station.building}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {station.locationType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(station.status)} className="capitalize">
                      {station.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">
                    {format(new Date(station.lastVerified), 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onEdit(station)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onDelete(station.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Results Count */}
      <div className="text-sm text-slate-600">
        Showing {filteredAndSortedStations.length} of {stations.length} stations
      </div>
    </div>
  );
}
