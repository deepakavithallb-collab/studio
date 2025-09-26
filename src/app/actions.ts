"use server";

import { z } from "zod";
import { generateLogoWithChoices } from "@/ai/flows/incorporate-user-choices-into-logo";

const formSchema = z.object({
  paddyPlantStyle: z.string().min(1, "Paddy plant style is required."),
  interfaceStyle: z.string().min(1, "Interface style is required."),
});

export type FormState = {
  message: string;
  logoDataUri?: string;
  errors?: {
    paddyPlantStyle?: string[];
    interfaceStyle?: string[];
  };
};

export async function handleGenerateLogo(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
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
