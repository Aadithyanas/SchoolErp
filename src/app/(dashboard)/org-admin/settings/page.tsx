'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Building2, Palette, CreditCard, Bell, Shield, Smartphone } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account settings and organization preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
        {/* Settings Navigation */}
        <div className="md:col-span-1 space-y-2">
          {[
            { name: 'Profile', icon: User, active: true },
            { name: 'Organization', icon: Building2, active: false },
            { name: 'Appearance', icon: Palette, active: false },
            { name: 'Notifications', icon: Bell, active: false },
            { name: 'Security', icon: Shield, active: false },
            { name: 'Billing', icon: CreditCard, active: false },
          ].map((item) => (
            <Button
              key={item.name}
              variant={item.active ? "secondary" : "ghost"}
              className={`w-full justify-start rounded-2xl ${item.active ? 'bg-white shadow-sm border border-slate-200/60 text-blue-700' : 'text-slate-600 hover:bg-white/50'}`}
            >
              <item.icon className={`mr-2 h-4 w-4 ${item.active ? 'text-blue-600' : 'text-slate-400'}`} />
              {item.name}
            </Button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="md:col-span-3 space-y-6">
          {/* Profile Section */}
          <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-blue-900/5 dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-xl text-slate-900 dark:text-white">Profile Information</CardTitle>
              <CardDescription className="text-slate-500 dark:text-neutral-400">Update your account's profile information and email address.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-md">
                  <span className="text-2xl font-bold text-white">OA</span>
                </div>
                <Button variant="outline" className="rounded-xl border-slate-200 text-slate-700">Change Avatar</Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-slate-700 dark:text-neutral-300">First Name</Label>
                  <Input id="firstName" defaultValue="Admin" className="bg-white/50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white rounded-xl focus-visible:ring-blue-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-700 dark:text-neutral-300">Last Name</Label>
                  <Input id="lastName" defaultValue="User" className="bg-white/50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white rounded-xl focus-visible:ring-blue-500" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 dark:text-neutral-300">Email Address</Label>
                <Input id="email" type="email" defaultValue="admin@organization.com" className="bg-white/50 dark:bg-white/5 border-slate-200 dark:border-white/10 dark:text-white rounded-xl focus-visible:ring-blue-500" />
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-sm">Save Changes</Button>
            </CardContent>
          </Card>

          {/* Connected Devices Demo */}
          <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-blue-900/5 dark:shadow-none">
            <CardHeader>
              <CardTitle className="text-xl text-slate-900 dark:text-white">Connected Devices</CardTitle>
              <CardDescription className="text-slate-500 dark:text-neutral-400">Manage the devices that are currently logged in to your account.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">iPhone 14 Pro</p>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">San Francisco, CA • Active Now</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">Current</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/80 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-slate-600 dark:text-neutral-300" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">MacBook Pro M2</p>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">New York, NY • Last active 2 hours ago</p>
                  </div>
                </div>
                <Button variant="ghost" className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl text-sm">Revoke</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
