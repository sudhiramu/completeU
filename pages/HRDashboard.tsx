import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell 
} from 'recharts';
import { Users, TrendingUp, AlertTriangle, DollarSign, Download } from 'lucide-react';
import { CompanyStats } from '../types';

interface HRDashboardProps {
  stats: CompanyStats;
}

const HRDashboard: React.FC<HRDashboardProps> = ({ stats }) => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Corporate Wellness Overview</h1>
          <p className="text-slate-500">Real-time insights and ROI tracking.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 text-sm font-medium">
            <Download size={16} /> Export CSV
          </button>
          <div className="flex items-center gap-2 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold border border-teal-100">
             <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span> Live Data
          </div>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Users size={20} />
            </div>
            <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">+5%</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Engagement Rate</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.engagementRate}%</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
              <TrendingUp size={20} />
            </div>
            <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">+12%</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Avg Health Score</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.averageHealthScore}</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <AlertTriangle size={20} />
            </div>
            <span className="text-red-600 text-xs font-bold bg-red-50 px-2 py-1 rounded">+2%</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Burnout Risk</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.burnoutRisk}%</p>
          <p className="text-xs text-slate-400 mt-1">Based on mood logs & hours</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <DollarSign size={20} />
            </div>
            <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded">High</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Est. ROI Multiplier</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.roiMultiplier}x</p>
          <p className="text-xs text-slate-400 mt-1">Savings vs Program Cost</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Company Health Trend */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Aggregate Health Trend (6 Months)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.monthlyTrends}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[50, 90]} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="score" stroke="#0d9488" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Comparison (Mock) */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-slate-800 mb-6">Department Leaderboard</h3>
           <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={[
                 { name: 'Sales', score: 65 },
                 { name: 'Engineering', score: 72 },
                 { name: 'Marketing', score: 78 },
                 { name: 'Support', score: 60 },
                 { name: 'Product', score: 74 },
               ]} layout="vertical" margin={{ left: 20 }}>
                 <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                 <XAxis type="number" domain={[0, 100]} hide />
                 <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} tick={{fill: '#64748b', fontSize: 12}} />
                 <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: 'none'}} />
                 <Bar dataKey="score" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                    {
                      [65, 72, 78, 60, 74].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry > 70 ? '#10b981' : entry < 65 ? '#f59e0b' : '#3b82f6'} />
                      ))
                    }
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-start gap-3">
        <Users className="text-blue-600 mt-1 flex-shrink-0" size={20} />
        <div>
           <h4 className="font-semibold text-blue-900 text-sm">Privacy Note</h4>
           <p className="text-blue-700 text-xs mt-1">
             All employee data displayed here is anonymized and aggregated. Individual health records are not accessible to HR admins in compliance with GDPR and HIPAA standards.
           </p>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;