
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Megaphone, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const awarenessProgramsData = [
  {
    title: 'Integrated Pest Management (IPM) Workshop',
    description: 'A hands-on workshop on environmentally friendly pest control methods to reduce reliance on chemical pesticides.',
    imageUrl: 'https://picsum.photos/seed/pestcontrol/400/300',
    imageHint: 'pest control farm',
    organizer: 'Tamil Nadu Agricultural University',
    date: 'September 5, 2024',
    location: 'Coimbatore',
    topics: ['Biological Control', 'Cultural Practices', 'Natural Enemies']
  },
  {
    title: 'Soil Health Card Scheme Awareness',
    description: 'Learn how to use the Soil Health Card to understand your soil\'s nutrient status and get recommendations for fertilizer application.',
    imageUrl: 'https://picsum.photos/seed/soilhealth/400/300',
    imageHint: 'soil health card',
    organizer: 'Department of Agriculture',
    date: 'Ongoing',
    location: 'All District Krishi Vigyan Kendras (KVKs)',
    topics: ['Soil Sampling', 'Card Interpretation', 'Nutrient Management']
  },
  {
    title: 'Modern Dairy Farming Techniques',
    description: 'Training program covering modern practices in dairy farming including breed selection, nutrition, and disease management.',
    imageUrl: 'https://picsum.photos/seed/dairyfarm/400/300',
    imageHint: 'dairy cows',
    organizer: 'AAVIN - TCMPF Ltd.',
    date: 'October 10-12, 2024',
    location: 'Madhavaram, Chennai',
    topics: ['Breed Selection', 'Fodder Management', 'Clean Milk Production']
  },
  {
    title: 'Agri-Business and Marketing Expo',
    description: 'An exhibition showcasing opportunities in agri-business and connecting farmers with buyers and technology providers.',
    imageUrl: 'https://picsum.photos/seed/agriexpo/400/300',
    imageHint: 'farmers market',
    organizer: 'TANTRADE',
    date: 'November 2-4, 2024',
    location: 'Trichy',
    topics: ['Value Addition', 'Export Opportunities', 'Direct Marketing']
  },
   {
    title: 'Water Management & Micro-Irrigation',
    description: 'Learn about efficient water usage techniques, including drip and sprinkler irrigation systems, to conserve water and improve yield.',
    imageUrl: 'https://picsum.photos/seed/watermanage/400/300',
    imageHint: 'farm irrigation',
    organizer: 'State Horticulture Dept.',
    date: 'August 22, 2024',
    location: 'Thanjavur',
    topics: ['Drip Irrigation', 'Sprinkler Systems', 'Government Subsidies']
  },
   {
    title: 'Organic Farming Certification Process',
    description: 'A seminar detailing the process, benefits, and market for certified organic farming in Tamil Nadu.',
    imageUrl: 'https://picsum.photos/seed/organicfarm/400/300',
    imageHint: 'organic vegetables',
    organizer: 'TNOCD',
    date: 'September 18, 2024',
    location: 'Erode',
    topics: ['Certification Standards', 'Organic Inputs', 'Market Linkages']
  },
];

export default function AwarenessProgramsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Awareness Programs</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {awarenessProgramsData.map((program, index) => (
          <Card key={index} className="flex flex-col overflow-hidden">
            <div className="relative h-48 w-full">
              <Image
                src={program.imageUrl}
                alt={program.title}
                fill
                className="object-cover"
                data-ai-hint={program.imageHint}
              />
            </div>
            <CardHeader>
               <div className="flex justify-between items-start">
                  <CardTitle className="flex items-start gap-2">
                    <Megaphone className="h-6 w-6 text-primary mt-1 shrink-0" />
                    <span>{program.title}</span>
                  </CardTitle>
              </div>
              <CardDescription>{program.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div>
                <h4 className="font-semibold text-sm">Topics Covered:</h4>
                <div className="flex flex-wrap gap-2 mt-2">
                    {program.topics.map(topic => (
                        <Badge key={topic} variant="secondary">{topic}</Badge>
                    ))}
                </div>
              </div>
               <div>
                  <h4 className="font-semibold text-sm">Organized by:</h4>
                  <p className="text-sm text-muted-foreground">{program.organizer}</p>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-4 flex flex-col items-start gap-2">
                 <div className="flex items-center text-sm text-muted-foreground gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{program.date}</span>
                </div>
                 <div className="flex items-center text-sm text-muted-foreground gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{program.location}</span>
                </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
