'use client';

import { collection } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useFirestore } from '@/firebase';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn, formatCurrency } from '@/lib/utils';
import { Search, FileText, Eye, Send } from 'lucide-react';
import { IntakeStudentDialog } from '@/components/students/intake-student-dialog';
import { Skeleton } from '@/components/ui/skeleton';

export type StudentStatus = 'Paid' | 'Overdue' | 'Partial' | 'Pending';

export type Student = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  course: string;
  batch?: string;
  feeAmount?: number;
  paidAmount?: number;
  balance?: number;
  joiningDate?: string;
  address?: string;
  status: StudentStatus;
};

export default function StudentsPage() {
  const firestore = useFirestore();
  const { data: students, loading } = useCollection<Student>(
    firestore ? collection(firestore, 'students') : null
  );

  return (
    <>
      <PageHeader title="Student Directory">
        <IntakeStudentDialog />
      </PageHeader>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name, ID or parent..." className="pl-10" />
        </div>
        <span className="text-sm text-muted-foreground">Or</span>
        <Button variant="outline">
          <FileText className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Balance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-20" /></TableCell>
                  </TableRow>
                ))
              ) : (
                students?.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-mono text-sm">{student.id.substring(0, 6).toUpperCase()}</TableCell>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.course}</TableCell>
                    <TableCell>{student.balance ? formatCurrency(student.balance) : '-'}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn('capitalize', {
                          'border-green-200 bg-green-100 text-green-800 dark:border-green-700 dark:bg-green-900/30 dark:text-green-300':
                            student.status === 'Paid',
                          'border-red-200 bg-red-100 text-red-800 dark:border-red-700 dark:bg-red-900/30 dark:text-red-300':
                            student.status === 'Overdue',
                          'border-yellow-200 bg-yellow-100 text-yellow-800 dark:border-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300':
                            student.status === 'Partial',
                          'border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-700 dark:bg-blue-900/30 dark:text-blue-300':
                            student.status === 'Pending',
                        })}
                      >
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
