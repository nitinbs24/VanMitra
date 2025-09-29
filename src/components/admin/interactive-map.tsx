'use client';

import { useState } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  MarkerF,
} from '@react-google-maps/api';
import { Layers, Loader, Leaf, Droplet } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';

type LayerVisibility = {
  claims: boolean;
  farmlands: boolean;
  waterbodies: boolean;
};

const mapContainerStyle = {
  height: '500px',
  width: '100%',
};

const center = {
  lat: 21.5,
  lng: 82.5,
};

// More detailed claim data with point locations
const claimData = [
  { id: 'claim-1', status: 'Verified', state: 'Madhya Pradesh', pos: { lat: 23.5, lng: 79.5 } },
  { id: 'claim-2', status: 'Pending Review', state: 'Odisha', pos: { lat: 20.2, lng: 85.0 } },
  { id: 'claim-3', status: 'Rejected', state: 'Telangana', pos: { lat: 18.0, lng: 79.2 } },
  { id: 'claim-4', status: 'Verified', state: 'Tripura', pos: { lat: 23.8, lng: 91.5 } },
  { id: 'claim-5', status: 'Verified', state: 'Madhya Pradesh', pos: { lat: 23.7, lng: 79.8 } },
  { id: 'claim-6', status: 'Pending Review', state: 'Odisha', pos: { lat: 20.8, lng: 85.3 } },
  { id: 'claim-7', status: 'Rejected', state: 'Telangana', pos: { lat: 18.3, lng: 79.7 } },
  { id: 'claim-8', status: 'Verified', state: 'Tripura', pos: { lat: 23.9, lng: 91.7 } },
  { id: 'claim-9', status: 'Pending Review', state: 'Madhya Pradesh', pos: { lat: 24.1, lng: 79.1 } },
  { id: 'claim-10', status: 'Rejected', state: 'Odisha', pos: { lat: 19.9, lng: 84.8 } },
];

const farmlandData = [
  { id: 'farm-1', pos: { lat: 22.5, lng: 78.5 } },
  { id: 'farm-2', pos: { lat: 19.0, lng: 83.0 } },
  { id: 'farm-3', pos: { lat: 22.8, lng: 78.9 } },
  { id: 'farm-4', pos: { lat: 19.3, lng: 83.3 } },
];

const waterbodyData = [
  { id: 'water-1', pos: { lat: 21.0, lng: 81.0 } },
  { id: 'water-2', pos: { lat: 24.5, lng: 92.0 } },
  { id: 'water-3', pos: { lat: 21.3, lng: 81.3 } },
  { id: 'water-4', pos: { lat: 24.7, lng: 92.2 } },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Verified':
      return '#22c55e'; // green-500
    case 'Pending Review':
      return '#f59e0b'; // amber-500
    case 'Rejected':
      return '#ef4444'; // red-500
    default:
      return '#6b7280'; // gray-500
  }
};

type Libraries = ('drawing' | 'geometry' | 'localContext' | 'places' | 'visualization')[];
const libraries: Libraries = ['drawing', 'geometry', 'places'];

export function InteractiveMap() {
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey,
    libraries,
  });

  const [layers, setLayers] = useState<LayerVisibility>({
    claims: true,
    farmlands: true,
    waterbodies: true,
  });

  const handleLayerToggle = (layer: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  if (!googleMapsApiKey) {
    return (
      <div className="flex h-[500px] w-full items-center justify-center rounded-md bg-destructive/10 text-destructive">
        Google Maps API key is missing. Please add it to your environment variables.
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex h-[500px] w-full items-center justify-center rounded-md bg-destructive/10 text-destructive">
        Error loading map. Please check your API key and ensure the 'Maps JavaScript API' is enabled in the Google Cloud Console.
      </div>
    );
  }
  
  // Generates SVG for a colored dot
  const getClaimIcon = (color: string) => {
    if (!window.google) return null;
    return {
      url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="${color}" stroke="white" stroke-width="10" /></svg>`,
      scaledSize: new window.google.maps.Size(12, 12),
      anchor: new window.google.maps.Point(6, 6),
    };
  };

  const farmlandsIcon = {
    url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23ca8a04" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-leaf"><path d="M11 20A7 7 0 0 1 4 13H2a10 10 0 0 0 10 10zM2 13a10 10 0 0 1 10-10 10 10 0 0 1 10 10h-2a7 7 0 0 0-7-7 7 7 0 0 0-7 7z"/></svg>`,
    scaledSize: isLoaded ? new window.google.maps.Size(24, 24) : undefined,
    anchor: isLoaded ? new window.google.maps.Point(12, 12) : undefined,
  };

  const waterbodiesIcon = {
    url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%233b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-droplet"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>`,
    scaledSize: isLoaded ? new window.google.maps.Size(24, 24) : undefined,
    anchor: isLoaded ? new window.google.maps.Point(12, 12) : undefined,
  };

  return (
    <div className="relative h-[500px] w-full rounded-md bg-muted overflow-hidden">
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={5}
          mapTypeId="satellite"
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}
        >
          {layers.claims &&
            claimData.map((claim) => (
              <MarkerF
                key={claim.id}
                position={claim.pos}
                icon={getClaimIcon(getStatusColor(claim.status)) ?? undefined}
                title={`Claim ${claim.id}: ${claim.status}`}
              />
            ))}
          {layers.farmlands &&
            farmlandData.map((farm) => (
              <MarkerF
                key={farm.id}
                position={farm.pos}
                icon={farmlandsIcon as any}
                title="Farmland"
              />
            ))}
          {layers.waterbodies &&
            waterbodyData.map((water) => (
              <MarkerF
                key={water.id}
                position={water.pos}
                icon={waterbodiesIcon as any}
                title="Waterbody"
              />
            ))}
        </GoogleMap>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Loader className="h-8 w-8 animate-spin" />
        </div>
      )}

      {/* Interactive Controls */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="secondary" className="absolute top-4 right-4">
            <Layers className="mr-2 h-4 w-4" />
            Layers
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-4" align="end">
          <div className="space-y-4">
            <h4 className="font-medium leading-none">Map Layers</h4>
            <div className="flex items-center justify-between">
              <Label htmlFor="claims-layer">Claim Status</Label>
              <Switch
                id="claims-layer"
                checked={layers.claims}
                onCheckedChange={() => handleLayerToggle('claims')}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="farmlands-layer">Farmlands</Label>
              <Switch
                id="farmlands-layer"
                checked={layers.farmlands}
                onCheckedChange={() => handleLayerToggle('farmlands')}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="waterbodies-layer">Waterbodies</Label>
              <Switch
                id="waterbodies-layer"
                checked={layers.waterbodies}
                onCheckedChange={() => handleLayerToggle('waterbodies')}
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
