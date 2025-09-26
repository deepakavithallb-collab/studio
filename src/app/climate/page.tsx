
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Cloud, CloudRain, Sun, Thermometer, Wind, Droplets } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const weeklyForecast = [
  { day: 'Monday', temp: '32°C', condition: 'Sunny', icon: <Sun className="h-6 w-6 text-yellow-500" /> },
  { day: 'Tuesday', temp: '31°C', condition: 'Partly Cloudy', icon: <Cloud className="h-6 w-6 text-gray-400" /> },
  { day: 'Wednesday', temp: '30°C', condition: 'Showers', icon: <CloudRain className="h-6 w-6 text-blue-500" /> },
  { day: 'Thursday', temp: '33°C', condition: 'Sunny', icon: <Sun className="h-6 w-6 text-yellow-500" /> },
  { day: 'Friday', temp: '32°C', condition: 'Sunny', icon: <Sun className="h-6 w-6 text-yellow-500" /> },
  { day: 'Saturday', temp: '31°C', condition: 'Partly Cloudy', icon: <Cloud className="h-6 w-6 text-gray-400" /> },
  { day: 'Sunday', temp: '29°C', condition: 'Rain', icon: <CloudRain className="h-6 w-6 text-blue-500" /> },
];

export default function ClimatePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Climate & Weather</h1>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>7-Day Forecast</CardTitle>
              <CardDescription>Weather forecast for the upcoming week in your region.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Day</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead className="text-right">Temperature</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {weeklyForecast.map((item) => (
                    <TableRow key={item.day}>
                      <TableCell className="font-medium">{item.day}</TableCell>
                      <TableCell className="flex items-center gap-2">
                        {item.icon}
                        <span>{item.condition}</span>
                      </TableCell>
                      <TableCell className="text-right">{item.temp}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Current Conditions</CardTitle>
                    <CardDescription>As of {new Date().toLocaleTimeString()}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Thermometer className="h-5 w-5 text-red-500" />
                            <span>Temperature</span>
                        </div>
                        <span className="font-bold">32°C</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Droplets className="h-5 w-5 text-blue-400" />
                            <span>Humidity</span>
                        </div>
                        <span className="font-bold">75%</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Wind className="h-5 w-5 text-gray-500" />
                            <span>Wind</span>
                        </div>
                        <span className="font-bold">12 km/h</span>
                    </div>
                </CardContent>
            </Card>
            <Card>
            <CardHeader>
              <CardTitle>Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">
                    <Badge variant="outline" className="mr-2 border-yellow-500 text-yellow-700">Irrigation</Badge>
                    Sunny days ahead. Ensure crops are well-irrigated.
                </p>
                 <p className="text-sm text-muted-foreground">
                    <Badge variant="outline" className="mr-2 border-blue-500 text-blue-700">Pesticides</Badge>
                    Upcoming rain may wash away pesticides. Plan spraying accordingly.
                </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
