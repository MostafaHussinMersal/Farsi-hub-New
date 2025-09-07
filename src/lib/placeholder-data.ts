export const userProgress = {
  currentWeek: 8,
  lecturesCompleted: 32,
  totalLectures: 50,
  completedPercentage: 64,
};

export const lectures = [
  {
    id: '1',
    category: 'مبتدئ',
    title: 'الأبجدية الفارسية',
    description: 'تعلم أحرف الأبجدية الفارسية الـ 32 وأصواتها.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'alphabet letters'
  },
  {
    id: '2',
    category: 'مبتدئ',
    title: 'التحيات والتعارف الأساسية',
    description: 'أتقن العبارات الأساسية للقاء الناس والترحيب بهم.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'people talking'
  },
  {
    id: '3',
    category: 'مبتدئ',
    title: 'الأرقام والعد',
    description: 'تعلم العد من 1 إلى 100 واستخدام الأرقام في المحادثة.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'numbers illustration'
  },
  {
    id: '4',
    category: 'متوسط',
    title: 'بناء الجمل',
    description: 'فهم بنية الجملة (فاعل - مفعول به - فعل).',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'grammar book'
  },
  {
    id: '5',
    category: 'متوسط',
    title: 'أزمنة الماضي والحاضر',
    description: 'تعلم تصريف الأفعال في أزمنة الماضي البسيط والحاضر البسيط.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'clock timeline'
  },
  {
    id: '6',
    category: 'متقدم',
    title: 'قراءة الرومي',
    description: 'مقدمة لقراءة وفهم الشعر الفارسي الكلاسيكي.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'ancient scroll'
  },
];

export const courses = [
  {
    id: 'c1',
    title: 'الفارسية للأعمال',
    description: 'تعلم المفردات المهنية وآداب السلوك في بيئة العمل الإيرانية.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'business meeting'
  },
  {
    id: 'c2',
    title: 'الفارسية للسياح',
    description: 'عبارات أساسية للسفر في إيران، من طلب الطعام إلى السؤال عن الاتجاهات.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'tourist map'
  },
  {
    id: 'c3',
    title: 'الخط الفارسي',
    description: 'دورة عملية في فن خط النستعليق.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'calligraphy pen'
  },
];

export const games = [
    {
        id: 'g1',
        title: 'بطاقات المفردات التعليمية',
        description: 'اختبر ذاكرتك مع مجموعتنا الواسعة من بطاقات المفردات.',
        icon: 'Copy',
        image: 'https://picsum.photos/300/200',
        aiHint: 'flash cards'
    },
    {
        id: 'g2',
        title: 'لخبطة الجمل',
        description: 'أعد ترتيب الكلمات لتكوين جمل فارسية صحيحة.',
        icon: 'Shuffle',
        image: 'https://picsum.photos/300/200',
        aiHint: 'puzzle pieces'
    },
    {
        id: 'g3',
        title: 'الفهم السمعي',
        description: 'استمع إلى متحدثين أصليين وأجب عن الأسئلة لاختبار فهمك.',
        icon: 'Ear',
        image: 'https://picsum.photos/300/200',
        aiHint: 'person headphones'
    }
];

export const examQuestions = {
    '1': {
        title: "امتحان: الأبجدية الفارسية",
        questions: [
            {
                question: "كم عدد حروف الأبجدية الفارسية؟",
                options: ["28", "32", "30", "36"],
                answer: "32"
            },
            {
                question: "أي حرف يميز الفارسية عن العربية؟",
                options: ["پ (pe)", "ب (be)", "ت (te)", "ث (se)"],
                answer: "پ (pe)"
            }
        ]
    },
    '2': {
        title: "امتحان: التحيات الأساسية",
        questions: [
            {
                question: "كيف تقول 'مرحباً' بالفارسية؟",
                options: ["خداحافظ (Khodahafez)", "مرسی (Merci)", "سلام (Salam)", "بله (Baleh)"],
                answer: "سلام (Salam)"
            },
            {
                question: "ما معنى 'كيف حالك؟'",
                options: ["من خوبم (Man khoobam)", "اسمت چیست؟ (Esmet chist?)", "حالت چطوره؟ (Halet chetore?)", "صبح بخیر (Sobh bekheir)"],
                answer: "حالت چطوره؟ (Halet chetore?)"
            }
        ]
    }
}
