'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Plus, Trash2, Loader2 } from "lucide-react";
import React, { useState, useRef, useEffect, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createLecture, deleteLecture, getLectures } from "./actions";
import { storage } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useToast } from "@/hooks/use-toast";
import type { Lecture, Question } from "@/lib/types";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button size="lg" className="w-full" type="submit" disabled={pending}>
            {pending ? <Loader2 className="animate-spin ml-2" /> : "حفظ المحاضرة والاختبار"}
        </Button>
    )
}

function LectureForm({ formRef, onFormSubmit, initialState }: { formRef: React.RefObject<HTMLFormElement>, onFormSubmit: any, initialState: any }) {
    const [questions, setQuestions] = useState<Partial<Question>[]>([
        { question: '', options: ['', '', '', ''], answer: '' }
    ]);
    const [pdfFile, setPdfFile] = useState<File | null>(null);
    const [pdfFileName, setPdfFileName] = useState('لم يتم اختيار أي ملف');
    const [uploading, setUploading] = useState(false);
    const { toast } = useToast();
    const [semester, setSemester] = useState('');
    const [year, setYear] = useState('');

    const handleAddQuestion = () => {
        setQuestions([...questions, { question: '', options: ['', '', '', ''], answer: '' }]);
    };

    const handleRemoveQuestion = (index: number) => {
        const newQuestions = questions.filter((_, i) => i !== index);
        setQuestions(newQuestions);
    };

    const handleQuestionChange = (index: number, field: keyof Question, value: string) => {
        const newQuestions = [...questions];
        (newQuestions[index] as any)[field] = value;
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
        const newQuestions = [...questions];
        if (newQuestions[qIndex].options) {
            newQuestions[qIndex].options![oIndex] = value;
            setQuestions(newQuestions);
        }
    };
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setPdfFile(file);
            setPdfFileName(file.name);
        } else {
            setPdfFile(null);
            setPdfFileName('لم يتم اختيار أي ملف');
        }
    };

    const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        if (!pdfFile) {
            toast({ variant: 'destructive', title: "خطأ", description: "يرجى اختيار ملف PDF." });
            return;
        }

        setUploading(true);

        try {
            const storageRef = ref(storage, `lectures/${pdfFile.name}`);
            const uploadResult = await uploadBytes(storageRef, pdfFile);
            const downloadURL = await getDownloadURL(uploadResult.ref);

            const formData = new FormData(event.currentTarget);
            formData.set('pdfUrl', downloadURL);
            formData.set('pdfFileName', pdfFile.name);
            formData.set('semester', semester);
            formData.set('year', year);
            formData.set('questions_json', JSON.stringify(questions));

            onFormSubmit(formData);

        } catch (error) {
            console.error("Upload error:", error);
            toast({ variant: 'destructive', title: "خطأ", description: "فشل رفع الملف." });
        } finally {
            setUploading(false);
        }
    };

    return (
        <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="title">عنوان المحاضرة</Label>
                    <Input id="title" name="title" placeholder="مثال: الأبجدية الفارسية" />
                    {initialState?.errors?.title && <p className="text-sm text-red-500">{initialState.errors.title[0]}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">وصف المحاضرة</Label>
                    <Textarea id="description" name="description" placeholder="وصف قصير للمحاضرة..." />
                    {initialState?.errors?.description && <p className="text-sm text-red-500">{initialState.errors.description[0]}</p>}
                </div>
                <div className="space-y-2">
                    <Label>الفصل الدراسي</Label>
                     <Select onValueChange={setSemester} value={semester}>
                        <SelectTrigger>
                            <SelectValue placeholder="اختر الفصل الدراسي" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="الفصل الدراسي الأول">الفصل الدراسي الأول</SelectItem>
                            <SelectItem value="الفصل الدراسي الثاني">الفصل الدراسي الثاني</SelectItem>
                        </SelectContent>
                    </Select>
                    {initialState?.errors?.semester && <p className="text-sm text-red-500">{initialState.errors.semester[0]}</p>}
                </div>
                 <div className="space-y-2">
                    <Label>السنة الدراسية</Label>
                     <Select onValueChange={setYear} value={year}>
                        <SelectTrigger>
                            <SelectValue placeholder="اختر السنة الدراسية" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="الصف الأول">الصف الأول</SelectItem>
                            <SelectItem value="الصف الثاني">الصف الثاني</SelectItem>
                            <SelectItem value="الصف الثالث">الصف الثالث</SelectItem>
                            <SelectItem value="الصف الرابع">الصف الرابع</SelectItem>
                        </SelectContent>
                    </Select>
                    {initialState?.errors?.year && <p className="text-sm text-red-500">{initialState.errors.year[0]}</p>}
                </div>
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
                 {initialState?.errors?.pdfUrl && <p className="text-sm text-red-500">{initialState.errors.pdfUrl[0]}</p>}
            </div>

            <div className="space-y-4 pt-4 border-t">
                <h3 className="text-lg font-semibold">إنشاء اختبار</h3>
                {questions.map((q, qIndex) => (
                    <Card key={qIndex} className="p-4 bg-muted/50">
                        <div className="flex justify-between items-center mb-4">
                            <Label className="font-bold">السؤال {qIndex + 1}</Label>
                            <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveQuestion(qIndex)} disabled={questions.length <= 1}>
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
                                {q.options?.map((opt, oIndex) => (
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
                 {initialState?.errors?.questions && <p className="text-sm text-red-500">{initialState.errors.questions[0]}</p>}
                <Button type="button" variant="outline" onClick={handleAddQuestion}>
                    <Plus className="mr-2 h-4 w-4" />
                    إضافة سؤال آخر
                </Button>
            </div>
            
            <SubmitButton />
        </form>
    );
}


export default function AdminDashboardPage() {
    const { toast } = useToast();
    const initialState = { message: null, errors: {} };
    const [state, dispatch] = useActionState(createLecture, initialState);
    const formRef = useRef<HTMLFormElement>(null);
    const [lectures, setLectures] = useState<Lecture[]>([]);
    
    useEffect(() => {
        if (state.message) {
            if (state.errors) {
                 toast({ variant: "destructive", title: "خطأ", description: state.message });
            } else {
                 toast({ title: "نجاح", description: state.message });
                 formRef.current?.reset();
                 // This is a workaround to reset file input state visually
                 setLectures(prev => [...prev]); // Trigger re-render to fetch new lectures
            }
        }
    }, [state, toast]);

     useEffect(() => {
        const fetchLectures = async () => {
            const lecturesData = await getLectures();
            setLectures(lecturesData);
        };
        fetchLectures();
    }, [state]); // Refetch when form state changes (after add/delete)

    const handleDelete = async (id: string, pdfFileName: string) => {
        if (window.confirm('هل أنت متأكد أنك تريد حذف هذه المحاضرة؟')) {
            const result = await deleteLecture(id, pdfFileName);
            if (result.message) {
                 toast({ title: result.message.includes('نجاح') ? "نجاح" : "خطأ", description: result.message });
            }
        }
    };


    return (
        <div className="container mx-auto py-10 space-y-10">
            <Card>
                <CardHeader>
                    <CardTitle>إضافة محاضرة جديدة</CardTitle>
                    <CardDescription>املأ النموذج أدناه لإضافة محاضرة وملف PDF وامتحان.</CardDescription>
                </CardHeader>
                <CardContent>
                    <LectureForm formRef={formRef} onFormSubmit={dispatch} initialState={state} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>قائمة المحاضرات</CardTitle>
                    <CardDescription>عرض وحذف المحاضرات الموجودة.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {lectures.length > 0 ? lectures.map((lecture) => (
                            <div key={lecture.id} className="flex items-center justify-between p-4 border rounded-md">
                                <div>
                                    <h4 className="font-bold">{lecture.title}</h4>
                                    <p className="text-sm text-muted-foreground">{lecture.description}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{lecture.year}</span>
                                        <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{lecture.semester}</span>
                                    </div>
                                </div>
                                <Button variant="destructive" size="icon" onClick={() => handleDelete(lecture.id, lecture.pdfFileName)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        )) : (
                            <p className="text-center text-muted-foreground">لا توجد محاضرات حاليًا.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
