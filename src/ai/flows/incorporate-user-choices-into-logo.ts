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
  prompt: `Generate a logo that visually merges modern technology with Tamil Nadu\'s agricultural essence, incorporating a stylized paddy plant within a digital interface.

The paddy plant style should be: {{{paddyPlantStyle}}}
The interface style should be: {{{interfaceStyle}}}

The logo should use emerald green (#3CB371), desaturated light green (#F0FFF4), and golden yellow (#FFD700) as its primary colors.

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
      prompt: prompt(input).prompt,
    });
    return {logoDataUri: media!.url!};
  }
);
