import { collection, doc, writeBatch, serverTimestamp, setDoc, updateDoc, type Firestore } from "firebase/firestore";
import type { FormValues } from "@/components/students/intake-student-dialog";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

async function createInstallments(db: Firestore, studentId: string, feeAmount: number, plan: {
    numberOfInstallments: number;
    startDate: Date;
    installmentType: 'Monthly' | 'Weekly' | 'Custom';
}) {
    // Installments are calculated on the remaining balance.
    const installmentAmount = feeAmount / plan.numberOfInstallments;
    const batch = writeBatch(db);

    for (let i = 0; i < plan.numberOfInstallments; i++) {
        const installmentRef = doc(collection(db, 'students', studentId, 'installments'));
        
        let dueDate = new Date(plan.startDate);
        if (plan.installmentType === 'Monthly') {
            dueDate.setMonth(dueDate.getMonth() + i);
        } else if (plan.installmentType === 'Weekly') {
            dueDate.setDate(dueDate.getDate() + (i * 7));
        }
        // NOTE: 'Custom' date logic is not implemented as it requires a more complex UI.

        const installmentData = {
            studentId,
            installmentNumber: i + 1,
            dueDate: dueDate.toISOString().split('T')[0],
            amount: Math.round(installmentAmount * 100) / 100, // Round to 2 decimal places
            status: 'Pending',
            penaltyAmount: 0,
            paidDate: null
        };
        batch.set(installmentRef, installmentData);
    }
    await batch.commit();
}


export async function addStudent(db: Firestore, data: FormValues): Promise<void> {
    const studentCollection = collection(db, 'students');
    const newDocRef = doc(studentCollection);

    const feeAmount = data.feeAmount || 0;
    const paidAmount = data.paidAmount || 0;
    const balance = feeAmount - paidAmount;

    let status: 'Paid' | 'Partial' | 'Pending' = 'Pending';
    if (paidAmount > 0) {
        status = balance <= 0 ? 'Paid' : 'Partial';
    }

    const studentData: any = {
        id: newDocRef.id,
        createdAt: serverTimestamp(),
        name: data.name,
        phone: data.phone,
        email: data.email,
        course: data.course,
        batch: data.batch,
        joiningDate: data.joiningDate ? data.joiningDate.toISOString().split('T')[0] : undefined,
        address: data.address,
        feeAmount,
        paidAmount,
        balance,
        status,
        payment_mode: data.payment_mode,
    };

    if (data.payment_mode === 'Installment') {
        studentData.installment_type = data.installment_type;
        studentData.number_of_installments = data.number_of_installments;
        studentData.installment_start_date = data.installment_start_date ? data.installment_start_date.toISOString().split('T')[0] : undefined;
        studentData.installment_plan_id = newDocRef.id; // Link to the student doc id to activate filter
        studentData.installment_status = 'On Track';
        studentData.next_due_date = studentData.installment_start_date;
    } else if (data.payment_mode === 'Finance') {
        studentData.finance_provider = data.finance_provider;
        studentData.finance_reference_id = data.finance_reference_id;
        studentData.finance_amount = data.finance_amount;
        studentData.emi_amount = data.emi_amount;
        studentData.next_due_date = data.emi_due_date ? data.emi_due_date.toISOString().split('T')[0] : undefined;
    }
    
    try {
        await setDoc(newDocRef, studentData);

        if (
            data.payment_mode === 'Installment' &&
            data.number_of_installments &&
            data.installment_start_date &&
            data.installment_type
        ) {
            await createInstallments(db, newDocRef.id, balance, {
                numberOfInstallments: data.number_of_installments,
                startDate: data.installment_start_date,
                installmentType: data.installment_type
            });
        }

    } catch (serverError: any) {
        const permissionError = new FirestorePermissionError({
            path: newDocRef.path,
            operation: 'create',
            requestResourceData: studentData,
        });
        errorEmitter.emit('permission-error', permissionError);
        // Re-throw the original error to be caught by the calling function
        throw serverError;
    }
}
