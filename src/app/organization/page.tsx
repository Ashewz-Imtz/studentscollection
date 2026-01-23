import {
  AlertTriangle,
  BookOpen,
  Landmark,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { PageHeader } from '@/components/page-header';
import { formatCurrency } from '@/lib/utils';

const courseData = [
  {
    code: 'C01',
    name: 'Computer Science',
    baseFee: 120000,
    duration: '4 Years',
    activeStudents: 145,
  },
  {
    code: 'C02',
    name: 'Data Science',
    baseFee: 150000,
    duration: '2 Years',
    activeStudents: 88,
  },
  {
    code: 'C03',
    name: 'UI/UX Design',
    baseFee: 85000,
    duration: '1 Year',
    activeStudents: 42,
  },
];

export default function OrganizationPage() {
  return (
    <>
      <PageHeader title="Organization Settings" />
      <Tabs defaultValue="bank-details" className="mt-4">
        <TabsList className="grid w-full grid-cols-2 max-w-sm">
          <TabsTrigger value="bank-details">
            <Landmark className="mr-2 h-4 w-4" />
            BANK DETAILS (MIRROR)
          </TabsTrigger>
          <TabsTrigger value="course-settings">
            <BookOpen className="mr-2 h-4 w-4" />
            COURSE SETTINGS
          </TabsTrigger>
        </TabsList>
        <TabsContent value="bank-details" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Fee Collection Bank Account</span>
                    <Badge
                      variant="outline"
                      className="border-green-500 bg-green-50 text-green-700 dark:border-green-500/50 dark:bg-green-900/20 dark:text-green-400"
                    >
                      Verified Account
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 mb-6 text-sm">
                    <div>
                      <p className="text-muted-foreground">ACCOUNT NAME</p>
                      <p className="font-medium text-base">
                        Standard Institute of Technology
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">ACCOUNT NUMBER</p>
                      <p className="font-medium text-base">99887766554433</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">BANK NAME</p>
                      <p className="font-medium text-base">HDFC Bank Ltd</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">IFSC CODE</p>
                      <p className="font-medium text-base">HDFC0001234</p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-muted-foreground">BRANCH</p>
                      <p className="font-medium text-base">
                        Tech Park Branch, Bangalore
                      </p>
                    </div>
                  </div>

                  <Alert className="bg-orange-50 border-orange-200 text-orange-800 dark:bg-orange-900/30 dark:border-orange-700 dark:text-orange-300 [&>svg]:text-orange-500">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Bank details are mirrored directly from Co-Book AI
                      Accounting. To change these, please send a
                      "UPDATE_BANK_INFO" instruction for verification.
                    </AlertDescription>
                  </Alert>

                  <div className="flex items-center gap-4 mt-6">
                    <Button>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Sync with Co-Book
                    </Button>
                    <Button variant="outline">
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Request Change
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1">
              <Card className="text-center h-full">
                <CardHeader>
                  <CardTitle>Collection QR</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center">
                  <div className="p-4 bg-white rounded-lg inline-block">
                    <svg
                      width="160"
                      height="160"
                      viewBox="0 0 32 32"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2H4C2.89543 2 2 2.89543 2 4V12H4V4H12V2ZM12 10H10V12H12V10ZM10 4H8V6H10V4ZM6 4H4V6H6V4ZM6 8H4V10H6V8ZM10 8H8V10H10V8Z"
                        fill="black"
                      />
                      <path
                        d="M4 12H2V10H4V12ZM2 18H4V20H2V18ZM4 22H2V24H4V22ZM8 28H10V30H8V28ZM14 28H12V30H14V28ZM16 26H18V28H16V26ZM16 22H18V24H16V22ZM20 22H22V24H20V22ZM24 24H26V26H24V24ZM26 20H28V22H26V20Z"
                        fill="black"
                      />
                      <path
                        d="M26 16H24V18H26V16ZM28 14H30V16H28V14ZM28 8H26V6H28V8ZM22 4H20V2H22V4ZM16 2H14V4H16V2Z"
                        fill="black"
                      />
                      <path
                        d="M20 10H18V8H20V10ZM18 6H16V4H18V6ZM24 10H22V8H24V10ZM22 6H20V4H22V6Z"
                        fill="black"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M28 2H20V12H30V4C30 2.89543 29.1046 2 28 2ZM28 4V10H22V4H28Z"
                        fill="black"
                      />
                      <path
                        d="M2 28H4V30H2V28ZM6 30H4V28H6V30ZM8 26H6V28H8V26ZM10 24H8V26H10V24ZM12 22H10V24H12V22ZM14 20H12V22H14V20Z"
                        fill="black"
                      />
                      <path
                        d="M18 16H16V18H18V16ZM20 18H18V20H20V18ZM22 20H24V18H22V20ZM26 28H24V30H26V28ZM28 26H30V28H28V26Z"
g                        fill="black"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2 20H12V30H4C2.89543 30 2 29.1046 2 28V20ZM4 28V22H10V28H4Z"
                        fill="black"
                      />
                    </svg>
                  </div>
                  <p className="font-mono mt-4 text-sm">sit@hdfcbank</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Last Synced: 2024-04-21 09:15 AM
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="course-settings" className="mt-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">
              Course Fee Structure (Mirrored)
            </h2>
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh Master Data
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseData.map((course) => (
              <Card key={course.code}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-lg font-semibold">
                    <span className="text-primary">{course.name}</span>
                    <Badge variant="secondary">{course.code}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base Fee:</span>
                      <span className="font-medium">
                        {formatCurrency(course.baseFee)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Active Students:
                      </span>
                      <span className="font-medium">
                        {course.activeStudents}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="link"
                    className="px-0 pt-6 text-primary h-auto"
                  >
                    Update Fee Instruction
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
