
"use server";

import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { revalidatePath } from "next/cache";

export async function updateUserSettings(userId: string, year: string) {
  if (!userId || !year) {
    return { error: "معلومات غير كافية." };
  }

  try {
    const userDocRef = doc(db, "users", userId);
    await setDoc(userDocRef, { year: year }, { merge: true });
    
    // Revalidate the dashboard layout and lectures page to reflect changes
    revalidatePath('/dashboard', 'layout');
    revalidatePath('/dashboard/lectures');

    return { success: "تم تحديث الإعدادات بنجاح." };
  } catch (error) {
    console.error("Error updating user settings:", error);
    return { error: "فشل تحديث الإعدادات." };
  }
}
