'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Button } from '@/components/ui/button';
import { ArrowRight, Eye, MoreHorizontal, Apple, Monitor, Briefcase, Zap } from 'lucide-react';

const dataPie = [
  { name: 'Payroll', value: 6472.71, color: '#06b6d4' }, // Cyan
  { name: 'Software', value: 911.90, color: '#8b5cf6' }, // Purple
  { name: 'Rent', value: 727.83, color: '#d946ef' }, // Pink
  { name: 'Marketing', value: 527.83, color: '#f59e0b' }, // Amber
];

// Let's fix the dataPie software color string
dataPie[1].color = '#8b5cf6';

const dataLine = [
  { time: '10 am', value: 120000 },
  { time: '11 am', value: 135000 },
  { time: '12 pm', value: 125000 },
  { time: '1 pm', value: 140000 },
  { time: '2 pm', value: 145000 },
  { time: '3 pm', value: 138000 },
  { time: '4 pm', value: 151341.44 },
];

const transactions = [
  { name: 'Apple Inc.', symbol: 'AAPL', amount: '-$1,200', icon: Apple, color: 'text-slate-700' },
  { name: 'Software Subs', symbol: 'META', amount: '-$450', icon: Monitor, color: 'text-blue-500' },
  { name: 'Consulting', symbol: 'NVDA', amount: '+$5,400', icon: Briefcase, color: 'text-emerald-500' },
  { name: 'Utilities', symbol: 'AMZN', amount: '-$320', icon: Zap, color: 'text-amber-500' },
];

export default function AccountsDashboard() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Left Column (Main Chart + Transactions) */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Main Chart Card */}
        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <p className="text-slate-500 dark:text-neutral-400 text-sm font-medium mb-1">Total Balance</p>
                <div className="flex items-center gap-3">
                  <h2 className="text-4xl font-bold text-slate-900 dark:text-white">$779,454.31</h2>
                  <Eye className="w-5 h-5 text-slate-400 dark:text-neutral-500" />
                </div>
                <p className="text-emerald-500 text-sm font-medium mt-2">+$11,304.21 <span className="text-emerald-500/70">+1.82%</span> <span className="text-slate-400 dark:text-neutral-500 ml-1">1d</span></p>
              </div>
              <div className="flex bg-slate-100 dark:bg-white/5 rounded-full p-1 border border-slate-200 dark:border-white/10">
                {['1D', '7D', '6M', 'YTD', '1Y', '5Y', 'All'].map((tab) => (
                  <button 
                    key={tab} 
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${tab === '1D' ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">$151,341.44 <span className="text-slate-500 dark:text-neutral-400 text-sm font-normal ml-2">Today, 2:53 PM</span></h3>
                <p className="text-slate-500 dark:text-neutral-400 text-sm">Operating Capital</p>
              </div>
              <Button variant="outline" className="rounded-full bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-white/10 text-xs h-8 shadow-sm">
                Investments
              </Button>
            </div>

            <div className="h-[250px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dataLine} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0f172a" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid rgba(226,232,240,1)', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#0f172a' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#0f172a" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white/80 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-4 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">$322,498.32</h4>
                    <p className="text-slate-500 dark:text-neutral-400 text-xs mt-1">Checking Account</p>
                    <p className="text-emerald-500 text-xs mt-2 font-medium">Earn 4.50% APY</p>
                  </div>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-white/10 rounded text-[10px] text-slate-600 dark:text-neutral-300 font-medium">Checking</span>
                </div>
                <Button className="w-full bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-neutral-200 rounded-xl font-semibold">Deposit</Button>
              </div>
              <div className="bg-white/80 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-4 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">$322,498.32</h4>
                    <p className="text-slate-500 dark:text-neutral-400 text-xs mt-1">Reserve Fund</p>
                    <p className="text-emerald-500 text-xs mt-2 font-medium">Earn 9% APY</p>
                  </div>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-white/10 rounded text-[10px] text-slate-600 dark:text-neutral-300 font-medium">Savings</span>
                </div>
                <Button className="w-full bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-slate-800 dark:hover:bg-neutral-200 rounded-xl font-semibold">Deposit</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Card */}
        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</CardTitle>
              <p className="text-slate-500 dark:text-neutral-400 text-sm mt-1">Here's what's moving most in your accounts.</p>
            </div>
            <Button variant="link" className="text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white">View All <ArrowRight className="w-4 h-4 ml-1" /></Button>
          </CardHeader>
          <CardContent>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Biggest Daily Movers</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {transactions.map((tx, i) => {
                const Icon = tx.icon;
                return (
                  <div key={i} className="bg-white/80 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md dark:hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <p className="text-slate-900 dark:text-white font-medium text-sm">{tx.symbol}</p>
                        <p className="text-slate-500 dark:text-neutral-400 text-xs">{tx.name}</p>
                      </div>
                      <div className="w-6 h-6 rounded bg-slate-100 dark:bg-white/10 flex items-center justify-center">
                        <Icon className={`w-3.5 h-3.5 ${tx.color} dark:text-white`} />
                      </div>
                    </div>
                    <div>
                      <p className={`font-semibold ${tx.amount.startsWith('+') ? 'text-emerald-500' : 'text-slate-700'}`}>{tx.amount}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        
        {/* Refer Alert */}
        <div className="bg-white/70 dark:bg-white/5 border-white/80 dark:border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-xl shadow-slate-900/5 dark:shadow-none flex flex-col items-center border relative">
          <div className="w-full bg-slate-900 dark:bg-white rounded-2xl p-3 flex justify-between items-center relative z-10 shadow-lg">
            <span className="text-white dark:text-black font-bold text-sm ml-2">Refer a Partner & Get $250!</span>
            <Button className="bg-slate-700 hover:bg-slate-800 dark:bg-black dark:text-white dark:hover:bg-neutral-800 text-white rounded-xl h-8 text-xs px-4 border border-slate-600 dark:border-neutral-800">Get Code</Button>
          </div>
          {/* Stack effect */}
          <div className="w-[95%] h-4 bg-slate-200 dark:bg-white/20 rounded-b-xl absolute bottom-2 z-0"></div>
          <div className="w-[90%] h-4 bg-slate-100 rounded-b-xl absolute bottom-0 z-0"></div>
          
          <Button variant="link" className="text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white text-xs mt-6">+ See More Alerts</Button>
        </div>

        {/* Expenses Summary Chart */}
        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-slate-200 dark:bg-white/20 rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-slate-700 dark:bg-white rounded-sm"></div>
              </div>
              <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">Expense Summary</CardTitle>
            </div>
            <Button variant="outline" className="h-8 rounded-full bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-white/10 text-xs shadow-sm">
              Month
            </Button>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="relative h-[200px] flex items-center justify-center mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dataPie}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={10}
                  >
                    {dataPie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid rgba(226,232,240,1)', borderRadius: '8px', color: '#0f172a' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-slate-500 dark:text-neutral-400 text-xs">Month Expenses</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">$8,639.47</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {dataPie.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-slate-600 dark:text-neutral-300 text-sm">{item.name}</span>
                  </div>
                  <span className="text-slate-900 dark:text-white text-sm font-medium">${item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <Button className="w-full bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white rounded-2xl py-6 flex justify-between items-center border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <span className="font-medium">Generate Report</span>
              <ArrowRight className="w-4 h-4 text-slate-400 dark:text-neutral-400" />
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming Bills */}
        <Card className="bg-white/40 dark:bg-black/20 border-white/50 dark:border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">Upcoming Bills</CardTitle>
            <Button variant="link" className="text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white p-0 text-sm">Connect More <ArrowRight className="w-4 h-4 ml-1" /></Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: 'AWS Cloud', date: 'Oct 24', amount: '$450.00', bg: 'bg-orange-500' },
              { name: 'Office Rent', date: 'Oct 28', amount: '$4,200.00', bg: 'bg-indigo-500' },
            ].map((bill, i) => (
              <div key={i} className="bg-white/80 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-4 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${bill.bg} flex items-center justify-center text-white font-bold`}>
                    {bill.name[0]}
                  </div>
                  <div>
                    <p className="text-slate-900 dark:text-white font-medium text-sm">{bill.name}</p>
                    <p className="text-slate-500 dark:text-neutral-400 text-xs">{bill.date}</p>
                  </div>
                </div>
                <p className="text-slate-900 dark:text-white font-semibold">{bill.amount}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
