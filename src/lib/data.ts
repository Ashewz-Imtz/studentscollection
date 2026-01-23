export const dashboardMetrics = [
  {
    id: 'receivable',
    title: 'Total Receivable',
    value: 125000,
    change: '+12.5%',
    changeType: 'increase',
  },
  {
    id: 'collected',
    title: 'Collected',
    value: 85000,
    change: '+20.1%',
    changeType: 'increase',
  },
  {
    id: 'pending',
    title: 'Pending',
    value: 25000,
    change: '-5.2%',
    changeType: 'decrease',
  },
  {
    id: 'overdue',
    title: 'Overdue',
    value: 15000,
    change: '+3.8%',
    changeType: 'increase',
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

export const students = [
  {
    id: 'S001',
    name: 'Arjun Mehta',
    course: 'Computer Science',
    parentContact: 'Rajesh Mehta',
    status: 'Paid',
  },
  {
    id: 'S002',
    name: 'Sanya Iyer',
    course: 'Data Science',
    parentContact: 'Anita Iyer',
    status: 'Overdue',
  },
  {
    id: 'S003',
    name: 'Vikram Singh',
    course: 'UI/UX Design',
    parentContact: 'Karan Singh',
    status: 'Partial',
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
];
