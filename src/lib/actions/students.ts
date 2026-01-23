import { collection, doc, Firestore, serverTimestamp, setDoc } from "firebase/firestore";
import type { FormValues } from "@/components/students/intake-student-dialog";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

type StudentData = FormValues & {
    balance: number;
    status: 'Paid' | 'Partial' | 'Pending';
    createdAt: any;
    id: string;
    payment_mode: 'Full';
};

export function addStudent(db: Firestore, data: FormValues): Promise<void> {
    const feeAmount = data.feeAmount || 0;
    const paidAmount = data.paidAmount || 0;
    const balance = feeAmount - paidAmount;

    let status: 'Paid' | 'Partial' | 'Pending' = 'Pending';
    if (paidAmount > 0) {
        status = paidAmount >= feeAmount ? 'Paid' : 'Partial';
    }

    const studentCollection = collection(db, 'students');
    const newDocRef = doc(studentCollection);

    const studentData: StudentData = {
        ...data,
        joiningDate: data.joiningDate ? data.joiningDate.toISOString().split('T')[0] : undefined,
        balance,
        status,
        createdAt: serverTimestamp(),
        id: newDocRef.id,
        payment_mode: 'Full',
    };
    
    // The promise is returned to the caller, which will await it.
    return setDoc(newDocRef, studentData)
        .catch((serverError: any) => {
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
