'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Layers } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

type LayerVisibility = {
  claims: boolean;
  farmlands: boolean;
  waterbodies: boolean;
};

const claimData = [
  {
    id: 'claim-1',
    status: 'Verified',
    coords: { top: '20%', left: '30%', width: '15%', height: '10%' },
    state: 'Madhya Pradesh',
  },
  {
    id: 'claim-2',
    status: 'Pending Review',
    coords: { top: '50%', left: '65%', width: '12%', height: '15%' },
    state: 'Odisha',
  },
  {
    id: 'claim-3',
    status: 'Rejected',
    coords: { top: '70%', left: '25%', width: '10%', height: '12%' },
    state: 'Telangana',
  },
  {
    id: 'claim-4',
    status: 'Verified',
    coords: { top: '35%', left: '80%', width: '8%', height: '10%' },
    state: 'Tripura',
  },
];

const farmlandData = [
  {
    id: 'farm-1',
    coords: { top: '15%', left: '10%', width: '18%', height: '15%' },
  },
  {
    id: 'farm-2',
    coords: { top: '60%', left: '40%', width: '25%', height: '20%' },
  },
];

const waterbodyData = [
  {
    id: 'water-1',
    coords: { top: '40%', left: '5%', width: '10%', height: '30%' },
  },
  {
    id: 'water-2',
    coords: { top: '10%', left: '50%', width: '30%', height: '8%' },
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Verified':
      return 'bg-green-500/50 border-green-400';
    case 'Pending Review':
      return 'bg-yellow-500/50 border-yellow-400';
    case 'Rejected':
      return 'bg-red-500/50 border-red-400';
    default:
      return 'bg-gray-500/50 border-gray-400';
  }
};

export function InteractiveMap() {
  const [layers, setLayers] = useState<LayerVisibility>({
    claims: true,
    farmlands: true,
    waterbodies: true,
  });

  const handleLayerToggle = (layer: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className="relative h-[500px] w-full rounded-md bg-muted overflow-hidden">
      <Image
        src="https://picsum.photos/seed/satellite/1200/800"
        alt="Satellite map background"
        fill
        className="object-cover"
        data-ai-hint="satellite map"
      />
      <div className="absolute inset-0 bg-black/10" />

      {/* Data Layers */}
      {layers.claims &&
        claimData.map((claim) => (
          <div
            key={claim.id}
            className={cn(
              'absolute rounded-md border-2 transition-opacity duration-300',
              getStatusColor(claim.status)
            )}
            style={claim.coords}
          >
             <div className="p-1 text-white text-xs font-bold">{claim.state}</div>
          </div>
        ))}

      {layers.farmlands &&
        farmlandData.map((farm) => (
          <div
            key={farm.id}
            className="absolute rounded-lg border-2 border-orange-300 bg-orange-800/40 transition-opacity duration-300"
            style={farm.coords}
          />
        ))}

      {layers.waterbodies &&
        waterbodyData.map((water) => (
          <div
            key={water.id}
            className="absolute rounded-full border-2 border-blue-300 bg-blue-500/50 transition-opacity duration-300"
            style={water.coords}
          />
        ))}

      {/* Interactive Controls */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="secondary"
            className="absolute top-4 right-4"
          >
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
