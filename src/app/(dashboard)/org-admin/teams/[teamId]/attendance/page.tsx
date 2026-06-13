'use client';

import { use, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarIcon, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

export default function TeamAttendancePage(props: { params: Promise<{ teamId: string }> }) {
  const params = use(props.params);
  const teamId = params.teamId;

  const teamName = teamId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') + (teamId.includes('team') ? '' : ' Team');

  const [attendance, setAttendance] = useState([
    { id: 1, name: 'Alice Johnson', status: 'Present', time: '09:00 AM' },
    { id: 2, name: 'Bob Smith', status: 'Absent', time: '-' },
    { id: 3, name: 'Charlie Brown', status: 'Late', time: '09:45 AM' },
    { id: 4, name: 'Diana Prince', status: 'Half Day', time: '12:00 PM' },
  ]);

  const handleStatusChange = (id: number, newStatus: string) => {
    setAttendance(attendance.map(record => 
      record.id === id ? { ...record, status: newStatus } : record
    ));
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Present': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'Absent': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'Late': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'Half Day': return <AlertCircle className="w-4 h-4 text-blue-500" />;
      default: return null;
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch(status) {
      case 'Present': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400';
      case 'Absent': return 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400';
      case 'Late': return 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400';
      case 'Half Day': return 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400';
      default: return 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-neutral-300';
    }
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{teamName} Attendance</h1>
          <p className="text-slate-500 dark:text-neutral-400 mt-1">Track and manage daily attendance for your team members.</p>
        </div>
        <div className="flex items-center gap-2 bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-2 rounded-xl shadow-sm backdrop-blur-md">
          <CalendarIcon className="w-4 h-4 text-slate-500 dark:text-neutral-400" />
          <span className="text-sm font-medium text-slate-700 dark:text-neutral-300">{today}</span>
        </div>
      </div>

      <div className="grid gap-6">
        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardHeader>
            <CardTitle className="text-xl text-slate-900 dark:text-white">Today's Roster</CardTitle>
            <CardDescription className="text-slate-500 dark:text-neutral-400">Update the attendance status for today.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-white/5">
                <TableRow className="border-b border-slate-200 dark:border-white/10 hover:bg-transparent">
                  <TableHead className="text-slate-500 dark:text-neutral-400 font-medium w-[250px]">Member Name</TableHead>
                  <TableHead className="text-slate-500 dark:text-neutral-400 font-medium">Log Time</TableHead>
                  <TableHead className="text-slate-500 dark:text-neutral-400 font-medium w-[200px]">Status</TableHead>
                  <TableHead className="text-slate-500 dark:text-neutral-400 font-medium text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendance.map((record) => (
                  <TableRow key={record.id} className="border-b border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5">
                    <TableCell className="font-medium text-slate-900 dark:text-white">{record.name}</TableCell>
                    <TableCell className="text-slate-500 dark:text-neutral-400">{record.time}</TableCell>
                    <TableCell>
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadgeClass(record.status)}`}>
                        {getStatusIcon(record.status)}
                        {record.status}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Select value={record.status} onValueChange={(val) => handleStatusChange(record.id, val || '')}>
                        <SelectTrigger className="w-[140px] ml-auto dark:bg-black dark:border-white/10 dark:text-white h-8 text-xs">
                          <SelectValue placeholder="Update Status" />
                        </SelectTrigger>
                        <SelectContent className="dark:bg-black dark:border-white/10">
                          <SelectItem value="Present">Present</SelectItem>
                          <SelectItem value="Absent">Absent</SelectItem>
                          <SelectItem value="Late">Late</SelectItem>
                          <SelectItem value="Half Day">Half Day</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="mt-6 flex justify-end">
              <Button className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 rounded-xl shadow-sm">
                Save Daily Log
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
