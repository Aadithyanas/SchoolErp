'use client';

import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';

type Ticket = {
  id: string;
  subject: string;
  requester: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Closed';
  date: string;
};

const dummyData: Ticket[] = [
  { id: 'TKT-2001', subject: 'Laptop not connecting to WiFi', requester: 'Alice Smith', priority: 'High', status: 'Open', date: 'Oct 12, 2025' },
  { id: 'TKT-2002', subject: 'Need access to Marketing folder', requester: 'Bob Jones', priority: 'Medium', status: 'In Progress', date: 'Oct 11, 2025' },
  { id: 'TKT-2003', subject: 'Printer on 3rd floor is jammed', requester: 'Charlie Brown', priority: 'Low', status: 'Closed', date: 'Oct 10, 2025' },
  { id: 'TKT-2004', subject: 'Requesting software license', requester: 'Diana Prince', priority: 'Medium', status: 'Open', date: 'Oct 13, 2025' },
  { id: 'TKT-2005', subject: 'System crash during presentation', requester: 'Evan Wright', priority: 'High', status: 'In Progress', date: 'Oct 13, 2025' },
];

const columns: ColumnDef<Ticket>[] = [
  { accessorKey: 'id', header: 'Ticket ID' },
  { accessorKey: 'subject', header: 'Subject' },
  { accessorKey: 'requester', header: 'Requester' },
  { 
    accessorKey: 'priority', 
    header: 'Priority',
    cell: ({ row }) => {
      const priority = row.getValue('priority') as string;
      const color = priority === 'High' ? 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400' : 
                    priority === 'Medium' ? 'text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400' : 
                    'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400';
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${color}`}>{priority}</span>;
    }
  },
  { 
    accessorKey: 'status', 
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      const color = status === 'Closed' ? 'text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-400' : 
                    status === 'In Progress' ? 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400' : 
                    'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400';
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${color}`}>{status}</span>;
    }
  },
  { accessorKey: 'date', header: 'Date Created' },
];

export default function SuperAdminTicketsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Global Support Tickets</h2>
        <p className="text-muted-foreground mt-2">Manage system-wide support tickets and requests.</p>
      </div>
      <DataTable columns={columns} data={dummyData} searchKey="subject" />
    </div>
  );
}
