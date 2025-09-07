"use client";

import { useState, useRef, useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { convertImageToText } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud, Image as ImageIcon, Copy, Check, Loader2 } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Converting...
        </>
      ) : (
        "Convert to Text"
      )}
    </Button>
  );
}

export function ImageConverter() {
  const initialState = { message: "", convertedText: "" };
  const [state, formAction] = useFormState(convertImageToText, initialState);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.message !== "success") {
      toast({
        variant: "destructive",
        title: "Conversion Failed",
        description: state.message,
      });
    }
  }, [state, toast]);


  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopy = () => {
    if (state.convertedText) {
      navigator.clipboard.writeText(state.convertedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Upload Image</CardTitle>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction}>
            <input
              type="file"
              name="photo"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageChange}
            />
            <input type="hidden" name="photoDataUri" value={imagePreview || ""} />
            
            <div
              className="border-2 border-dashed border-muted-foreground/50 rounded-lg aspect-video flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:bg-accent transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {imagePreview ? (
                <Image
                  src={imagePreview}
                  alt="Image preview"
                  width={400}
                  height={225}
                  className="max-h-full w-auto object-contain rounded-md"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <UploadCloud className="h-10 w-10" />
                  <p className="font-semibold">Click to upload or drag & drop</p>
                  <p className="text-xs">PNG, JPG, or WEBP</p>
                </div>
              )}
            </div>
            
            <Button 
              type="button" 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImageIcon className="mr-2 h-4 w-4" />
              Choose Image
            </Button>

            <div className="mt-4">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Converted Text</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Textarea
              readOnly
              value={state.convertedText}
              placeholder="Your converted Farsi text will appear here..."
              className="h-64 resize-none"
              dir="rtl"
            />
            {state.convertedText && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2"
                onClick={handleCopy}
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
