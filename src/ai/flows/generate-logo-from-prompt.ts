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
  prompt: `Generate a logo for "Tamil Mann", an app for farmers in Tamil Nadu. The logo should visually merge modern technology with the region's agricultural heartland.

It must incorporate these core themes:
- Agriculture: Represented by a stylized {{{paddyPlantStyle}}} paddy plant.
- Technology: Represented by a {{{interfaceStyle}}} digital interface.
- Data & Information: Hint at data through subtle chart lines or network nodes.
- Community & Growth: Evoke a sense of support and prosperity.

The overall feeling should be modern, trustworthy, and empowering for farmers.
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
      prompt: `Generate a logo for "Tamil Mann", an app for farmers in Tamil Nadu. The logo should visually merge modern technology with the region's agricultural heartland. It must incorporate a stylized ${input.paddyPlantStyle} paddy plant and a ${input.interfaceStyle} digital interface. Also, hint at data through subtle chart lines or network nodes, and evoke a sense of community, support and prosperity. The overall feeling should be modern, trustworthy, and empowering for farmers.`,
    });

    return {
      logoDataUri: media.url!,
    };
  }
);

    