'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { mockStations } from '@/lib/data/mock-stations';
import { WaterStation } from '@/lib/types';
import { StationTable } from '@/components/admin/station-table';
import { StationForm } from '@/components/admin/station-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Droplets, Plus, LogOut, RotateCcw, Home } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [stations, setStations] = useState<WaterStation[]>([]);
  const [editingStation, setEditingStation] = useState<WaterStation | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [stationToDelete, setStationToDelete] = useState<string | null>(null);

  // Check authentication
  useEffect(() => {
    const isAuth = localStorage.getItem('adminAuth');
    if (!isAuth) {
      router.push('/admin/login');
    }
  }, [router]);

  // Load stations from localStorage or use mock data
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
        console.error('Error loading stations:', error);
        setStations(mockStations);
      }
    } else {
      setStations(mockStations);
      localStorage.setItem('waterStations', JSON.stringify(mockStations));
    }
  }, []);

  // Save stations to localStorage whenever they change
  const saveStations = (updatedStations: WaterStation[]) => {
    setStations(updatedStations);
    localStorage.setItem('waterStations', JSON.stringify(updatedStations));
  };

  const handleAddStation = () => {
    setEditingStation(null);
    setFormOpen(true);
  };

  const handleEditStation = (station: WaterStation) => {
    setEditingStation(station);
    setFormOpen(true);
  };

  const handleDeleteStation = (stationId: string) => {
    setStationToDelete(stationId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (stationToDelete) {
      const updatedStations = stations.filter((s) => s.id !== stationToDelete);
      saveStations(updatedStations);
      setDeleteDialogOpen(false);
      setStationToDelete(null);
    }
  };

  const handleFormSubmit = (stationData: Omit<WaterStation, 'id'> & { id?: string }) => {
    if (stationData.id) {
      // Update existing station
      const updatedStations = stations.map((s) =>
        s.id === stationData.id ? { ...stationData, id: s.id } as WaterStation : s
      );
      saveStations(updatedStations);
    } else {
      // Add new station
      const newStation: WaterStation = {
        ...stationData,
        id: Date.now().toString()
      } as WaterStation;
      saveStations([...stations, newStation]);
    }

    setFormOpen(false);
    setEditingStation(null);
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all data to default? This cannot be undone.')) {
      saveStations(mockStations);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    router.push('/admin/login');
  };

  // Calculate statistics
  const stats = {
    total: stations.length,
    operational: stations.filter((s) => s.status === 'operational').length,
    maintenance: stations.filter((s) => s.status === 'maintenance').length,
    empty: stations.filter((s) => s.status === 'empty').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-green-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-full p-2">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-slate-600">Manage water refill stations</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Link href="/">
              <Button variant="outline" size="sm">
                <Home className="w-4 h-4 mr-2" />
                View Map
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Stations</CardDescription>
              <CardTitle className="text-3xl">{stats.total}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Operational</CardDescription>
              <CardTitle className="text-3xl text-sky-500">{stats.operational}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Under Maintenance</CardDescription>
              <CardTitle className="text-3xl text-slate-500">{stats.maintenance}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Empty</CardDescription>
              <CardTitle className="text-3xl text-red-500">{stats.empty}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Station Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Water Stations</CardTitle>
                <CardDescription>Manage all water refill station locations</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleResetData}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset to Default
                </Button>
                <Button onClick={handleAddStation}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Station
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <StationTable
              stations={stations}
              onEdit={handleEditStation}
              onDelete={handleDeleteStation}
            />
          </CardContent>
        </Card>

        {/* Add/Edit Station Dialog */}
        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle>
                {editingStation ? 'Edit Station' : 'Add New Station'}
              </DialogTitle>
            </DialogHeader>
            <StationForm
              station={editingStation}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setFormOpen(false);
                setEditingStation(null);
              }}
            />
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the water station.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
