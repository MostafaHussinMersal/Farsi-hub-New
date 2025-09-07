'use server';

/**
 * @fileOverview Converts images containing Farsi script into editable text.
 *
 * - imageToTextConverter - A function that handles the image to text conversion process.
 * - ImageToTextConverterInput - The input type for the imageToTextConverter function.
 * - ImageToTextConverterOutput - The return type for the imageToTextConverter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImageToTextConverterInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo containing Farsi script, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ImageToTextConverterInput = z.infer<typeof ImageToTextConverterInputSchema>;

const ImageToTextConverterOutputSchema = z.object({
  convertedText: z.string().describe('The converted text from the image.'),
});
export type ImageToTextConverterOutput = z.infer<typeof ImageToTextConverterOutputSchema>;

export async function imageToTextConverter(input: ImageToTextConverterInput): Promise<ImageToTextConverterOutput> {
  return imageToTextConverterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'imageToTextConverterPrompt',
  input: {schema: ImageToTextConverterInputSchema},
  output: {schema: ImageToTextConverterOutputSchema},
  prompt: `You are an expert in OCR (Optical Character Recognition), specializing in Farsi script.

You will receive an image containing Farsi text. Your goal is to convert the image into editable text with high accuracy.

Analyze the image and provide the converted Farsi text. Use reasoning to improve the accuracy of the converted text, paying close attention to the script.

Image: {{media url=photoDataUri}}

Converted Text:`,
});

const imageToTextConverterFlow = ai.defineFlow(
  {
    name: 'imageToTextConverterFlow',
    inputSchema: ImageToTextConverterInputSchema,
    outputSchema: ImageToTextConverterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
