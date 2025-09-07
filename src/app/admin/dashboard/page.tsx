'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

interface Question {
  question: string;
  options: string[];
  answer: string;
}

export default function AdminDashboardPage() {
    const [questions, setQuestions] = useState<Question[]>([
        { question: '', options: ['', '', '', ''], answer: '' }
    ]);
    const [pdfFileName, setPdfFileName] = useState('لم يتم اختيار أي ملف');

    const handleAddQuestion = () => {
        setQuestions([...questions, { question: '', options: ['', '', '', ''], answer: '' }]);
    };

    const handleRemoveQuestion = (index: number) => {
        const newQuestions = questions.filter((_, i) => i !== index);
        setQuestions(newQuestions);
    };

    const handleQuestionChange = (index: number, field: keyof Question, value: string) => {
        const newQuestions = [...questions];
        if (field === 'options') {
            // This case is not used for a simple text change, see handleOptionChange
        } else {
            (newQuestions[index] as any)[field] = value;
        }
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex] = value;
        setQuestions(newQuestions);
    };
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setPdfFileName(file.name);
        } else {
            setPdfFileName('لم يتم اختيار أي ملف');
        }
    };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">لوحة تحكم المسؤول</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>إضافة محاضرة جديدة</CardTitle>
          <CardDescription>املأ النموذج أدناه لإضافة محاضرة وملف PDF وامتحان.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">عنوان المحاضرة</Label>
            <Input id="title" placeholder="مثال: الأبجدية الفارسية" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">وصف المحاضرة</Label>
            <Textarea id="description" placeholder="وصف قصير للمحاضرة..." />
          </div>
          <div className="space-y-2">
            <Label>ملف المحاضرة (PDF)</Label>
            <div className="flex items-center gap-4">
                <Input id="pdf-file" type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                <Button asChild variant="outline">
                    <Label htmlFor="pdf-file" className="cursor-pointer">
                        <Upload className="mr-2 h-4 w-4" />
                        اختر ملف PDF
                    </Label>
                </Button>
                <span className="text-sm text-muted-foreground">{pdfFileName}</span>
            </div>
          </div>
          
          <div className="space-y-4 pt-4 border-t">
            <h3 className="text-lg font-semibold">إنشاء اختبار</h3>
            {questions.map((q, qIndex) => (
                <Card key={qIndex} className="p-4 bg-muted/50">
                    <div className="flex justify-between items-center mb-4">
                        <Label className="font-bold">السؤال {qIndex + 1}</Label>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveQuestion(qIndex)} disabled={questions.length <= 1}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                    </div>
                    <div className="space-y-2">
                        <Input 
                            placeholder="نص السؤال" 
                            value={q.question} 
                            onChange={(e) => handleQuestionChange(qIndex, 'question', e.target.value)}
                        />
                        <div className="grid grid-cols-2 gap-2">
                            {q.options.map((opt, oIndex) => (
                                <Input 
                                    key={oIndex} 
                                    placeholder={`الخيار ${oIndex + 1}`} 
                                    value={opt}
                                    onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                />
                            ))}
                        </div>
                        <Input 
                            placeholder="الإجابة الصحيحة" 
                            value={q.answer}
                            onChange={(e) => handleQuestionChange(qIndex, 'answer', e.target.value)}
                        />
                    </div>
                </Card>
            ))}
            <Button variant="outline" onClick={handleAddQuestion}>
                <Plus className="mr-2 h-4 w-4" />
                إضافة سؤال آخر
            </Button>
          </div>

          <Button size="lg" className="w-full">
            حفظ المحاضرة والاختبار
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
