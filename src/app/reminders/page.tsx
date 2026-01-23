'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const reminderRules = [
  {
    title: 'Early Warning',
    details: '-5 Days via Email',
  },
  {
    title: 'Due Date Alert',
    details: 'On Date via WhatsApp',
  },
  {
    title: 'Soft Overdue',
    details: '+3 Days via WhatsApp',
  },
  {
    title: 'Final Notice',
    details: '+15 Days via SMS/Legal',
  },
];

function InstallmentSystemStepper() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Fee Plan</CardTitle>
        <CardDescription>
          Step {step} of 4: Define the installment structure, penalties, and
          discounts.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[280px]">
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Installment Type</Label>
              <RadioGroup defaultValue="monthly" className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="monthly" id="monthly" />
                  <Label htmlFor="monthly">Monthly</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="weekly" id="weekly" />
                  <Label htmlFor="weekly">Weekly</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="custom" id="custom" />
                  <Label htmlFor="custom">Custom Dates</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="total-fee">Total Fee</Label>
                <Input id="total-fee" placeholder="e.g., 12000" type="number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="installments">Number of Installments</Label>
                <Input id="installments" placeholder="e.g., 6" type="number" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Example: ₹12,000 total fee with 6 monthly installments will
              generate 6 records of ₹2,000 each.
            </p>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Late Fee / Penalty</Label>
              <RadioGroup defaultValue="none" className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="none" id="none" />
                  <Label htmlFor="none">None</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fixed" id="fixed" />
                  <Label htmlFor="fixed">Fixed Amount</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="percentage" id="percentage" />
                  <Label htmlFor="percentage">Percentage</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="late-fee-value">Late Fee Value</Label>
                <Input
                  id="late-fee-value"
                  placeholder="e.g., 100 or 2"
                  type="number"
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              This penalty will be applied if the due date is missed.
            </p>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Discount / Scholarship</Label>
              <RadioGroup defaultValue="none" className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="none-discount" id="none-discount" />
                  <Label htmlFor="none-discount">None</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="flat" id="flat" />
                  <Label htmlFor="flat">Flat Amount</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="percentage-discount"
                    id="percentage-discount"
                  />
                  <Label htmlFor="percentage-discount">Percentage</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="discount-amount">Discount Amount</Label>
                <Input
                  id="discount-amount"
                  placeholder="e.g., 1000 or 10"
                  type="number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Discount</Label>
                <Input id="reason" placeholder="e.g., Early Bird Offer" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Discount is applied to the total fee before generating
              installments.
            </p>
          </div>
        )}
        {step === 4 && (
          <div className="space-y-4">
            <h4 className="font-medium">Review Fee Plan</h4>
            <div className="p-4 border rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Total Fee:</span>{' '}
                <span className="font-medium">₹12,000</span>
              </div>
              <div className="flex justify-between">
                <span>Discount:</span>{' '}
                <span className="font-medium text-green-600">- ₹1,000</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2">
                <span>Final Fee:</span> <span>₹11,000</span>
              </div>
            </div>
            <div className="p-4 border rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Installment Plan:</span>{' '}
                <span className="font-medium">6 Monthly Payments</span>
              </div>
              <div className="flex justify-between">
                <span>Installment Amount:</span>{' '}
                <span className="font-medium">~₹1,833.33</span>
              </div>
            </div>
            <div className="p-4 border rounded-lg space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Late Fee Rule:</span>{' '}
                <span className="font-medium">₹100 Fixed Penalty</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="justify-between border-t pt-6">
        <Button variant="outline" onClick={prevStep} disabled={step === 1}>
          Previous
        </Button>
        {step < 4 ? (
          <Button onClick={nextStep}>Next</Button>
        ) : (
          <Button>Save Plan</Button>
        )}
      </CardFooter>
    </Card>
  );
}

export default function RemindersPage() {
  return (
    <>
      <PageHeader title="Reminder Rules Engine" />
      <Tabs defaultValue="installment-system" className="mt-4">
        <TabsList>
          <TabsTrigger value="installment-system">
            Installment System
          </TabsTrigger>
          <TabsTrigger value="sequence-configuration">
            Sequence Configuration
          </TabsTrigger>
        </TabsList>
        <TabsContent value="installment-system" className="mt-6">
          <InstallmentSystemStepper />
        </TabsContent>
        <TabsContent value="sequence-configuration" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reminderRules.map((rule) => (
              <Card key={rule.title}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm text-muted-foreground">
                      {rule.title}
                    </h3>
                    <Button
                      variant="link"
                      className="text-xs p-0 h-auto -mt-1 text-primary"
                    >
                      Edit Template
                    </Button>
                  </div>
                  <p className="text-lg font-bold mt-2">{rule.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
