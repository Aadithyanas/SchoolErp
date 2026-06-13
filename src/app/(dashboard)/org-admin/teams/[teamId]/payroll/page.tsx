'use client';

import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';

type Payroll = {
  id: string;
  employeeName: string;
  department: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'Processing';
  date: string;
};

const dummyData: Payroll[] = [
  { id: 'PR-1001', employeeName: 'Alice Smith', department: 'Engineering', amount: '$5,200', status: 'Paid', date: 'Oct 01, 2025' },
  { id: 'PR-1002', employeeName: 'Bob Jones', department: 'Marketing', amount: '$4,100', status: 'Paid', date: 'Oct 01, 2025' },
  { id: 'PR-1003', employeeName: 'Charlie Brown', department: 'Sales', amount: '$3,800', status: 'Pending', date: 'Nov 01, 2025' },
  { id: 'PR-1004', employeeName: 'Diana Prince', department: 'HR', amount: '$4,500', status: 'Processing', date: 'Nov 01, 2025' },
  { id: 'PR-1005', employeeName: 'Evan Wright', department: 'Engineering', amount: '$5,500', status: 'Pending', date: 'Nov 01, 2025' },
];

const columns: ColumnDef<Payroll>[] = [
  { accessorKey: 'id', header: 'Payroll ID' },
  { accessorKey: 'employeeName', header: 'Employee' },
  { accessorKey: 'department', header: 'Department' },
  { accessorKey: 'amount', header: 'Amount' },
  { 
    accessorKey: 'status', 
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      const color = status === 'Paid' ? 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400' : 
                    status === 'Pending' ? 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                    'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400';
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${color}`}>{status}</span>;
    }
  },
  { accessorKey: 'date', header: 'Date' },
];

export default function TeamPayrollPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Team Payroll Management</h2>
        <p className="text-muted-foreground mt-2">Manage employee payrolls and view payment statuses for this team.</p>
      </div>
      <DataTable columns={columns} data={dummyData} searchKey="employeeName" />
    </div>
  );
}
