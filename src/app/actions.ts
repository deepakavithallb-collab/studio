"use server";

import { z } from "zod";
import { generateLogoWithChoices } from "@/ai/flows/incorporate-user-choices-into-logo";
import { generateWeatherForecast } from "@/ai/flows/generate-weather-forecast";
import type { GenerateWeatherForecastOutput } from "@/ai/flows/generate-weather-forecast";

const logoFormSchema = z.object({
  paddyPlantStyle: z.string().min(1, "Paddy plant style is required."),
  interfaceStyle: z.string().min(1, "Interface style is required."),
});

export type LogoFormState = {
  message: string;
  logoDataUri?: string;
  errors?: {
    paddyPlantStyle?: string[];
    interfaceStyle?: string[];
  };
};

export async function handleGenerateLogo(
  prevState: LogoFormState,
  formData: FormData
): Promise<LogoFormState> {
  const validatedFields = logoFormSchema.safeParse({
    paddyPlantStyle: formData.get("paddyPlantStyle"),
    interfaceStyle: formData.get("interfaceStyle"),
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid form data.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  try {
    const result = await generateLogoWithChoices(validatedFields.data);
    if (result.logoDataUri) {
      return { message: "success", logoDataUri: result.logoDataUri };
    } else {
      return { message: "Failed to generate logo. The AI model did not return an image." };
    }
  } catch (error) {
    console.error(error);
    return { message: "An unexpected error occurred on the server. Please try again later." };
  }
}

// Weather Forecast Action
const weatherFormSchema = z.object({
  location: z.string().min(1, "Location is required."),
});

export type WeatherData = GenerateWeatherForecastOutput;

export async function getWeatherForecast(
  input: { location: string }
): Promise<WeatherData | null> {
  const validatedFields = weatherFormSchema.safeParse(input);

  if (!validatedFields.success) {
    console.error("Invalid input for getWeatherForecast:", validatedFields.error.flatten().fieldErrors);
    return null;
  }

  try {
    const result = await generateWeatherForecast(validatedFields.data);
    return result;
  } catch (error) {
    console.error("Error getting weather forecast:", error);
    return null;
  }
}
