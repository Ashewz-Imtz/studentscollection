import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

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

export default function RemindersPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Reminder Rules Engine" />
      <div>
        <h2 className="text-xl font-semibold text-primary mb-4">
          Sequence Configuration
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reminderRules.map((rule) => (
            <Card key={rule.title}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-sm text-muted-foreground">{rule.title}</h3>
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
      </div>
    </div>
  );
}
