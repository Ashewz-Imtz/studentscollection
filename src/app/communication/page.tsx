import { MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

export default function CommunicationPage() {
  return (
    <>
      <PageHeader title="Communication Log" />
      <Card>
        <CardContent className="flex items-center p-6 gap-6">
          <MessageSquare className="h-10 w-10 text-muted-foreground shrink-0" />
          <div>
            <h2 className="text-lg font-semibold">Communication Log</h2>
            <p className="text-sm text-muted-foreground">
              Read-only history of sent WhatsApp/SMS/Email messages.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
