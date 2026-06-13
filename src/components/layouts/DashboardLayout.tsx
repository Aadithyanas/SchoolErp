'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuthStore, useAppStore } from '@/store';
import { ThemeToggle } from '@/components/ThemeToggle';
import { 
  LayoutDashboard, Users, BookOpen, Settings, LogOut, 
  Menu, Bell, User as UserIcon, GraduationCap, Building2,
  Calendar, FileText, IndianRupee, ShieldCheck, Activity,
  Ticket, Banknote
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  // Define navigation based on role
  const getNavItems = () => {
    if (!user) return [];
    const roleStr = user.role as string;
    
    if (roleStr === 'Super Admin') {
      return [
        { name: 'Dashboard', href: '/super-admin', icon: LayoutDashboard },
        { name: 'Organizations', href: '/super-admin/schools', icon: Building2 },
        { name: 'Subscriptions', href: '/super-admin/subscriptions', icon: IndianRupee },
        { name: 'Ticketing', href: '/super-admin/tickets', icon: Ticket },
        { name: 'System Settings', href: '/super-admin/settings', icon: Settings },
      ];
    }
    
    if (roleStr === 'Org Admin' || roleStr === 'Manager') {
      // Check if we are inside a specific team dashboard
      const teamMatch = pathname.match(/^\/org-admin\/teams\/([^\/]+)(?:\/|$)/);
      if (teamMatch && teamMatch[1] && teamMatch[1] !== 'new') {
        const teamId = teamMatch[1];
        return [
          { name: 'Back to Org', href: '/org-admin/teams', icon: Building2 },
          { name: 'Team Dashboard', href: `/org-admin/teams/${teamId}`, icon: LayoutDashboard },
          { name: 'Attendance', href: `/org-admin/teams/${teamId}/attendance`, icon: Calendar },
          { name: 'Payroll', href: `/org-admin/teams/${teamId}/payroll`, icon: Banknote },
          { name: 'Ticketing', href: `/org-admin/teams/${teamId}/tickets`, icon: Ticket },
          { name: 'Settings', href: `/org-admin/teams/${teamId}/settings`, icon: Settings },
        ];
      }

      return [
        { name: 'Operations', href: '/school-admin', icon: Activity },
        { name: 'Accounts', href: '/org-admin', icon: IndianRupee },
        { name: 'Teams', href: '/org-admin/teams', icon: Users },
        { name: 'Payroll', href: '/org-admin/payroll', icon: Banknote },
        { name: 'Ticketing', href: '/org-admin/tickets', icon: Ticket },
        { name: 'Settings', href: '/org-admin/settings', icon: Settings },
      ];
    }
    
    if (roleStr === 'School Admin' || roleStr === 'Operations Admin') {
      return [
        { name: 'Operations', href: '/school-admin', icon: LayoutDashboard },
        { name: 'Employees', href: '/school-admin/teachers', icon: Users },
        { name: 'Departments', href: '/school-admin/departments', icon: Building2 },
        { name: 'Finance', href: '/school-admin/fees', icon: IndianRupee },
        { name: 'Payroll', href: '/school-admin/payroll', icon: Banknote },
        { name: 'Ticketing', href: '/school-admin/tickets', icon: Ticket },
      ];
    }
    
    // Add other roles here...
    return [];
  };

  const navItems = getNavItems();

  return (
    <div className="flex h-screen relative overflow-hidden bg-slate-50 dark:bg-black text-slate-900 dark:text-neutral-50 font-sans selection:bg-blue-500/30">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-stone-200/50 dark:bg-white/5 rounded-full blur-[120px] pointer-events-none transition-colors duration-500" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-stone-300/30 dark:bg-white/5 rounded-full blur-[120px] pointer-events-none transition-colors duration-500" />
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-stone-200/40 dark:bg-white/5 rounded-full blur-[100px] pointer-events-none transition-colors duration-500" />

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/50 dark:border-white/10 bg-white/40 dark:bg-black/40 backdrop-blur-2xl transition-all duration-300 ease-in-out lg:static lg:translate-x-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-20 items-center px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 dark:from-white dark:to-neutral-200 flex items-center justify-center shadow-sm">
              <ShieldCheck className="h-5 w-5 text-white dark:text-black" />
            </div>
            <span className="text-xl tracking-tight text-slate-800 dark:text-white drop-shadow-sm">Org ERP</span>
          </Link>
        </div>
        
        <nav className="flex-1 space-y-2 overflow-y-auto p-4 pt-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300",
                  isActive 
                    ? "bg-white/80 dark:bg-white/10 text-slate-900 dark:text-white shadow-sm border border-white/60 dark:border-white/5 backdrop-blur-md" 
                    : "text-slate-600 dark:text-neutral-400 hover:bg-white/50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <item.icon className={cn("h-5 w-5", isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-neutral-500")} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden relative z-10">
        {/* Header */}
        <header className="flex h-20 items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden text-slate-700 dark:text-white hover:bg-white/50 dark:hover:bg-white/10">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white drop-shadow-sm">
                Hi {user?.name || 'Admin'}, <span className="inline-block animate-wave">👋</span>
              </h1>
              <p className="text-sm text-slate-600 dark:text-neutral-400 mt-1">Welcome back, here's what's happening today.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="hidden md:inline-flex items-center justify-center h-10 px-4 py-2 text-sm font-medium rounded-full bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 text-slate-800 dark:text-white border border-white/50 dark:border-white/10 shadow-sm dark:shadow-none transition-colors backdrop-blur-md outline-none">
                Take Action
                <div className="ml-2 w-6 h-6 rounded-full bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-black">
                  <span className="text-lg leading-none mb-0.5">+</span>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white/70 dark:bg-[#1a1716]/80 backdrop-blur-2xl border-white/50 dark:border-white/10 text-slate-800 dark:text-white shadow-xl rounded-2xl" align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator className="bg-slate-200/50 dark:bg-white/10" />
                <DropdownMenuItem className="hover:bg-white/50 dark:hover:bg-white/10 focus:bg-white/50 dark:focus:bg-white/10 rounded-xl cursor-pointer">
                  <Ticket className="mr-2 h-4 w-4" />
                  <span>Create Ticket</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-white/50 dark:hover:bg-white/10 focus:bg-white/50 dark:focus:bg-white/10 rounded-xl cursor-pointer">
                  <Users className="mr-2 h-4 w-4" />
                  <span>Add Employee</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-white/50 dark:hover:bg-white/10 focus:bg-white/50 dark:focus:bg-white/10 rounded-xl cursor-pointer">
                  <Banknote className="mr-2 h-4 w-4" />
                  <span>Log Expense</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <ThemeToggle />
            
            <Button variant="outline" size="icon" className="relative rounded-full border-white/50 dark:border-white/10 bg-white/60 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10 text-slate-700 dark:text-white shadow-sm dark:shadow-none backdrop-blur-md">
              <Bell className="h-4 w-4" />
              <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white dark:border-[#1a1716]"></span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="relative h-10 w-10 rounded-full border-2 border-white/80 dark:border-white/10 shadow-sm dark:shadow-none overflow-hidden hover:border-white dark:hover:border-white/30 transition-colors">
                <Avatar className="h-full w-full">
                    <AvatarImage src={user?.avatar} alt={user?.name || ''} />
                    <AvatarFallback className="bg-blue-100 dark:bg-purple-900 text-blue-700 dark:text-white"><UserIcon className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white/70 dark:bg-[#1a1716]/80 backdrop-blur-2xl border-white/50 dark:border-white/10 text-slate-800 dark:text-white shadow-xl rounded-2xl" align="end">
                <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none text-slate-900 dark:text-white">{user?.name || 'Guest'}</p>
                    <p className="text-xs leading-none text-slate-500 dark:text-neutral-400">
                      {user?.email || 'Not logged in'}
                    </p>
                  </div>
                </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator className="bg-slate-200/50 dark:bg-white/10" />
                <DropdownMenuItem className="hover:bg-white/50 dark:hover:bg-white/10 focus:bg-white/50 dark:focus:bg-white/10 rounded-xl cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Profile Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-red-50/50 dark:hover:bg-white/10 focus:bg-red-50/50 dark:focus:bg-white/10 text-red-600 dark:text-red-400 focus:text-red-700 dark:focus:text-red-300 rounded-xl cursor-pointer" onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
