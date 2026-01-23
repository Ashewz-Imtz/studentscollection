import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

export default function RemindersPage() {
  return (
    <>
      <PageHeader title="Reminder Rules" />
      <Card>
        <CardHeader>
          <CardTitle>Manage Reminder Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            This section is for defining and managing automated reminder rules.
            Functionality to be implemented.
          </p>
        </CardContent>
      </Card>
    </>
  );
}
