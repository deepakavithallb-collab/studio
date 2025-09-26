'use server';
/**
 * @fileOverview Generates a logo incorporating user choices for paddy plant and interface styles.
 *
 * - generateLogoWithChoices - A function that generates a logo based on user's paddy plant and interface style choices.
 * - GenerateLogoWithChoicesInput - The input type for the generateLogoWithChoices function.
 * - GenerateLogoWithChoicesOutput - The return type for the generateLogoWithChoices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLogoWithChoicesInputSchema = z.object({
  paddyPlantStyle: z
    .string()
    .describe('The style of the paddy plant to incorporate in the logo.'),
  interfaceStyle: z
    .string()
    .describe('The style of the digital interface to incorporate in the logo.'),
});
export type GenerateLogoWithChoicesInput = z.infer<
  typeof GenerateLogoWithChoicesInputSchema
>;

const GenerateLogoWithChoicesOutputSchema = z.object({
  logoDataUri: z
    .string()
    .describe(
      'The generated logo as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type GenerateLogoWithChoicesOutput = z.infer<
  typeof GenerateLogoWithChoicesOutputSchema
>;

export async function generateLogoWithChoices(
  input: GenerateLogoWithChoicesInput
): Promise<GenerateLogoWithChoicesOutput> {
  return generateLogoWithChoicesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLogoWithChoicesPrompt',
  input: {schema: GenerateLogoWithChoicesInputSchema},
  output: {schema: GenerateLogoWithChoicesOutputSchema},
  prompt: `Generate a logo for "Tamil Mann", an app for farmers in Tamil Nadu. The logo must visually merge modern technology with the region's agricultural heartland.

Incorporate these core themes based on the user's choices:
- Agriculture Style: {{{paddyPlantStyle}}}
- Technology Style: {{{interfaceStyle}}}

The logo should also subtly hint at data (like charts or graphs) and community. The overall feeling should be modern, trustworthy, and empowering.

The logo must use emerald green (#3CB371), desaturated light green (#F0FFF4), and golden yellow (#FFD700) as its primary colors.

Output the logo as a data URI.`,
});

const generateLogoWithChoicesFlow = ai.defineFlow(
  {
    name: 'generateLogoWithChoicesFlow',
    inputSchema: GenerateLogoWithChoicesInputSchema,
    outputSchema: GenerateLogoWithChoicesOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a logo for "Tamil Mann", an app for farmers in Tamil Nadu. The logo must visually merge modern technology with the region's agricultural heartland. The agricultural style is ${input.paddyPlantStyle} and the technology style is ${input.interfaceStyle}. The logo should also subtly hint at data (like charts or graphs) and community. The overall feeling should be modern, trustworthy, and empowering. The logo must use emerald green (#3CB371), desaturated light green (#F0FFF4), and golden yellow (#FFD700) as its primary colors.`,
    });
    return {logoDataUri: media!.url!};
  }
);

    