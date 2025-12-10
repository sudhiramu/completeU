import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { Activity, Apple, Brain, Plus } from 'lucide-react';
import { HealthScore, LogEntry } from '../types';

interface EmployeeDashboardProps {
  score: HealthScore;
  onLogActivity: (type: 'FITNESS' | 'NUTRITION' | 'MENTAL') => void;
  logs: LogEntry[];
}

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ score, onLogActivity, logs }) => {
  const data = [
    { name: 'Fitness', value: score.fitness, color: '#0ea5e9' }, // Sky 500
    { name: 'Nutrition', value: score.nutrition, color: '#22c55e' }, // Green 500
    { name: 'Mental', value: score.mental, color: '#8b5cf6' }, // Violet 500
  ];

  const trendData = [
    { day: 'Mon', score: 68 },
    { day: 'Tue', score: 72 },
    { day: 'Wed', score: 70 },
    { day: 'Thu', score: 74 },
    { day: 'Fri', score: score.total }, // Current
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Welcome Back!</h1>
        <p className="text-slate-500">Here is your daily wellbeing overview.</p>
      </header>

      {/* Top Section: Score & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Unified Score Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
          <h2 className="text-lg font-semibold text-slate-700 absolute top-6 left-6">Unified Health Score</h2>
          <div className="w-48 h-48 mt-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={6}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pt-8">
              <span className="text-4xl font-bold text-slate-800">{Math.round(score.total)}</span>
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">Excellent! Top 15% of company.</p>
        </div>

        {/* Breakdown & Trends */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 col-span-1 lg:col-span-2">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-semibold text-slate-700">Weekly Progress</h2>
             <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-sky-500"></div>Fitness</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-green-500"></div>Nutrition</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-violet-500"></div>Mental</div>
             </div>
           </div>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={trendData}>
                 <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[50, 100]} />
                 <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                 <Line type="monotone" dataKey="score" stroke="#0d9488" strokeWidth={3} dot={{ r: 4, fill: '#0d9488' }} activeDot={{ r: 6 }} />
               </LineChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Quick Logs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button 
          onClick={() => onLogActivity('FITNESS')}
          className="group p-6 bg-sky-50 rounded-2xl border border-sky-100 hover:border-sky-300 transition-all flex flex-col items-start gap-4"
        >
          <div className="bg-sky-500 text-white p-3 rounded-xl shadow-lg shadow-sky-200 group-hover:scale-110 transition-transform">
            <Activity size={24} />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-slate-800">Log Workout</h3>
            <p className="text-sm text-slate-500">Track runs, yoga, gym</p>
          </div>
          <div className="mt-auto self-end bg-white p-2 rounded-full shadow-sm text-sky-500">
            <Plus size={20} />
          </div>
        </button>

        <button 
          onClick={() => onLogActivity('NUTRITION')}
          className="group p-6 bg-green-50 rounded-2xl border border-green-100 hover:border-green-300 transition-all flex flex-col items-start gap-4"
        >
          <div className="bg-green-500 text-white p-3 rounded-xl shadow-lg shadow-green-200 group-hover:scale-110 transition-transform">
            <Apple size={24} />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-slate-800">Log Meal</h3>
            <p className="text-sm text-slate-500">Scan food or add calories</p>
          </div>
          <div className="mt-auto self-end bg-white p-2 rounded-full shadow-sm text-green-500">
            <Plus size={20} />
          </div>
        </button>

        <button 
          onClick={() => onLogActivity('MENTAL')}
          className="group p-6 bg-violet-50 rounded-2xl border border-violet-100 hover:border-violet-300 transition-all flex flex-col items-start gap-4"
        >
          <div className="bg-violet-500 text-white p-3 rounded-xl shadow-lg shadow-violet-200 group-hover:scale-110 transition-transform">
            <Brain size={24} />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-slate-800">Mood Check-in</h3>
            <p className="text-sm text-slate-500">Meditations & reflections</p>
          </div>
          <div className="mt-auto self-end bg-white p-2 rounded-full shadow-sm text-violet-500">
            <Plus size={20} />
          </div>
        </button>
      </div>

      {/* Recent Activity Feed */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6">
        <h3 className="font-bold text-slate-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {logs.length === 0 && <p className="text-slate-400">No logs yet. Start tracking!</p>}
          {logs.slice().reverse().map((log) => (
            <div key={log.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition">
              <div className="flex items-center gap-4">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  ${log.type === 'FITNESS' ? 'bg-sky-100 text-sky-600' : ''}
                  ${log.type === 'NUTRITION' ? 'bg-green-100 text-green-600' : ''}
                  ${log.type === 'MENTAL' ? 'bg-violet-100 text-violet-600' : ''}
                `}>
                  {log.type === 'FITNESS' && <Activity size={18} />}
                  {log.type === 'NUTRITION' && <Apple size={18} />}
                  {log.type === 'MENTAL' && <Brain size={18} />}
                </div>
                <div>
                  <p className="font-medium text-slate-900">{log.title}</p>
                  <p className="text-xs text-slate-500">{new Date(log.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} • {log.value}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-teal-600">+{log.impactScore} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;