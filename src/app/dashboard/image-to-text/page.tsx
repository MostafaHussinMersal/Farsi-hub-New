import { ImageConverter } from "@/components/image-converter";

export default function ImageToTextPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Image-to-Text Conversion</h1>
        <p className="text-muted-foreground">
          Use our AI-powered tool to convert images of Farsi script into editable text.
        </p>
      </div>
      <ImageConverter />
    </div>
  );
}
