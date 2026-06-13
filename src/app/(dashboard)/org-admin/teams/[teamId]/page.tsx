'use client';

import { useState, use } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Users, Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TeamDashboard(props: { params: Promise<{ teamId: string }> }) {
  const params = use(props.params);
  const teamId = params.teamId;

  // Derive Team Name from slug
  const teamName = teamId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') + (teamId.includes('team') ? '' : ' Team');

  // Dummy State for Members
  const [members, setMembers] = useState([
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Leader' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Member' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Member' }
  ]);

  // Form State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('Member');

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;

    setMembers([...members, {
      id: Date.now(),
      name: newName,
      email: newEmail,
      role: newRole
    }]);

    // Reset and close
    setNewName('');
    setNewEmail('');
    setNewRole('Member');
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/org-admin/teams">
          <Button variant="outline" size="icon" className="rounded-full bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-white/10">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{teamName} Dashboard</h1>
          <p className="text-slate-500 dark:text-neutral-400 mt-1">Manage members and settings for the {teamName}.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Quick Stats */}
        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-white dark:border-white/10 shadow-sm">
              <Users className="w-6 h-6 text-slate-700 dark:text-neutral-300" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-neutral-400">Total Members</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{members.length}</h3>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-white dark:border-white/10 shadow-sm">
              <Shield className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-neutral-400">Team Leaders</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{members.filter(m => m.role === 'Leader').length}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-none">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">Team Members</CardTitle>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={<Button className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-white shadow-md" />}>
              <Plus className="mr-2 h-4 w-4" /> Add Member
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-white dark:bg-black border border-slate-200 dark:border-white/10">
              <DialogHeader>
                <DialogTitle className="text-slate-900 dark:text-white">Add New Member</DialogTitle>
                <DialogDescription className="text-slate-500 dark:text-neutral-400">
                  Add a new user to the {teamName}.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddMember}>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="team" className="text-slate-900 dark:text-white">Team</Label>
                    <Input id="team" value={teamName} disabled className="bg-slate-50 dark:bg-white/5 dark:text-neutral-300 dark:border-white/10 cursor-not-allowed" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="name" className="text-slate-900 dark:text-white">Full Name</Label>
                    <Input id="name" value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. John Doe" required className="dark:bg-black dark:border-white/10 dark:text-white" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-slate-900 dark:text-white">Email Address</Label>
                    <Input id="email" type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="e.g. john@example.com" required className="dark:bg-black dark:border-white/10 dark:text-white" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="role" className="text-slate-900 dark:text-white">Role</Label>
                    <Select value={newRole} onValueChange={(val) => setNewRole(val || '')}>
                      <SelectTrigger className="w-full dark:bg-black dark:border-white/10 dark:text-white">
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-black dark:border-white/10">
                        <SelectItem value="Member">Member</SelectItem>
                        <SelectItem value="Leader">Leader</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="dark:border-white/10 dark:text-white">Cancel</Button>
                  <Button type="submit" className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200">Save Member</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader className="bg-slate-50/50 dark:bg-white/5">
              <TableRow className="border-b border-slate-200 dark:border-white/10 hover:bg-transparent">
                <TableHead className="text-slate-500 dark:text-neutral-400 font-medium">Name</TableHead>
                <TableHead className="text-slate-500 dark:text-neutral-400 font-medium">Email</TableHead>
                <TableHead className="text-slate-500 dark:text-neutral-400 font-medium">Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id} className="border-b border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5">
                  <TableCell className="font-medium text-slate-900 dark:text-white">{member.name}</TableCell>
                  <TableCell className="text-slate-500 dark:text-neutral-400">{member.email}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      member.role === 'Leader' 
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' 
                        : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-neutral-300'
                    }`}>
                      {member.role}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {members.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-slate-500 dark:text-neutral-400">
                    No members in this team yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
