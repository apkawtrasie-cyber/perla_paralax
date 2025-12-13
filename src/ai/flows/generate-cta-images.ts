'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate square CTA images for drink variants.
 *
 * - generateCTAImage - A function that generates a CTA image for a given drink variant.
 * - GenerateCTAImageInput - The input type for the generateCTAImage function.
 * - GenerateCTAImageOutput - The return type for the generateCTAImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCTAImageInputSchema = z.object({
  drinkName: z.string().describe('The name of the drink.'),
});
export type GenerateCTAImageInput = z.infer<typeof GenerateCTAImageInputSchema>;

const GenerateCTAImageOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated CTA image.'),
});
export type GenerateCTAImageOutput = z.infer<typeof GenerateCTAImageOutputSchema>;

export async function generateCTAImage(input: GenerateCTAImageInput): Promise<GenerateCTAImageOutput> {
  return generateCTAImageFlow(input);
}

const generateCTAImagePrompt = ai.definePrompt({
  name: 'generateCTAImagePrompt',
  input: {schema: GenerateCTAImageInputSchema},
  prompt: `Generate a square product CTA image for {{drinkName}} in a pop-art style.\n\nThe image should feature a can of {{drinkName}} against a vibrant gradient background.\n\nUse bright colors, high contrast, and a slightly reflective surface for the can.  The background should have a bold monochromatic gradient.\n\nEnsure the overall mood is fun, modern, lively, and clean.`,
});

const generateCTAImageFlow = ai.defineFlow(
  {
    name: 'generateCTAImageFlow',
    inputSchema: GenerateCTAImageInputSchema,
    outputSchema: GenerateCTAImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: (await generateCTAImagePrompt(input)).prompt!,
    });

    if (!media?.url) {
      throw new Error('Failed to generate image.');
    }

    return {imageUrl: media.url};
  }
);
