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
import { courseData, batchData, financeProviders } from '@/lib/data';
import { ScrollArea } from '../ui/scroll-area';
import { Textarea } from '../ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { cn } from '@/lib/utils';
import { Calendar } from '../ui/calendar';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Student Name is required.' }),
  phone: z.string().min(10, { message: 'Phone number must be at least 10 digits.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }).optional().or(z.literal('')),
  course: z.string({ required_error: 'Please select a course.' }),
  batch: z.string().optional(),
  joiningDate: z.date({ required_error: "Joining date is required." }),
  address: z.string().optional(),

  // Fee details
  feeAmount: z.coerce.number().min(1, { message: 'Fee amount is required.' }),
  paidAmount: z.coerce.number().min(0, { message: 'Paid amount must be a positive number.' }).optional(),

  // New fields
  payment_mode: z.enum(['Full', 'Installment', 'Finance']),
  
  // Installment fields
  installment_type: z.enum(['Monthly', 'Weekly', 'Custom']).optional(),
  number_of_installments: z.coerce.number().optional(),
  installment_start_date: z.date().optional(),

  // Finance fields
  finance_provider: z.string().optional(),
  finance_reference_id: z.string().optional(),
  finance_amount: z.coerce.number().optional(),
  emi_due_date: z.date().optional(),
  emi_amount: z.coerce.number().optional(),

}).superRefine((data, ctx) => {
    if (data.feeAmount && data.paidAmount && data.paidAmount > data.feeAmount) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Paid amount cannot be greater than total fee.",
            path: ["paidAmount"],
        });
    }
    if (data.payment_mode === 'Installment') {
        if (!data.installment_type) {
            ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Installment type is required.", path: ["installment_type"] });
        }
        if (!data.number_of_installments || data.number_of_installments <= 0) {
            ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Number of installments must be greater than 0.", path: ["number_of_installments"] });
        }
        if (!data.installment_start_date) {
            ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Installment start date is required.", path: ["installment_start_date"] });
        }
    }
    if (data.payment_mode === 'Finance') {
        if (!data.finance_provider) {
            ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Finance provider is required.", path: ["finance_provider"] });
        }
    }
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
      address: '',
      payment_mode: 'Full',
    },
  });

  const paymentMode = form.watch('payment_mode');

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
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Intake New Student</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new student. Required fields are marked with an *.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <ScrollArea className="h-[65vh] -mx-6">
              <div className="space-y-8 px-6 py-4">
                
                {/* Student Details */}
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Student Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                            name="joiningDate"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                <FormLabel>Joining Date *</FormLabel>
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
                                            format(field.value, "dd/MM/yyyy")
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
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                                <FormItem className='md:col-span-2'>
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
                </div>

                <Separator />
                
                {/* Course Details */}
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Course & Batch</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    </div>
                </div>

                <Separator />
                
                {/* Payment Details */}
                <div className="space-y-6">
                    <h3 className="text-lg font-medium">Payment Details</h3>
                     <FormField
                        control={form.control}
                        name="payment_mode"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormLabel>Payment Mode *</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex flex-col sm:flex-row gap-4"
                                    >
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="Full" />
                                        </FormControl>
                                        <FormLabel className="font-normal">Full Payment</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="Installment" />
                                        </FormControl>
                                        <FormLabel className="font-normal">Installment Plan</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                        <RadioGroupItem value="Finance" />
                                        </FormControl>
                                        <FormLabel className="font-normal">Finance Provider</FormLabel>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        />
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg bg-muted/30">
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
                                <FormLabel>Paid Amount (Upfront)</FormLabel>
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
                                    (form.watch('feeAmount') || 0) - (form.watch('paidAmount') || 0)
                                    } />
                            </FormControl>
                        </FormItem>
                    </div>

                    {/* Installment Plan Fields */}
                    {paymentMode === 'Installment' && (
                        <div className="space-y-4 p-4 border rounded-lg">
                             <h4 className="font-medium text-muted-foreground">Installment Plan Details</h4>
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField
                                    control={form.control}
                                    name="installment_type"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Installment Type *</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="Monthly">Monthly</SelectItem>
                                                <SelectItem value="Weekly">Weekly</SelectItem>
                                                <SelectItem value="Custom">Custom</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="number_of_installments"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>No. of Installments *</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="e.g. 6" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="installment_start_date"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                        <FormLabel>Start Date *</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                                        {field.value ? format(field.value, "dd/MM/yyyy") : <span>Pick a date</span>}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar 
                                                    mode="single" 
                                                    selected={field.value} 
                                                    onSelect={field.onChange} 
                                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                                    initialFocus />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                             </div>
                        </div>
                    )}

                     {/* Finance Provider Fields */}
                    {paymentMode === 'Finance' && (
                        <div className="space-y-4 p-4 border rounded-lg">
                             <h4 className="font-medium text-muted-foreground">Finance Provider Details</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="finance_provider"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Finance Provider *</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger><SelectValue placeholder="Select a provider" /></SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {financeProviders.map((provider) => (
                                                    <SelectItem key={provider} value={provider}>{provider}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={form.control}
                                    name="finance_reference_id"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Reference ID</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Agreement No." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="finance_amount"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Finance Amount</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="e.g. 70000" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="emi_amount"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>EMI Amount</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="e.g. 5000" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                 <FormField
                                    control={form.control}
                                    name="emi_due_date"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                        <FormLabel>Next EMI Due Date</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                                        {field.value ? format(field.value, "dd/MM/yyyy") : <span>Pick a date</span>}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar 
                                                    mode="single" 
                                                    selected={field.value} 
                                                    onSelect={field.onChange}
                                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                                    initialFocus />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                             </div>
                        </div>
                    )}
                </div>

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
