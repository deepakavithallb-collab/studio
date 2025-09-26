'use server';
/**
 * @fileOverview Generates a logo based on a prompt.
 *
 * - generateLogoFromPrompt - A function that handles the logo generation process.
 * - GenerateLogoFromPromptInput - The input type for the generateLogoFromPrompt function.
 * - GenerateLogoFromPromptOutput - The return type for the generateLogoFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLogoFromPromptInputSchema = z.object({
  paddyPlantStyle: z
    .string()
    .describe('The style of paddy plant to include in the logo.'),
  interfaceStyle: z
    .string()
    .describe('The style of digital interface to include in the logo.'),
});
export type GenerateLogoFromPromptInput = z.infer<typeof GenerateLogoFromPromptInputSchema>;

const GenerateLogoFromPromptOutputSchema = z.object({
  logoDataUri: z
    .string()
    .describe(
      'The generated logo as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type GenerateLogoFromPromptOutput = z.infer<typeof GenerateLogoFromPromptOutputSchema>;

export async function generateLogoFromPrompt(input: GenerateLogoFromPromptInput): Promise<GenerateLogoFromPromptOutput> {
  return generateLogoFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLogoFromPrompt',
  input: {schema: GenerateLogoFromPromptInputSchema},
  output: {schema: GenerateLogoFromPromptOutputSchema},
  prompt: `Generate a logo that visually merges modern technology with Tamil Nadu\'s agricultural essence.  Include a stylized {{{paddyPlantStyle}}} paddy plant within a {{{interfaceStyle}}} digital interface.
`,
});

const generateLogoFromPromptFlow = ai.defineFlow(
  {
    name: 'generateLogoFromPromptFlow',
    inputSchema: GenerateLogoFromPromptInputSchema,
    outputSchema: GenerateLogoFromPromptOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a logo that visually merges modern technology with Tamil Nadu\'s agricultural essence.  Include a stylized ${input.paddyPlantStyle} paddy plant within a ${input.interfaceStyle} digital interface.`,
    });

    return {
      logoDataUri: media.url!,
    };
  }
);
