
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Percent, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const discountsData = [
  {
    title: '20% off on Paddy Seeds',
    description: 'Get a 20% discount on high-quality Ponni paddy seeds. Limited time offer for the Kharif season.',
    imageUrl: 'https://picsum.photos/seed/seeds/400/300',
    imageHint: 'paddy seeds',
    provider: 'TN State Seed Corp',
    validity: 'August 31, 2024',
    category: 'Seeds'
  },
  {
    title: '15% Discount on NPK Fertilizers',
    description: 'Special discount on all complex NPK fertilizers. Improve your soil health and crop yield.',
    imageUrl: 'https://picsum.photos/seed/fertilizerbags/400/300',
    imageHint: 'fertilizer bags',
    provider: 'Cooperative Societies',
    validity: 'September 15, 2024',
    category: 'Fertilizers'
  },
  {
    title: '₹5000 off on Power Tillers',
    description: 'Flat discount on the purchase of new power tillers. Enhance your farm mechanization.',
    imageUrl: 'https://picsum.photos/seed/powertiller/400/300',
    imageHint: 'power tiller',
    provider: 'AgriMachinery Dealers',
    validity: 'October 1, 2024',
    category: 'Equipment'
  },
  {
    title: '10% off Soil Testing Kits',
    description: 'Ensure optimal nutrient management by testing your soil. Get a discount on all testing kits.',
    imageUrl: 'https://picsum.photos/seed/soilkit/400/300',
    imageHint: 'soil testing',
    provider: 'Agri-Clinics',
    validity: 'August 20, 2024',
    category: 'Services'
  },
   {
    title: 'Bulk Discount on Drip Irrigation',
    description: 'Special pricing for farmers installing drip irrigation systems on more than 5 acres of land.',
    imageUrl: 'https://picsum.photos/seed/dripirrigation/400/300',
    imageHint: 'drip irrigation',
    provider: 'State Horticulture Dept.',
    validity: 'Valid until further notice',
    category: 'Equipment'
  },
   {
    title: 'Early Bird Offer on Crop Insurance',
    description: 'Get a 5% rebate on the premium for PMFBY if you enroll before the deadline.',
    imageUrl: 'https://picsum.photos/seed/insurance/400/300',
    imageHint: 'crop insurance document',
    provider: 'Insurance Companies',
    validity: 'July 31, 2024',
    category: 'Services'
  },
];

export default function DiscountsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Discounts & Offers</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {discountsData.map((discount, index) => (
          <Card key={index} className="flex flex-col overflow-hidden">
            <div className="relative h-48 w-full">
              <Image
                src={discount.imageUrl}
                alt={discount.title}
                fill
                className="object-cover"
                data-ai-hint={discount.imageHint}
              />
            </div>
            <CardHeader>
               <div className="flex justify-between items-start">
                  <CardTitle className="flex items-center gap-2">
                    <Percent className="h-6 w-6 text-primary" />
                    {discount.title}
                  </CardTitle>
                  <Badge variant="secondary">{discount.category}</Badge>
              </div>
              <CardDescription>{discount.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
               <div>
                  <h4 className="font-semibold text-sm">Provided by:</h4>
                  <p className="text-sm text-muted-foreground">{discount.provider}</p>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-4">
                 <div className="flex items-center text-sm text-muted-foreground gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Valid until: {discount.validity}</span>
                </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
