'use server';
/**
 * @fileOverview Generates a weather forecast for a given location.
 *
 * - generateWeatherForecast - A function that handles the weather forecast generation process.
 * - GenerateWeatherForecastInput - The input type for the generateWeatherForecast function.
 * - GenerateWeatherForecastOutput - The return type for the generateWeatherForecast function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateWeatherForecastInputSchema = z.object({
  location: z.string().describe('The location to generate a weather forecast for.'),
});
export type GenerateWeatherForecastInput = z.infer<typeof GenerateWeatherForecastInputSchema>;

const GenerateWeatherForecastOutputSchema = z.object({
  currentConditions: z.object({
    temperature: z.string().describe("The current temperature, e.g., '32°C'."),
    humidity: z.string().describe("The current humidity, e.g., '75%'."),
    wind: z.string().describe("The current wind speed and direction, e.g., '12 km/h'."),
    condition: z.string().describe("The current weather condition, e.g., 'Partly Cloudy'."),
  }),
  weeklyForecast: z.array(z.object({
    day: z.string().describe("The day of the week, e.g., 'Monday'."),
    temp: z.string().describe("The forecasted temperature for the day, e.g., '33°C'."),
    condition: z.string().describe("The forecasted weather condition for the day, e.g., 'Sunny'."),
  })).length(7),
  recommendations: z.array(z.string()).describe("Farming recommendations based on the forecast."),
});
export type GenerateWeatherForecastOutput = z.infer<typeof GenerateWeatherForecastOutputSchema>;

export async function generateWeatherForecast(input: GenerateWeatherForecastInput): Promise<GenerateWeatherForecastOutput> {
  return generateWeatherForecastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWeatherForecastPrompt',
  input: { schema: GenerateWeatherForecastInputSchema },
  output: { schema: GenerateWeatherForecastOutputSchema },
  prompt: `You are a specialized agricultural meteorologist. Your task is to provide a detailed and accurate weather forecast for farmers in {{{location}}}.

Generate the following:
1.  **Current Conditions**: Provide the current temperature, humidity, wind speed, and weather condition.
2.  **7-Day Weekly Forecast**: Create a forecast for the next seven days (starting from tomorrow), including the day, temperature, and condition for each day. The conditions should be one of: "Sunny", "Partly Cloudy", "Cloudy", "Showers", "Rain".
3.  **Farming Recommendations**: Based on the 7-day forecast, provide 2-3 concise, actionable recommendations for farmers. For example, suggest optimal times for irrigation, pesticide application, or harvesting.

Ensure the output is in the exact JSON format specified.`,
});

const generateWeatherForecastFlow = ai.defineFlow(
  {
    name: 'generateWeatherForecastFlow',
    inputSchema: GenerateWeatherForecastInputSchema,
    outputSchema: GenerateWeatherForecastOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    if (!output) {
        throw new Error("The AI model did not return a valid forecast.");
    }
    return output;
  }
);
