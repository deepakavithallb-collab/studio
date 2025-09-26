import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';

interface LogoGalleryProps {
  logos: string[];
  isLoading: boolean;
}

export function LogoGallery({ logos, isLoading }: LogoGalleryProps) {
  if (logos.length === 0 && !isLoading) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-border bg-card/20">
        <div className="text-center p-8">
          <h3 className="text-lg font-semibold text-foreground">Your Generated Logos</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Use the form on the left to create your first logo. It will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 font-headline">Generated Logos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading && (
          <Card className="overflow-hidden shadow-lg">
            <CardContent className="p-0">
              <div className="aspect-square w-full relative bg-muted">
                <div className="flex items-center justify-center h-full">
                  <Skeleton className="h-full w-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        {logos.map((logo, index) => (
          <Card key={index} className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
            <CardContent className="p-0">
              <div className="aspect-square w-full relative">
                  <Image
                    src={logo}
                    alt={`Generated Logo ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover"
                  />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
