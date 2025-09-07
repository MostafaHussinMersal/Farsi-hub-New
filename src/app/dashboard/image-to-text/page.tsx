import { ImageConverter } from "@/components/image-converter";

export default function ImageToTextPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">تحويل الصور إلى نصوص</h1>
        <p className="text-muted-foreground">
          استخدم أداتنا المدعومة بالذكاء الاصطناعي لتحويل صور النصوص الفارسية إلى نصوص قابلة للتعديل.
        </p>
      </div>
      <ImageConverter />
    </div>
  );
}
