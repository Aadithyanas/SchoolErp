'use client';

import { use, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Plus, Trash2 } from 'lucide-react';

export default function TeamSettingsPage(props: { params: Promise<{ teamId: string }> }) {
  const params = use(props.params);
  const teamId = params.teamId;

  // Derive Team Name from slug
  const teamName = teamId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') + (teamId.includes('team') ? '' : ' Team');

  const [roles, setRoles] = useState([
    { id: 1, name: 'Leader', permissions: 'Full Access' },
    { id: 2, name: 'Member', permissions: 'View Only' },
  ]);

  const [newRoleName, setNewRoleName] = useState('');

  const handleAddRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;

    setRoles([...roles, { id: Date.now(), name: newRoleName, permissions: 'Custom Access' }]);
    setNewRoleName('');
  };

  const handleDeleteRole = (id: number) => {
    setRoles(roles.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{teamName} Settings</h1>
        <p className="text-slate-500 dark:text-neutral-400 mt-1">Manage team-specific configurations and custom roles.</p>
      </div>

      <div className="grid gap-6">
        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-slate-700 dark:text-neutral-300" />
              <CardTitle className="text-xl text-slate-900 dark:text-white">Roles & Permissions</CardTitle>
            </div>
            <CardDescription className="text-slate-500 dark:text-neutral-400">Create custom roles that can be assigned to members of the {teamName}.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            <form onSubmit={handleAddRole} className="flex gap-4 items-end bg-slate-50/50 dark:bg-white/5 p-4 rounded-2xl border border-slate-100 dark:border-white/10">
              <div className="flex-1 space-y-2">
                <Label htmlFor="newRole" className="text-slate-700 dark:text-neutral-300">New Role Name</Label>
                <Input 
                  id="newRole" 
                  value={newRoleName} 
                  onChange={(e) => setNewRoleName(e.target.value)} 
                  placeholder="e.g. Supervisor, Editor, Auditor" 
                  className="bg-white dark:bg-black border-slate-200 dark:border-white/10 dark:text-white rounded-xl"
                />
              </div>
              <Button type="submit" className="rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-sm px-6">
                <Plus className="w-4 h-4 mr-2" /> Add Role
              </Button>
            </form>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Active Roles</h3>
              {roles.map((role) => (
                <div key={role.id} className="flex items-center justify-between p-4 bg-white/80 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl shadow-sm">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{role.name}</p>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">{role.permissions}</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleDeleteRole(role.id)}
                    className="text-slate-400 hover:text-red-500 dark:text-neutral-500 dark:hover:text-red-400 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {roles.length === 0 && (
                <p className="text-sm text-slate-500 dark:text-neutral-400 text-center py-4">No custom roles defined yet.</p>
              )}
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
