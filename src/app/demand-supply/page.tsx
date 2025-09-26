
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, Line, LineChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';

const demandSupplyData = [
  { name: 'Paddy', demand: 15000, supply: 12500 },
  { name: 'Sugarcane', demand: 50000, supply: 45000 },
  { name: 'Cotton', demand: 9000, supply: 8200 },
  { name: 'Maize', demand: 25000, supply: 22000 },
  { name: 'Turmeric', demand: 6000, supply: 5500 },
  { name: 'Groundnut', demand: 18000, supply: 15000 },
];

const priceTrendData = [
  { month: 'Jan', Paddy: 1900, Cotton: 6800 },
  { month: 'Feb', Paddy: 1950, Cotton: 6700 },
  { month: 'Mar', Paddy: 2000, Cotton: 6600 },
  { month: 'Apr', Paddy: 2050, Cotton: 6550 },
  { month: 'May', Paddy: 2100, Cotton: 6500 },
  { month: 'Jun', Paddy: 2120, Cotton: 6520 },
];

const chartConfigDemand = {
  demand: {
    label: "Demand (Tonnes)",
    color: "hsl(var(--chart-1))",
  },
  supply: {
    label: "Supply (Tonnes)",
    color: "hsl(var(--chart-2))",
  },
};

const chartConfigPrice = {
  Paddy: {
    label: "Paddy (₹/Quintal)",
    color: "hsl(var(--chart-1))",
  },
  Cotton: {
    label: "Cotton (₹/Quintal)",
    color: "hsl(var(--chart-2))",
  },
}

export default function DemandSupplyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Demand & Supply</h1>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Market Demand vs. Supply</CardTitle>
            <CardDescription>
              Comparison of current market demand and supply for key crops.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfigDemand} className="h-[400px] w-full">
              <BarChart data={demandSupplyData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="demand" fill="var(--color-demand)" radius={4} />
                <Bar dataKey="supply" fill="var(--color-supply)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Price Trends</CardTitle>
            <CardDescription>
              Monthly price trends for Paddy and Cotton over the last 6 months.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfigPrice} className="h-[400px] w-full">
                <LineChart data={priceTrendData} accessibilityLayer>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line type="monotone" dataKey="Paddy" stroke="var(--color-Paddy)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="Cotton" stroke="var(--color-Cotton)" strokeWidth={2} dot={false} />
                </LineChart>
              </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
