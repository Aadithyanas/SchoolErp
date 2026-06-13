'use client';

import { Users, Briefcase, Calendar, IndianRupee } from 'lucide-react';
import { MetricCard } from '@/components/shared/MetricCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const attendanceData = [
  { name: 'Mon', attendance: 95 },
  { name: 'Tue', attendance: 96 },
  { name: 'Wed', attendance: 94 },
  { name: 'Thu', attendance: 97 },
  { name: 'Fri', attendance: 95 },
  { name: 'Sat', attendance: 85 },
];

export default function SchoolAdminDashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Operations Overview</h2>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Employees"
          value="500"
          icon={Users}
          trend={{ value: 5, isPositive: true }}
        />
        <MetricCard
          title="Active Departments"
          value="12"
          icon={Briefcase}
        />
        <MetricCard
          title="Avg. Attendance"
          value="95.4%"
          icon={Calendar}
          trend={{ value: 1.2, isPositive: false }}
        />
        <MetricCard
          title="Monthly Revenue"
          value="$124,500"
          icon={IndianRupee}
          description="85% collected this month"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Productivity Trend</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="stroke-primary"
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Upcoming Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[
                { title: 'Quarterly All-Hands Meeting', date: 'Oct 15, 2025' },
                { title: 'Product Launch v2.0', date: 'Oct 20, 2025' },
                { title: 'Annual Board Review', date: 'Nov 05, 2025' },
              ].map((event, i) => (
                <div key={i} className="flex items-center">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{event.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {event.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
