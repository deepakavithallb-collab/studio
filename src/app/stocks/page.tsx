
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const stockData = [
  {
    crop: 'Paddy',
    variety: 'Ponni',
    stock: 12500,
    price: 2100,
    trend: 'up',
  },
  {
    crop: 'Sugarcane',
    variety: 'Co 86032',
    stock: 45000,
    price: 2850,
    trend: 'stable',
  },
  {
    crop: 'Cotton',
    variety: 'MCU-5',
    stock: 8200,
    price: 6500,
    trend: 'down',
  },
  {
    crop: 'Maize',
    variety: 'Hybrid',
    stock: 22000,
    price: 1800,
    trend: 'up',
  },
  {
    crop: 'Turmeric',
    variety: 'Erode',
    stock: 5500,
    price: 7500,
    trend: 'stable',
  },
   {
    crop: 'Groundnut',
    variety: 'TMV-7',
    stock: 15000,
    price: 5200,
    trend: 'down',
  },
];

const trendIcons: { [key: string]: React.ReactNode } = {
  up: <ArrowUp className="h-4 w-4 text-green-500" />,
  down: <ArrowDown className="h-4 w-4 text-red-500" />,
  stable: <Minus className="h-4 w-4 text-gray-500" />,
};

export default function StocksPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Stocks & Inventory</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Current Agricultural Stock</CardTitle>
          <CardDescription>
            Live inventory and price data from major markets in Tamil Nadu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Crop</TableHead>
                <TableHead>Variety</TableHead>
                <TableHead className="text-right">Current Stock (Tonnes)</TableHead>
                <TableHead className="text-right">Price (₹ per Quintal)</TableHead>
                <TableHead className="text-center">Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stockData.map((item) => (
                <TableRow key={item.crop}>
                  <TableCell className="font-medium">{item.crop}</TableCell>
                  <TableCell>{item.variety}</TableCell>
                  <TableCell className="text-right">{item.stock.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{item.price.toLocaleString()}</TableCell>
                  <TableCell className="flex items-center justify-center gap-1">
                     {trendIcons[item.trend]}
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
