'use client';

import { useState } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  Polygon,
} from '@react-google-maps/api';
import { Layers, Loader } from 'lucide-react';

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

const claimData = [
  {
    id: 'claim-1',
    status: 'Verified',
    state: 'Madhya Pradesh',
    path: [
      { lat: 23.5, lng: 79.5 },
      { lat: 24.0, lng: 80.0 },
      { lat: 23.0, lng: 80.5 },
    ],
  },
  {
    id: 'claim-2',
    status: 'Pending Review',
    state: 'Odisha',
    path: [
      { lat: 20.0, lng: 85.0 },
      { lat: 20.5, lng: 85.5 },
      { lat: 19.5, lng: 85.5 },
    ],
  },
  {
    id: 'claim-3',
    status: 'Rejected',
    state: 'Telangana',
    path: [
      { lat: 18.0, lng: 79.0 },
      { lat: 18.5, lng: 79.5 },
      { lat: 17.5, lng: 79.5 },
    ],
  },
  {
    id: 'claim-4',
    status: 'Verified',
    state: 'Tripura',
    path: [
      { lat: 23.8, lng: 91.5 },
      { lat: 24.0, lng: 91.8 },
      { lat: 23.6, lng: 91.8 },
    ],
  },
];

const farmlandData = [
  {
    id: 'farm-1',
    path: [
      { lat: 22.5, lng: 78.5 },
      { lat: 23.0, lng: 79.0 },
      { lat: 22.0, lng: 79.0 },
    ],
  },
  {
    id: 'farm-2',
    path: [
      { lat: 19.0, lng: 83.0 },
      { lat: 19.5, lng: 83.5 },
      { lat: 18.5, lng: 83.5 },
    ],
  },
];

const waterbodyData = [
  {
    id: 'water-1',
    path: [
      { lat: 21.0, lng: 81.0 },
      { lat: 21.5, lng: 81.5 },
      { lat: 20.5, lng: 81.5 },
    ],
  },
  {
    id: 'water-2',
    path: [
      { lat: 24.5, lng: 92.0 },
      { lat: 24.7, lng: 92.2 },
      { lat: 24.3, lng: 92.2 },
    ],
  },
];

const getStatusOptions = (status: string) => {
  switch (status) {
    case 'Verified':
      return {
        fillColor: '#22c55e',
        strokeColor: '#16a34a',
      };
    case 'Pending Review':
      return {
        fillColor: '#f59e0b',
        strokeColor: '#d97706',
      };
    case 'Rejected':
      return {
        fillColor: '#ef4444',
        strokeColor: '#dc2626',
      };
    default:
      return {
        fillColor: '#6b7280',
        strokeColor: '#4b5563',
      };
  }
};

const polygonOptions = {
  fillOpacity: 0.5,
  strokeWeight: 2,
  clickable: true,
  draggable: false,
  editable: false,
  geodesic: false,
  zIndex: 1,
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
              <Polygon
                key={claim.id}
                paths={claim.path}
                options={{
                  ...polygonOptions,
                  ...getStatusOptions(claim.status),
                }}
              />
            ))}
          {layers.farmlands &&
            farmlandData.map((farm) => (
              <Polygon
                key={farm.id}
                paths={farm.path}
                options={{
                  ...polygonOptions,
                  fillColor: '#ca8a04',
                  strokeColor: '#a16207',
                }}
              />
            ))}
          {layers.waterbodies &&
            waterbodyData.map((water) => (
              <Polygon
                key={water.id}
                paths={water.path}
                options={{
                  ...polygonOptions,
                  fillColor: '#3b82f6',
                  strokeColor: '#2563eb',
                }}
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
