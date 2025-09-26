
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const fertilizersData = [
  {
    name: 'Urea',
    description: 'A nitrogen-based fertilizer essential for leafy growth and providing the plant with a lush green color. It is the most common nitrogen fertilizer.',
    recommendedCrops: ['Paddy', 'Maize', 'Sugarcane', 'Wheat'],
    application: 'Apply as a top-dressing during the active growth phase. Avoid excessive use to prevent leaf burn.'
  },
  {
    name: 'DAP (Di-Ammonium Phosphate)',
    description: 'Contains both nitrogen and phosphorus, crucial for root development, flowering, and seed formation. It has an acidic pH.',
    recommendedCrops: ['Groundnut', 'Pulses', 'Cotton', 'Vegetables'],
    application: 'Best applied at the time of sowing or transplanting to ensure phosphorus availability to young plants.'
  },
  {
    name: 'Potash (Muriate of Potash)',
    description: 'Provides potassium, which is vital for overall plant health, disease resistance, water regulation, and improving fruit quality.',
    recommendedCrops: ['Banana', 'Turmeric', 'Tapioca', 'Fruits'],
    application: 'Apply during the later stages of crop growth. Can be applied as a basal dose or top-dressing.'
  },
  {
    name: 'Complex Fertilizers (NPK)',
    description: 'Contain a balanced mix of Nitrogen (N), Phosphorus (P), and Potassium (K) in various ratios to meet the specific needs of different crops.',
    recommendedCrops: ['All crops'],
    application: 'Application method and timing depend on the specific NPK ratio and the crop requirements.'
  },
  {
    name: 'Bio-Fertilizers',
    description: 'Contain living microorganisms which, when applied to seed, plant surfaces, or soil, colonize the rhizosphere or the interior of the plant and promotes growth.',
    recommendedCrops: ['Legumes', 'Millets', 'Oilseeds'],
    application: 'Applied as seed treatment, soil application, or seedling root dip. Environmentally friendly.'
  },
  {
    name: 'Micronutrients',
    description: 'Includes Zinc, Iron, Boron, etc., which are required in small quantities but are essential for various plant metabolic processes.',
    recommendedCrops: ['All crops, based on soil test results'],
    application: 'Applied as foliar sprays or mixed with other fertilizers for soil application based on deficiency symptoms.'
  },
];

export default function FertilizersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Fertilizer Guide</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {fertilizersData.map((fertilizer) => (
          <Card key={fertilizer.name} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                {fertilizer.name}
              </CardTitle>
              <CardDescription>{fertilizer.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Recommended For:</h4>
                <div className="flex flex-wrap gap-2">
                  {fertilizer.recommendedCrops.map(crop => (
                    <Badge key={crop} variant="secondary">{crop}</Badge>
                  ))}
                </div>
              </div>
               <div>
                <h4 className="font-semibold mb-2">Application Tips:</h4>
                <p className="text-sm text-muted-foreground">{fertilizer.application}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
