import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Gamepad2, ScanText, TrendingUp, NotebookPen } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: 'مكتبة المحاضرات',
      description: 'ادخل إلى مستودع مصنف لجميع محاضرات الدورة في أي وقت ومن أي مكان.',
    },
    {
      icon: <NotebookPen className="w-8 h-8 text-primary" />,
      title: 'امتحانات تفاعلية',
      description: 'اختبر معلوماتك بامتحانات ذاتية التصحيح بعد كل محاضرة.',
    },
    {
      icon: <Gamepad2 className="w-8 h-8 text-primary" />,
      title: 'ألعاب تعليمية',
      description: 'عزز تعلمك من خلال أدوات ممتعة وتفاعلية.',
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: 'متتبع الدورة',
      description: 'راقب تقدمك، واطلع على المحاضرات المكتملة، وابق على المسار الصحيح.',
    },
    {
      icon: <ScanText className="w-8 h-8 text-primary" />,
      title: 'تحويل الصور إلى نصوص بالذكاء الاصطناعي',
      description: 'حول النصوص الفارسية في الصور إلى نصوص قابلة للتعديل باستخدام أداة الذكاء الاصطناعي القوية لدينا.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-primary"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="M12 11a3 3 0 1 0-3-3"></path>
          </svg>
          <span className="sr-only">مركز الفارسية</span>
          <span className="mr-2 text-lg font-bold font-headline">مركز الفارسية</span>
        </Link>
        <nav className="mr-auto flex gap-4 sm:gap-6">
          <Button variant="ghost" asChild>
            <Link href="/login" prefetch={false}>
              تسجيل الدخول
            </Link>
          </Button>
          <Button asChild>
            <Link href="/signup" prefetch={false}>
              إنشاء حساب
            </Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    اكتشف جمال اللغة الفارسية
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    مركز الفارسية هو منصتك الشاملة لتعلم اللغة الفارسية، من المحاضرات التأسيسية إلى الأدوات المتقدمة المدعومة بالذكاء الاصطناعي.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/signup" prefetch={false}>
                      ابدأ اليوم
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/600/400"
                width={600}
                height={400}
                data-ai-hint="persian calligraphy"
                alt="بطل"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">مجموعة أدوات تعليمية كاملة</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  توفر منصتنا مجموعة غنية من الميزات المصممة لتجربة تعليمية شاملة وجذابة.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              {features.map((feature, index) => (
                <Card key={index} className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 مركز الفارسية. جميع الحقوق محفوظة.</p>
        <nav className="sm:mr-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            شروط الخدمة
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            الخصوصية
          </Link>
        </nav>
      </footer>
    </div>
  );
}
