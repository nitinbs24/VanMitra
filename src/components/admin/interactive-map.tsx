
'use client';

import { useState } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  MarkerF,
  PolygonF,
} from '@react-google-maps/api';
import { Layers, Loader, Leaf, Droplet, Building } from 'lucide-react';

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
  settlements: boolean;
};

const mapContainerStyle = {
  height: '500px',
  width: '100%',
};

const center = {
  lat: 20.5,
  lng: 84.5,
};

const claimData = [
    { id: 'claim-2', status: 'Pending Review', state: 'Odisha', paths: [
      { lat: 20.2, lng: 85.0 }, { lat: 20.25, lng: 85.0 }, { lat: 20.25, lng: 85.05 }, { lat: 20.2, lng: 85.05 }
    ]},
    { id: 'claim-6', status: 'Pending Review', state: 'Odisha', paths: [
      { lat: 20.8, lng: 85.3 }, { lat: 20.85, lng: 85.3 }, { lat: 20.85, lng: 85.35 }, { lat: 20.8, lng: 85.35 }
    ]},
    { id: 'claim-10', status: 'Rejected', state: 'Odisha', paths: [
      { lat: 19.9, lng: 84.8 }, { lat: 19.95, lng: 84.8 }, { lat: 19.95, lng: 84.85 }, { lat: 19.9, lng: 84.85 }
    ]},
    { id: 'claim-11', status: 'Verified', state: 'Odisha', paths: [
        { lat: 20.45, lng: 84.0 }, { lat: 20.6, lng: 84.0 }, { lat: 20.6, lng: 84.15 }, { lat: 20.45, lng: 84.15 }
    ]},
    { id: 'claim-12', status: 'Verified', state: 'Odisha', paths: [
        { lat: 19.8, lng: 84.2 }, { lat: 19.95, lng: 84.2 }, { lat: 19.95, lng: 84.45 }, { lat: 19.8, lng: 84.45 }
    ]},
    { id: 'claim-13', status: 'Verified', state: 'Odisha', paths: [
        { lat: 21.1, lng: 85.1 }, { lat: 21.25, lng: 85.1 }, { lat: 21.25, lng: 85.35 }, { lat: 21.1, lng: 85.35 }
    ]},
     { id: 'claim-14', status: 'Verified', state: 'Odisha', paths: [
        { lat: 20.7, lng: 84.4 }, { lat: 20.85, lng: 84.4 }, { lat: 20.85, lng: 84.55 }, { lat: 20.7, lng: 84.55 }
    ]},
    { id: 'claim-15', status: 'Verified', state: 'Odisha', paths: [
        { lat: 20.1, lng: 84.6 }, { lat: 20.25, lng: 84.6 }, { lat: 20.25, lng: 84.75 }, { lat: 20.1, lng: 84.75 }
    ]},
];

const farmlandData = [
  { id: 'farm-1', pos: { lat: 20.35, lng: 84.3 } },
  { id: 'farm-2', pos: { lat: 20.6, lng: 85.0 } },
  { id: 'farm-3', pos: { lat: 20.9, lng: 84.8 } },
  { id: 'farm-4', pos: { lat: 20.0, lng: 84.15 } },
];

const waterbodyData = [
  { id: 'water-1', pos: { lat: 20.7, lng: 84.9 } }, // Near Mahanadi River
  { id: 'water-2', pos: { lat: 20.28, lng: 84.5 } }, // Smaller river
  { id: 'water-3', pos: { lat: 21.0, lng: 84.5 } }, // Another part of Mahanadi
  { id: 'water-4', pos: { lat: 19.9, lng: 84.4 } }, // Near Rushikulya River
];

const settlementData = [
    { id: 'settlement-1', pos: { lat: 20.5, lng: 84.85 } },
    { id: 'settlement-2', pos: { lat: 20.15, lng: 84.25 } },
    { id: 'settlement-3', pos: { lat: 20.95, lng: 85.2 } },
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
    settlements: true,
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

  const settlementsIcon = {
    url: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23a855f7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`,
    scaledSize: isLoaded ? new window.google.maps.Size(24, 24) : undefined,
    anchor: isLoaded ? new window.google.maps.Point(12, 12) : undefined,
  };

  return (
    <div className="relative h-[500px] w-full rounded-md bg-muted overflow-hidden">
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={7}
          mapTypeId="satellite"
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}
        >
          {layers.claims &&
            claimData.filter(claim => claim.state === 'Odisha').map((claim) => (
                <PolygonF
                    key={claim.id}
                    paths={claim.paths}
                    options={{
                        fillColor: getStatusColor(claim.status),
                        fillOpacity: 0.4,
                        strokeColor: getStatusColor(claim.status),
                        strokeOpacity: 1,
                        strokeWeight: 2,
                    }}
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
           {layers.settlements &&
            settlementData.map((settlement) => (
              <MarkerF
                key={settlement.id}
                position={settlement.pos}
                icon={settlementsIcon as any}
                title="Settlement"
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
              <Label htmlFor="claims-layer" className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                Claim Status
              </Label>
              <Switch
                id="claims-layer"
                checked={layers.claims}
                onCheckedChange={() => handleLayerToggle('claims')}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="farmlands-layer" className="flex items-center gap-2">
                 <Leaf className="h-4 w-4 text-yellow-600" />
                Farmlands
              </Label>
              <Switch
                id="farmlands-layer"
                checked={layers.farmlands}
                onCheckedChange={() => handleLayerToggle('farmlands')}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="waterbodies-layer" className="flex items-center gap-2">
                <Droplet className="h-4 w-4 text-blue-500" />
                Waterbodies
              </Label>
              <Switch
                id="waterbodies-layer"
                checked={layers.waterbodies}
                onCheckedChange={() => handleLayerToggle('waterbodies')}
              />
            </div>
             <div className="flex items-center justify-between">
              <Label htmlFor="settlements-layer" className="flex items-center gap-2">
                <Building className="h-4 w-4 text-purple-500" />
                Settlements
              </Label>
              <Switch
                id="settlements-layer"
                checked={layers.settlements}
                onCheckedChange={() => handleLayerToggle('settlements')}
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

    