'use server';

import { generateCTAImage } from '@/ai/flows/generate-cta-images';

export async function generateCtaImageAction(drinkName: string) {
  try {
    const result = await generateCTAImage({ drinkName });
    return { imageUrl: result.imageUrl, error: null };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { imageUrl: null, error: `Failed to generate image: ${errorMessage}` };
  }
}
