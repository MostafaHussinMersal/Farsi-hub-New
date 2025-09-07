"use server";

import { imageToTextConverter } from "@/ai/flows/image-to-text-conversion";
import { z } from "zod";

const inputSchema = z.object({
  photoDataUri: z.string().refine(val => val.startsWith('data:image/'), {
    message: 'Invalid image data URI',
  }),
});

export async function convertImageToText(prevState: any, formData: FormData) {
  const photoDataUri = formData.get("photoDataUri") as string;
  
  const validatedFields = inputSchema.safeParse({
    photoDataUri,
  });

  if (!validatedFields.success) {
    return {
      message: "Invalid input.",
      convertedText: "",
    };
  }

  try {
    const result = await imageToTextConverter({ photoDataUri });
    return {
      message: "success",
      convertedText: result.convertedText,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An error occurred during conversion. Please try again.",
      convertedText: "",
    };
  }
}
