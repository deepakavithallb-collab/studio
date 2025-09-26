
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function SubsidyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Government Subsidies</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Subsidy Information</CardTitle>
          <CardDescription>
            Find details about subsidies from central and state governments for farmers in Tamil Nadu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Details about various subsidies will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
