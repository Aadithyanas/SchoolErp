'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Heart, Settings, LayoutGrid, CheckCircle2, Shield, MousePointer2 } from 'lucide-react';
import Link from 'next/link';

const teams = [
  {
    id: 'academic',
    name: 'Academic Team',
    desc: 'Proin condimentum nec eu rhoncus. Mauris et adipiscing aliquam.',
    members: '30',
    gradient: 'from-stone-50/90 to-stone-100/80 dark:from-white/5 dark:to-white/5',
    iconBg: 'bg-white dark:bg-black/40',
    iconColor: 'text-amber-500 dark:text-amber-400',
    icon: Shield,
    secondaryIconColor: 'text-indigo-500 dark:text-indigo-400'
  },
  {
    id: 'admin',
    name: 'Admin Team',
    desc: 'Proin condimentum nec eu rhoncus. Mauris et adipiscing aliquam.',
    members: '50',
    gradient: 'from-stone-50/90 to-stone-100/80 dark:from-white/5 dark:to-white/5',
    iconBg: 'bg-white dark:bg-black/40',
    iconColor: 'text-slate-700 dark:text-slate-300',
    icon: Settings,
    secondaryIconColor: 'text-amber-400 dark:text-amber-300'
  },
  {
    id: 'finance',
    name: 'Finance Team',
    desc: 'Proin condimentum nec eu rhoncus. Mauris et adipiscing aliquam.',
    members: '20',
    gradient: 'from-stone-50/90 to-stone-100/80 dark:from-white/5 dark:to-white/5',
    iconBg: 'bg-white dark:bg-black/40',
    iconColor: 'text-purple-500 dark:text-purple-400',
    icon: LayoutGrid,
    secondaryIconColor: 'text-blue-500 dark:text-blue-400'
  },
  {
    id: 'marketing',
    name: 'Marketing Team',
    desc: 'Proin condimentum nec eu rhoncus. Mauris et adipiscing aliquam.',
    members: '30',
    gradient: 'from-stone-50/90 to-stone-100/80 dark:from-white/5 dark:to-white/5',
    iconBg: 'bg-white dark:bg-black/40',
    iconColor: 'text-blue-600 dark:text-blue-400',
    icon: LayoutGrid,
    secondaryIconColor: 'text-slate-400 dark:text-slate-500'
  },
  {
    id: 'management',
    name: 'Management Team',
    desc: 'Proin condimentum nec eu rhoncus. Mauris et adipiscing aliquam.',
    members: '20',
    gradient: 'from-stone-50/90 to-stone-100/80 dark:from-white/5 dark:to-white/5',
    iconBg: 'bg-white dark:bg-black/40',
    iconColor: 'text-green-500 dark:text-green-400',
    icon: LayoutGrid,
    secondaryIconColor: 'text-slate-700 dark:text-slate-300'
  },
  {
    id: 'hr',
    name: 'HR Team',
    desc: 'Proin condimentum nec eu rhoncus. Mauris et adipiscing aliquam.',
    members: '29',
    gradient: 'from-stone-50/90 to-stone-100/80 dark:from-white/5 dark:to-white/5',
    iconBg: 'bg-white dark:bg-black/40',
    iconColor: 'text-slate-700 dark:text-slate-300',
    icon: MousePointer2,
    secondaryIconColor: 'text-teal-500 dark:text-teal-400'
  }
];

export default function TeamsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Teams</h1>
          <p className="text-slate-500 dark:text-neutral-400 mt-1">Manage and organize your organizational teams.</p>
        </div>
        <Button onClick={() => alert('Add team feature coming soon!')} className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-white shadow-md">
          <Plus className="mr-2 h-4 w-4" /> Add Team
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pt-4">
        {teams.map((team, idx) => {
          const MainIcon = team.icon;
          return (
            <Link key={idx} href={`/org-admin/teams/${team.id}`} className="block focus:outline-none">
              <Card className={`bg-gradient-to-br ${team.gradient} border-white/60 dark:border-white/5 backdrop-blur-xl rounded-3xl overflow-hidden shadow-lg shadow-slate-900/5 dark:shadow-none hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group cursor-pointer`}>
                <CardContent className="p-5">
                  {/* Top Section: Icons */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-2">
                      <div className={`w-10 h-10 rounded-xl ${team.iconBg} shadow-sm border border-white/80 dark:border-white/10 flex items-center justify-center`}>
                        <MainIcon className={`w-5 h-5 ${team.iconColor}`} />
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-black/40 shadow-sm border border-white/80 dark:border-white/10 flex items-center justify-center">
                        <CheckCircle2 className={`w-4 h-4 ${team.secondaryIconColor}`} />
                      </div>
                    </div>
                    <button className="text-slate-400 dark:text-neutral-500 hover:text-red-500 dark:hover:text-red-400 transition-colors bg-white/40 dark:bg-black/20 p-2 rounded-full backdrop-blur-sm">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Text Content */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{team.name}</h3>
                    <p className="text-slate-500 dark:text-neutral-400 text-xs leading-relaxed line-clamp-2">{team.desc}</p>
                  </div>

                  {/* Bottom Tag */}
                  <div className="absolute bottom-4 right-4">
                    <div className="flex items-center gap-1.5 bg-black/10 dark:bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full border border-slate-500 dark:border-neutral-400"></span>
                      <span className="text-[10px] font-semibold text-slate-600 dark:text-neutral-300">{team.members}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
