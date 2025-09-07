export const userProgress = {
  currentWeek: 8,
  lecturesCompleted: 32,
  totalLectures: 50,
  completedPercentage: 64,
};

export const lectures = [
  {
    id: '1',
    category: 'Beginner',
    title: 'The Farsi Alphabet',
    description: 'Learn the 32 letters of the Farsi alphabet and their sounds.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'alphabet letters'
  },
  {
    id: '2',
    category: 'Beginner',
    title: 'Basic Greetings & Introductions',
    description: 'Master essential phrases for meeting and greeting people.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'people talking'
  },
  {
    id: '3',
    category: 'Beginner',
    title: 'Numbers and Counting',
    description: 'Learn to count from 1 to 100 and use numbers in conversation.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'numbers illustration'
  },
  {
    id: '4',
    category: 'Intermediate',
    title: 'Constructing Sentences',
    description: 'Understand the Subject-Object-Verb sentence structure.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'grammar book'
  },
  {
    id: '5',
    category: 'Intermediate',
    title: 'Past and Present Tenses',
    description: 'Learn to conjugate verbs in simple past and present tenses.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'clock timeline'
  },
  {
    id: '6',
    category: 'Advanced',
    title: 'Reading Rumi',
    description: 'An introduction to reading and understanding classical Persian poetry.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'ancient scroll'
  },
];

export const courses = [
  {
    id: 'c1',
    title: 'Business Farsi',
    description: 'Learn professional vocabulary and etiquette for the Iranian workplace.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'business meeting'
  },
  {
    id: 'c2',
    title: 'Farsi for Tourists',
    description: 'Essential phrases for traveling in Iran, from ordering food to asking for directions.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'tourist map'
  },
  {
    id: 'c3',
    title: 'Persian Calligraphy',
    description: 'A practical course on the art of Nastaʿlīq script.',
    image: 'https://picsum.photos/300/200',
    aiHint: 'calligraphy pen'
  },
];

export const games = [
    {
        id: 'g1',
        title: 'Vocabulary Flashcards',
        description: 'Test your memory with our extensive deck of vocabulary flashcards.',
        icon: 'Copy',
        image: 'https://picsum.photos/300/200',
        aiHint: 'flash cards'
    },
    {
        id: 'g2',
        title: 'Sentence Scramble',
        description: 'Unscramble words to form correct Farsi sentences.',
        icon: 'Shuffle',
        image: 'https://picsum.photos/300/200',
        aiHint: 'puzzle pieces'
    },
    {
        id: 'g3',
        title: 'Listening Comprehension',
        description: 'Listen to native speakers and answer questions to test your understanding.',
        icon: 'Ear',
        image: 'https://picsum.photos/300/200',
        aiHint: 'person headphones'
    }
];

export const examQuestions = {
    '1': {
        title: "Exam: The Farsi Alphabet",
        questions: [
            {
                question: "How many letters are in the Farsi alphabet?",
                options: ["28", "32", "30", "36"],
                answer: "32"
            },
            {
                question: "Which letter is unique to Farsi and not in Arabic?",
                options: ["پ (pe)", "ب (be)", "ت (te)", "ث (se)"],
                answer: "پ (pe)"
            }
        ]
    },
    '2': {
        title: "Exam: Basic Greetings",
        questions: [
            {
                question: "How do you say 'Hello' in Farsi?",
                options: ["Khodahafez", "Merci", "Salam", "Baleh"],
                answer: "Salam"
            },
            {
                question: "What is 'How are you?'",
                options: ["Man khoobam", "Esmet chist?", "Halet chetore?", "Sobh bekheir"],
                answer: "Halet chetore?"
            }
        ]
    }
}
