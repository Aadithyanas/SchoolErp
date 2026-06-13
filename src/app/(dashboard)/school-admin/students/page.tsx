'use client';

import { useState, useEffect } from 'react';
import { Student } from '@/types';
import { columns } from './columns';
import { DataTable } from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import studentsData from '@/data/students.json';

export default function StudentsPage() {
  const [data, setData] = useState<Student[]>([]);

  useEffect(() => {
    // In a real app, this would be an API call
    setData(studentsData as Student[]);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Student Management</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Student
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
