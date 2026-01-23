import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

export default function CommunicationPage() {
  return (
    <>
      <PageHeader title="Communication Log" />
      <Card>
        <CardHeader>
          <CardTitle>Log of All Communications</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            This section will maintain a log of all communications related to
            student collections. Functionality to be implemented.
          </p>
        </CardContent>
      </Card>
    </>
  );
}
