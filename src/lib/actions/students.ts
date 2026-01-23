'use server';

import { addDoc, collection, doc, Firestore, serverTimestamp, setDoc } from "firebase/firestore";
import type { FormValues } from "@/components/students/intake-student-dialog";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

type StudentData = FormValues & {
    balance: number;
    status: 'Paid' | 'Partial' | 'Pending';
    createdAt: any;
};

export async function addStudent(db: Firestore, data: FormValues) {
    const feeAmount = data.feeAmount || 0;
    const paidAmount = data.paidAmount || 0;
    const balance = feeAmount - paidAmount;

    let status: 'Paid' | 'Partial' | 'Pending' = 'Pending';
    if (paidAmount > 0) {
        status = paidAmount >= feeAmount ? 'Paid' : 'Partial';
    }

    const studentCollection = collection(db, 'students');
    const newDocRef = doc(studentCollection);

    const studentData = {
        ...data,
        joiningDate: data.joiningDate ? data.joiningDate.toISOString().split('T')[0] : null,
        balance,
        status,
        createdAt: serverTimestamp(),
        id: newDocRef.id,
    };
    
    setDoc(newDocRef, studentData)
        .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
                path: newDocRef.path,
                operation: 'create',
                requestResourceData: studentData,
            });
            errorEmitter.emit('permission-error', permissionError);
            // Re-throw the original error to be caught by the calling function
            throw serverError;
        });
}
