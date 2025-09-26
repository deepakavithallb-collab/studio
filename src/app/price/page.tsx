
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowUp, ArrowDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const priceData = [
  {
    crop: 'Paddy',
    variety: 'Ponni',
    msp: 2040,
    marketPrice: 2100,
  },
  {
    crop: 'Sugarcane',
    variety: 'Co 86032',
    msp: 2919,
    marketPrice: 2850,
  },
  {
    crop: 'Cotton',
    variety: 'MCU-5',
    msp: 6080,
    marketPrice: 6500,
  },
  {
    crop: 'Maize',
    variety: 'Hybrid',
    msp: 1962,
    marketPrice: 1800,
  },
  {
    crop: 'Turmeric',
    variety: 'Erode',
    msp: 0, // No MSP for Turmeric
    marketPrice: 7500,
  },
   {
    crop: 'Groundnut',
    variety: 'TMV-7',
    msp: 5850,
    marketPrice: 5200,
  },
];

const PriceIndicator = ({ msp, marketPrice }: { msp: number, marketPrice: number }) => {
  if (msp === 0) return <Badge variant="secondary">N/A</Badge>;
  if (marketPrice > msp) {
    return (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
        <ArrowUp className="h-4 w-4 mr-1" />
        Above MSP
      </Badge>
    );
  }
  if (marketPrice < msp) {
    return (
      <Badge variant="destructive">
        <ArrowDown className="h-4 w-4 mr-1" />
        Below MSP
      </Badge>
    );
  }
  return <Badge variant="outline">At MSP</Badge>;
}

export default function PricePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Crop Prices</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Market Price vs. MSP</CardTitle>
          <CardDescription>
            Comparison of current market prices against the Minimum Support Price (MSP).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Crop</TableHead>
                <TableHead>Variety</TableHead>
                <TableHead className="text-right">MSP (₹/Quintal)</TableHead>
                <TableHead className="text-right">Market Price (₹/Quintal)</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {priceData.map((item) => (
                <TableRow key={item.crop}>
                  <TableCell className="font-medium">{item.crop}</TableCell>
                  <TableCell>{item.variety}</TableCell>
                  <TableCell className="text-right">{item.msp > 0 ? item.msp.toLocaleString() : 'N/A'}</TableCell>
                  <TableCell className="text-right font-semibold">{item.marketPrice.toLocaleString()}</TableCell>
                  <TableCell className="text-center">
                     <PriceIndicator msp={item.msp} marketPrice={item.marketPrice} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
