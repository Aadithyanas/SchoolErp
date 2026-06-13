'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShieldCheck } from 'lucide-react';
import { Role } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  let role: Role = 'Org Admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login
    login({
      id: 'mock_user_id',
      name: 'Demo User',
      email: email || 'demo@company.com',
      role: role as Role,
      schoolId: 'org_01',
      avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=random'
    });

    const roleStr = role as string;
    if (roleStr === 'Super Admin') {
      router.push('/super-admin');
    } else if (roleStr === 'Org Admin' || roleStr === 'Principal') {
      router.push('/org-admin');
    } else {
      router.push('/');
    }
  };

  return (
    <>
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <ShieldCheck className="h-12 w-12 text-primary" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Sign in to your account
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Welcome back to the Organization ERP System
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleLogin}>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="admin@company.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <a href="#" className="text-sm font-medium text-primary hover:text-primary/90">
              Forgot password?
            </a>
          </div>
          <Input 
            id="password" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button type="submit" className="w-full">
          Sign in
        </Button>
        
        <p className="text-center text-xs text-muted-foreground mt-4">
          Demo Mode: Any email/password will work.
        </p>
      </form>
    </>
  );
}
