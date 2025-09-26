
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Tractor } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const equipmentsData = [
  {
    name: 'Tractor',
    description: 'A powerful vehicle used for pulling agricultural machinery, tilling, and other farm tasks.',
    imageUrl: 'https://picsum.photos/seed/tractor/400/300',
    imageHint: 'tractor farm',
    status: 'For Rent / Sale',
    specs: ['45 HP Engine', 'Power Steering', '4WD'],
  },
  {
    name: 'Power Tiller',
    description: 'A walk-behind tractor used for preparing soil, sowing seeds, and weeding in small to medium-sized farms.',
    imageUrl: 'https://picsum.photos/seed/tiller/400/300',
    imageHint: 'power tiller',
    status: 'For Rent',
    specs: ['8 HP Diesel Engine', 'Multiple Attachments', 'Easy to Handle'],
  },
  {
    name: 'Rotavator',
    description: 'A tillage implement that uses rotating blades to break up and churn the soil, creating a perfect seedbed.',
    imageUrl: 'https://picsum.photos/seed/rotavator/400/300',
    imageHint: 'rotavator farm',
    status: 'For Rent / Sale',
    specs: ['1.5m Width', 'Suitable for 40-50 HP Tractors', 'Multi-speed Gearbox'],
  },
  {
    name: 'Paddy Transplanter',
    description: 'Mechanizes the process of transplanting paddy seedlings into the field, saving time and labor.',
    imageUrl: 'https://picsum.photos/seed/transplanter/400/300',
    imageHint: 'paddy transplanter',
    status: 'For Rent',
    specs: ['4-Row Walk Behind', 'High Planting Efficiency', 'Adjustable Seeding Depth'],
  },
  {
    name: 'Combine Harvester',
    description: 'A versatile machine designed to efficiently harvest a variety of grain crops. It combines reaping, threshing, and winnowing.',
    imageUrl: 'https://picsum.photos/seed/harvester/400/300',
    imageHint: 'combine harvester',
    status: 'For Rent',
    specs: ['100 HP Engine', 'Multi-crop harvesting', 'Large Grain Tank'],
  },
  {
    name: 'Sprayer',
    description: 'Used to apply pesticides, herbicides, and fertilizers on agricultural crops in the form of spray.',
    imageUrl: 'https://picsum.photos/seed/sprayer/400/300',
    imageHint: 'farm sprayer',
    status: 'For Sale',
    specs: ['16-Liter Tank', 'Battery Powered', 'Multiple Nozzles'],
  },
];

export default function EquipmentsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Agricultural Equipment</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {equipmentsData.map((equipment) => (
          <Card key={equipment.name} className="flex flex-col overflow-hidden">
             <div className="relative h-48 w-full">
                <Image
                    src={equipment.imageUrl}
                    alt={equipment.name}
                    fill
                    className="object-cover"
                    data-ai-hint={equipment.imageHint}
                />
            </div>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <CardTitle className="flex items-center gap-2">
                    <Tractor className="h-6 w-6 text-primary" />
                    {equipment.name}
                  </CardTitle>
                  <Badge variant="secondary">{equipment.status}</Badge>
              </div>
              <CardDescription>{equipment.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div>
                <h4 className="font-semibold mb-2 text-sm">Key Specifications:</h4>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  {equipment.specs.map(spec => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
