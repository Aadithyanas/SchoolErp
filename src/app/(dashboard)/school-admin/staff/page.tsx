'use client';

import { useState, useEffect } from 'react';
import { Staff } from '@/types';
import { columns } from './columns';
import { DataTable } from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
// We'll fallback to empty array if file doesn't exist
let modData: any = [];
try {
  modData = require('@/data/staff.json');
} catch (e) {}

export default function StaffPage() {
  const [data, setData] = useState<Staff[]>([]);

  useEffect(() => {
    setData(modData as Staff[]);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Staff Management</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      
      <div className="bg-background rounded-lg shadow">
        <div className="p-6">
          <DataTable columns={columns} data={data} searchKey="firstName" />
        </div>
      </div>
    </div>
  );
}
