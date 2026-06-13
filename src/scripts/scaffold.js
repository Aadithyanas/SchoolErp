const fs = require('fs');
const path = require('path');

const modules = [
  { name: 'staff', label: 'Staff Management', dataFile: 'staff.json', type: 'Staff', key: 'firstName' },
  { name: 'classes', label: 'Class Management', dataFile: 'classes.json', type: 'Class', key: 'name' },
  { name: 'fees', label: 'Fee Management', dataFile: 'fees.json', type: 'FeeTransaction', key: 'amount' },
  { name: 'books', label: 'Library Management', dataFile: 'books.json', type: 'Book', key: 'title' },
];

const dashboardPath = path.join(__dirname, '../app/(dashboard)/school-admin');

modules.forEach((mod) => {
  const dirPath = path.join(dashboardPath, mod.name);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  const columnsContent = `'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ${mod.type} } from '@/types';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, MoreHorizontal, Eye, Edit, Trash } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export const columns: ColumnDef<${mod.type}>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: '${mod.key}',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          ${mod.key.charAt(0).toUpperCase() + mod.key.slice(1)}
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const item = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" /> View Details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Edit className="mr-2 h-4 w-4" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">
              <Trash className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
`;

  const pageContent = `'use client';

import { useState, useEffect } from 'react';
import { ${mod.type} } from '@/types';
import { columns } from './columns';
import { DataTable } from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
// We'll fallback to empty array if file doesn't exist
let modData: any = [];
try {
  modData = require('@/data/${mod.dataFile}');
} catch (e) {}

export default function ${mod.type}Page() {
  const [data, setData] = useState<${mod.type}[]>([]);

  useEffect(() => {
    setData(modData as ${mod.type}[]);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">${mod.label}</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      
      <div className="bg-background rounded-lg shadow">
        <div className="p-6">
          <DataTable columns={columns} data={data} searchKey="${mod.key}" />
        </div>
      </div>
    </div>
  );
}
`;

  fs.writeFileSync(path.join(dirPath, 'columns.tsx'), columnsContent);
  fs.writeFileSync(path.join(dirPath, 'page.tsx'), pageContent);
});

console.log('Scaffolded modules successfully');
