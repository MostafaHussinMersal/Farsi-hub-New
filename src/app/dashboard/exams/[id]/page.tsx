"use client";

import { useState } from "react";
import { examQuestions } from "@/lib/placeholder-data";
import { notFound, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowLeft, CheckCircle, XCircle } from "lucide-react";

type ExamId = keyof typeof examQuestions;

export default function ExamPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const examId = params.id as ExamId;
  const exam = examQuestions[examId];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!exam) {
    notFound();
  }

  const currentQuestion = exam.questions[currentQuestionIndex];

  const handleSelectAnswer = (value: string) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestionIndex]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };
  
  const getResult = (index: number, option: string) => {
    if (!submitted) return "default";
    const correctAnswer = exam.questions[index].answer;
    const selectedAnswer = selectedAnswers[index];

    if (option === correctAnswer) return "correct";
    if (option === selectedAnswer && option !== correctAnswer) return "incorrect";
    return "default";
  }
  
  const score = Object.keys(selectedAnswers).reduce((acc, key) => {
      const index = parseInt(key);
      if(selectedAnswers[index] === exam.questions[index].answer) {
          return acc + 1;
      }
      return acc;
  }, 0);


  if (submitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">نتائج الاختبار</CardTitle>
          <CardDescription>لقد أحرزت {score} من {exam.questions.length}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {exam.questions.map((q, index) => (
            <div key={index}>
              <p className="font-semibold mb-2">{index + 1}. {q.question}</p>
              <div className="space-y-2">
                {q.options.map(opt => {
                  const result = getResult(index, opt);
                  return (
                    <div key={opt} className={cn("flex items-center space-x-2 p-2 rounded-md", {
                      "bg-green-100 dark:bg-green-900/30 border border-green-400": result === 'correct',
                      "bg-red-100 dark:bg-red-900/30 border border-red-400": result === 'incorrect',
                    })}>
                      {result === 'correct' && <CheckCircle className="h-4 w-4 text-green-600 ml-2" />}
                      {result === 'incorrect' && <XCircle className="h-4 w-4 text-red-600 ml-2" />}
                      <Label htmlFor={`q${index}-${opt}`} className="flex-1">{opt}</Label>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
          <Button className="w-full mt-4" onClick={() => router.push('/dashboard/lectures')}>
            العودة إلى مكتبة المحاضرات
          </Button>
        </CardContent>
      </Card>
    );
  }


  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{exam.title}</CardTitle>
        <CardDescription>السؤال {currentQuestionIndex + 1} من {exam.questions.length}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-lg font-semibold">{currentQuestion.question}</p>
          <RadioGroup 
            value={selectedAnswers[currentQuestionIndex]}
            onValueChange={handleSelectAnswer}
          >
            {currentQuestion.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>

          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
            >
                <ArrowRight className="ml-2 h-4 w-4" /> السابق
            </Button>
            
            {currentQuestionIndex < exam.questions.length - 1 ? (
              <Button onClick={() => setCurrentQuestionIndex(prev => prev + 1)}>
                التالي <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={Object.keys(selectedAnswers).length !== exam.questions.length}>
                إرسال الاختبار
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
