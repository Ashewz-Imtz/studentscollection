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
    id: 'STU-001',
    name: 'Liam Johnson',
    email: 'liam.j@example.com',
    amountDue: 750,
    status: 'Pending',
    avatar: 'https://picsum.photos/seed/1/40/40',
  },
  {
    id: 'STU-002',
    name: 'Olivia Smith',
    email: 'olivia.s@example.com',
    amountDue: 0,
    status: 'Paid',
    avatar: 'https://picsum.photos/seed/2/40/40',
  },
  {
    id: 'STU-003',
    name: 'Noah Williams',
    email: 'noah.w@example.com',
    amountDue: 200,
    status: 'Overdue',
    avatar: 'https://picsum.photos/seed/3/40/40',
  },
  {
    id: 'STU-004',
    name: 'Emma Brown',
    email: 'emma.b@example.com',
    amountDue: 500,
    status: 'Pending',
    avatar: 'https://picsum.photos/seed/4/40/40',
  },
  {
    id: 'STU-005',
    name: 'Ava Jones',
    email: 'ava.j@example.com',
    amountDue: 0,
    status: 'Paid',
    avatar: 'https://picsum.photos/seed/5/40/40',
  },
  {
    id: 'STU-006',
    name: 'James Garcia',
    email: 'james.g@example.com',
    amountDue: 1200,
    status: 'Pending',
    avatar: 'https://picsum.photos/seed/6/40/40',
  },
];
