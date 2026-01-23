import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

export default function OrganizationPage() {
  return (
    <>
      <PageHeader title="Organization" />
      <Card>
        <CardHeader>
          <CardTitle>Organization Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            This section is for managing your organization's structures and
            details. Functionality to be implemented.
          </p>
        </CardContent>
      </Card>
    </>
  );
}
