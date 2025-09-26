
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Cloud, CloudRain, Sun, Thermometer, Wind, Droplets, Loader2, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { getWeatherForecast } from '@/app/actions';
import type { WeatherData } from '@/app/actions';

const weatherIcons: { [key: string]: React.ReactNode } = {
  'Sunny': <Sun className="h-6 w-6 text-yellow-500" />,
  'Partly Cloudy': <Cloud className="h-6 w-6 text-gray-400" />,
  'Showers': <CloudRain className="h-6 w-6 text-blue-500" />,
  'Rain': <CloudRain className="h-6 w-6 text-blue-500" />,
  'Cloudy': <Cloud className="h-6 w-6 text-gray-400" />,
};

export default function ClimatePage() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString());

    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getWeatherForecast({ location: 'Tamil Nadu' });
        if (data) {
          setWeatherData(data);
        } else {
          setError('Failed to fetch weather data. The AI model did not return a valid response.');
        }
      } catch (e) {
        console.error(e);
        setError('An unexpected error occurred while fetching the weather forecast.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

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

      {error && (
        <Card className="mb-8 border-destructive bg-destructive/10">
            <CardHeader className="flex flex-row items-center gap-4">
                <AlertTriangle className="h-8 w-8 text-destructive" />
                <div>
                    <CardTitle className="text-destructive">Error</CardTitle>
                    <CardDescription className="text-destructive/80">{error}</CardDescription>
                </div>
            </CardHeader>
        </Card>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>7-Day Forecast</CardTitle>
              <CardDescription>Weather forecast for the upcoming week in Tamil Nadu.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-2">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-2">
                      <Skeleton className="h-5 w-24" />
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-5 w-16" />
                    </div>
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Day</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead className="text-right">Temperature</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {weatherData?.weeklyForecast.map((item) => (
                      <TableRow key={item.day}>
                        <TableCell className="font-medium">{item.day}</TableCell>
                        <TableCell className="flex items-center gap-2">
                          {weatherIcons[item.condition] || <Cloud className="h-6 w-6 text-gray-400" />}
                          <span>{item.condition}</span>
                        </TableCell>
                        <TableCell className="text-right">{item.temp}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Current Conditions</CardTitle>
              <CardDescription>As of {currentTime}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                 <>
                    <div className="flex items-center justify-between"><Skeleton className="h-5 w-2/4" /><Skeleton className="h-5 w-1/4" /></div>
                    <div className="flex items-center justify-between"><Skeleton className="h-5 w-2/4" /><Skeleton className="h-5 w-1/4" /></div>
                    <div className="flex items-center justify-between"><Skeleton className="h-5 w-2/4" /><Skeleton className="h-5 w-1/4" /></div>
                 </>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-5 w-5 text-red-500" />
                      <span>Temperature</span>
                    </div>
                    <span className="font-bold">{weatherData?.currentConditions.temperature}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Droplets className="h-5 w-5 text-blue-400" />
                      <span>Humidity</span>
                    </div>
                    <span className="font-bold">{weatherData?.currentConditions.humidity}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wind className="h-5 w-5 text-gray-500" />
                      <span>Wind</span>
                    </div>
                    <span className="font-bold">{weatherData?.currentConditions.wind}</span>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {loading ? (
                <>
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                </>
              ) : (
                weatherData?.recommendations.map((rec, index) => (
                    <p key={index} className="text-sm text-muted-foreground">{rec}</p>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
