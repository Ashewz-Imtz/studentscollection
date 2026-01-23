'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { addStudent } from '@/lib/actions/students';
import { useFirestore } from '@/firebase';
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus } from 'lucide-react';
import { courseData, batchData } from '@/lib/data';
import { ScrollArea } from '../ui/scroll-area';
import { Textarea } from '../ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { cn } from '@/lib/utils';
import { Calendar } from '../ui/calendar';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Student Name is required.' }),
  phone: z.string().min(10, { message: 'Phone number must be at least 10 digits.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }).optional().or(z.literal('')),
  course: z.string({ required_error: 'Please select a course.' }),
  batch: z.string().optional(),
  feeAmount: z.coerce.number().min(0, { message: 'Fee amount must be a positive number.' }),
  paidAmount: z.coerce.number().min(0, { message: 'Paid amount must be a positive number.' }).optional(),
  joiningDate: z.date().optional(),
  address: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;

export function IntakeStudentDialog() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      batch: '',
      feeAmount: 0,
      paidAmount: 0,
      address: '',
    },
  });

  async function onSubmit(values: FormValues) {
    if (!firestore) {
        toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "Could not connect to the database.",
        });
        return;
    }

    try {
        await addStudent(firestore, values);
        toast({
            title: 'Student Added Successfully',
            description: `${values.name} has been added to the student directory.`,
        });
        setOpen(false);
        form.reset();
    } catch (e: any) {
        console.error(e);
        toast({
            variant: "destructive",
            title: "Failed to save student.",
            description: e.message || "An unexpected error occurred. Please try again.",
        });
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Intake Student
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Intake New Student</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new student. Required fields are marked with an *.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <ScrollArea className="h-[60vh] -mx-6">
              <div className="space-y-6 px-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Student Name *</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. Arjun Mehta" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. 9876543210" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. arjun.mehta@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="course"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Course *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a course" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {courseData.map((course) => (
                                <SelectItem key={course.code} value={course.name}>
                                {course.name}
                                </SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                        control={form.control}
                        name="batch"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Batch</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a batch" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                {batchData.map((batch) => (
                                    <SelectItem key={batch.value} value={batch.value}>
                                    {batch.label}
                                    </SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="joiningDate"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                            <FormLabel>Joining Date</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                <FormControl>
                                    <Button
                                    variant={"outline"}
                                    className={cn(
                                        "pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                    )}
                                    >
                                    {field.value ? (
                                        format(field.value, "PPP")
                                    ) : (
                                        <span>Pick a date</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={field.value}
                                    onSelect={field.onChange}
                                    disabled={(date) =>
                                        date > new Date() || date < new Date("1900-01-01")
                                      }
                                    initialFocus
                                />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="space-y-2">
                    <h3 className="text-md font-medium">Fee Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 border rounded-lg">
                        <FormField
                            control={form.control}
                            name="feeAmount"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Total Fee Amount *</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="e.g. 120000" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="paidAmount"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Paid Amount</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="e.g. 50000" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormItem>
                            <FormLabel>Balance</FormLabel>
                            <FormControl>
                                <Input disabled value={
                                    (form.getValues('feeAmount') || 0) - (form.getValues('paidAmount') || 0)
                                    } />
                            </FormControl>
                        </FormItem>
                    </div>
                </div>

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter student's full address"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </ScrollArea>
            <DialogFooter className="mt-4 px-6 pt-4 border-t">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Adding...' : 'Add Student'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
