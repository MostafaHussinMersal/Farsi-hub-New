export const userProgress = {
  currentWeek: 8,
  lecturesCompleted: 32,
  totalLectures: 50,
  completedPercentage: 64,
};

export const lectures = [
  // الفصل الدراسي الأول
  {
    id: '1',
    semester: 'الفصل الدراسي الأول',
    subject: 'مادة النصوص',
    title: 'المحاضرة الأولى: نصوص من العصر الحديث',
    description: 'تحليل ودراسة نصوص فارسية من الأدب الحديث.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'persian manuscript'
  },
  {
    id: '2',
    semester: 'الفصل الدراسي الأول',
    subject: 'مادة النحو',
    title: 'المحاضرة الأولى: الإضافة وأنواعها',
    description: 'شرح مفصل لقواعد الإضافة في اللغة الفارسية.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'grammar book'
  },
  // الفصل الدراسي الثاني
  {
    id: '3',
    semester: 'الفصل الدراسي الثاني',
    subject: 'مادة الأدب',
    title: 'المحاضرة الأولى: الشعر الفارسي المعاصر',
    description: 'مقدمة عن رواد الشعر الفارسي المعاصر وأعمالهم.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'poetry book'
  },
  {
    id: '4',
    semester: 'الفصل الدراسي الثاني',
    subject: 'مادة الترجمة',
    title: 'المحاضرة الأولى: أسس الترجمة من العربية للفارسية',
    description: 'تعلم التقنيات الأساسية للترجمة بين اللغتين.',
    image: 'https://picsum.photos/300/200',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    aiHint: 'translation dictionary'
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
        title: "امتحان: نصوص من العصر الحديث",
        questions: [
            {
                question: "من هو أبرز كتاب القصة القصيرة في الأدب الفارسي الحديث؟",
                options: ["صادق هدايت", "حافظ الشيرازي", "عمر الخيام", "جلال آل أحمد"],
                answer: "صادق هدايت"
            },
            {
                question: "ما هي أشهر أعمال صادق هدايت؟",
                options: ["البومة العمياء", "الشاهنامة", "رباعيات الخيام", "گلستان"],
                answer: "البومة العمياء"
            }
        ]
    },
    '2': {
        title: "امتحان: الإضافة وأنواعها",
        questions: [
            {
                question: "ما هي علامة الإضافة في اللغة الفارسية؟",
                options: ["الكسرة", "الفتحة", "الضمة", "لا يوجد"],
                answer: "الكسرة"
            },
            {
                question: "كيف نقول 'كتاب الطالب' بالفارسية؟",
                options: ["کتابِ دانشجو", "کتاب دانشجو", "کتاب دانشجو را", "کتابی دانشجو"],
                answer: "کتابِ دانشجو"
            }
        ]
    }
}
