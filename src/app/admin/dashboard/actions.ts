"use server";

import { revalidatePath } from "next/cache";
import { db, storage } from "@/lib/firebase";
import { Lecture, LectureSchema } from "@/lib/types";
import { addDoc, collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { deleteObject, ref } from "firebase/storage";
import { z } from "zod";

const CreateLectureSchema = LectureSchema.omit({ id: true });

export type State = {
    errors?: {
        title?: string[];
        description?: string[];
        pdfUrl?: string[];
        pdfFileName?: string[];
        semester?: string[];
        year?: string[];
        exam?: string[];
        questions?: string[];
    };
    message?: string | null;
};

export async function createLecture(prevState: State, formData: FormData) {
    const questions = JSON.parse(formData.get('questions_json') as string || '[]');

    const validatedFields = CreateLectureSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        pdfUrl: formData.get("pdfUrl"),
        pdfFileName: formData.get("pdfFileName"),
        semester: formData.get("semester"),
        year: formData.get("year"),
        exam: {
            questions: questions
        },
    });

    if (!validatedFields.success) {
        console.log(validatedFields.error.flatten().fieldErrors);
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "فشلت عملية الإنشاء. يرجى مراجعة الحقول.",
        };
    }

    try {
        await addDoc(collection(db, "lectures"), validatedFields.data);
    } catch (e) {
        return {
            message: "خطأ في قاعدة البيانات: فشلت عملية إنشاء المحاضرة.",
        };
    }

    revalidatePath("/admin/dashboard");
    return {
        message: "تم إنشاء المحاضرة بنجاح.",
    };
}

export async function getLectures(): Promise<Lecture[]> {
    const lecturesCol = collection(db, 'lectures');
    const lectureSnapshot = await getDocs(lecturesCol);
    const lectureList = lectureSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lecture));
    return lectureList;
}

export async function deleteLecture(id: string, pdfFileName: string) {
    try {
        // Delete the file from Firebase Storage
        if(pdfFileName) {
            const fileRef = ref(storage, `lectures/${pdfFileName}`);
            await deleteObject(fileRef);
        }

        // Delete the document from Firestore
        await deleteDoc(doc(db, "lectures", id));
        
        revalidatePath("/admin/dashboard");
        return { message: "تم حذف المحاضرة بنجاح." };

    } catch (e) {
        console.error("Error deleting lecture:", e);
        return { message: "خطأ في قاعدة البيانات: فشلت عملية حذف المحاضرة." };
    }
}
