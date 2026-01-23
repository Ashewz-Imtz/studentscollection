export const dashboardMetrics = [
  {
    id: 'receivable',
    title: 'Total Receivable',
    value: 125000,
    change: '+12.5% from last month',
    changeType: 'increase',
  },
  {
    id: 'collected',
    title: 'Collected',
    value: 85000,
    change: '+20.1% from last month',
    changeType: 'increase',
  },
  {
    id: 'pending',
    title: 'Pending',
    value: 25000,
    change: '-5.2% from last month',
    changeType: 'decrease',
  },
  {
    id: 'overdue',
    title: 'Overdue',
    value: 15000,
    change: '+3.8% from last month',
    changeType: 'increase',
  },
];

export const installmentMetrics = [
  {
    id: 'overdue_students',
    title: 'Overdue Students',
    value: 5,
    change: '2 new today',
    changeType: 'increase',
    isCurrency: false,
  },
  {
    id: 'todays_collection',
    title: 'Today\'s Collection',
    value: 15000,
    change: '+5% from yesterday',
    changeType: 'increase',
    isCurrency: true,
  },
  {
    id: 'upcoming_dues',
    title: 'Upcoming Dues (7d)',
    value: 22000,
    change: '-10% from last week',
    changeType: 'decrease',
    isCurrency: true,
  },
  {
    id: 'penalty_collected',
    title: 'Penalty Collected',
    value: 500,
    change: '+1% from last month',
    changeType: 'increase',
    isCurrency: true,
  },
];

export const collectionChartData = [
  { month: 'Jan', collected: 18600, pending: 8000 },
  { month: 'Feb', collected: 30500, pending: 5000 },
  { month: 'Mar', collected: 23700, pending: 7200 },
  { month: 'Apr', collected: 27800, pending: 6000 },
  { month: 'May', collected: 18900, pending: 8900 },
  { month: 'Jun', collected: 23900, pending: 4500 },
];

export const instructionLog = [
  {
    action: 'Invoice #INV-001 Created',
    status: 'Success',
    timestamp: '2024-07-29 10:00 AM',
  },
  {
    action: 'Reminder for John D. sent',
    status: 'Success',
    timestamp: '2024-07-29 09:30 AM',
  },
  {
    action: 'Payment plan for Jane S. updated',
    status: 'Pending',
    timestamp: '2024-07-29 09:15 AM',
  },
  {
    action: 'Invoice #INV-002 Created',
    status: 'Success',
    timestamp: '2024-07-28 02:45 PM',
  },
  {
    action: 'Failed reminder to M. Knight',
    status: 'Failed',
    timestamp: '2024-07-28 01:00 PM',
  },
];

export const courseData = [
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
  {
    code: 'C04',
    name: 'Mechanical Engineering',
    baseFee: 110000,
    duration: '4 Years',
    activeStudents: 120,
  },
  {
    code: 'C05',
    name: 'Electrical Engineering',
    baseFee: 115000,
    duration: '4 Years',
    activeStudents: 110,
  },
  {
    code: 'C06',
    name: 'Civil Engineering',
    baseFee: 100000,
    duration: '4 Years',
    activeStudents: 95,
  },
  {
    code: 'C07',
    name: 'Business Administration',
    baseFee: 95000,
    duration: '3 Years',
    activeStudents: 200,
  },
  {
    code: 'C08',
    name: 'Marketing',
    baseFee: 90000,
    duration: '3 Years',
    activeStudents: 150,
  },
  {
    code: 'C09',
    name: 'Finance',
    baseFee: 130000,
    duration: '2 Years',
    activeStudents: 100,
  },
  {
    code: 'C10',
    name: 'Animation and VFX',
    baseFee: 160000,
    duration: '3 Years',
    activeStudents: 75,
  },
  {
    code: 'C11',
    name: 'Game Design and Development',
    baseFee: 170000,
    duration: '3 Years',
    activeStudents: 60,
  },
  {
    code: 'C12',
    name: 'Digital Marketing',
    baseFee: 75000,
    duration: '1 Year',
    activeStudents: 180,
  },
  {
    code: 'C13',
    name: 'Artificial Intelligence and Machine Learning',
    baseFee: 180000,
    duration: '2 Years',
    activeStudents: 90,
  },
];

export const batchData = [
  { value: '2024-A', label: '2024 Section A' },
  { value: '2024-B', label: '2024 Section B' },
  { value: '2024-C', label: '2024 Section C' },
  { value: '2024-D', label: '2024 Section D' },
  { value: '2023-A', label: '2023 Section A' },
  { value: '2023-B', label: '2023 Section B' },
  { value: '2023-C', label: '2023 Section C' },
  { value: '2022-A', label: '2022 Section A' },
  { value: '2022-B', label: '2022 Section B' },
  { value: '2021-A', label: '2021 Section A' },
  { value: '2020-A', label: '2020 Section A' },
];

export const financeProviders = [
  'Bajaj Finserv',
  'HDB Financial Services',
  'ICICI Bank',
  'Kotak Mahindra Bank',
  'Propelld',
  'Financepeer',
  'Other',
];
