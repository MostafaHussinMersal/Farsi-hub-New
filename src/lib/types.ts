import { z } from 'zod';

export const QuestionSchema = z.object({
  question: z.string().min(1, 'نص السؤال مطلوب.'),
  options: z.array(z.string().min(1, 'نص الخيار مطلوب.')).length(4, 'يجب أن يكون هناك 4 خيارات.'),
  answer: z.string().min(1, 'الإجابة الصحيحة مطلوبة.'),
});

export const ExamSchema = z.object({
    questions: z.array(QuestionSchema).min(1, 'يجب إضافة سؤال واحد على الأقل.'),
});

export const LectureSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'عنوان المحاضرة مطلوب.'),
  description: z.string().min(1, 'وصف المحاضرة مطلوب.'),
  pdfUrl: z.string().url('رابط PDF غير صالح.'),
  pdfFileName: z.string().min(1, 'اسم ملف PDF مطلوب.'),
  semester: z.string().min(1, 'الفصل الدراسي مطلوب.'),
  year: z.string().min(1, 'السنة الدراسية مطلوبة.'),
  exam: ExamSchema,
});

export type Lecture = z.infer<typeof LectureSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type Exam = z.infer<typeof ExamSchema>;
