export const EXPORT_OPTIONS = ['PDF', 'CSV'];

export const FILTER_OPTIONS = [
  'All providers',
  'Green (80%+)',
  'Yellow (60-79%)',
  'Red (<60%)',
];

export const REPORT_HISTORY = [
  {
    name: 'Dr. Sarah Johnson',
    role: 'Cardiologist',
    ready: '95%',
    verify: 'Complete',
    verifyColor: 'bg-green-100 text-green-600',
    docs: '4/4',
  },
  {
    name: 'Dr. Michael Chen',
    role: 'Emergency Med',
    ready: '78%',
    verify: 'Pending',
    verifyColor: 'bg-yellow-100 text-yellow-600',
    docs: '3/4',
  },
  {
    name: 'Dr. Emily Davis',
    role: 'Pediatrician',
    ready: '45%',
    verify: 'Incomplete',
    verifyColor: 'bg-red-100 text-red-600',
    docs: '2/4',
  },
];
