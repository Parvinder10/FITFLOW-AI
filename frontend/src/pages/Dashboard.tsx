import React from 'react';
import { Activity, Users, Zap, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', engagement: 4000 },
  { name: 'Tue', engagement: 3000 },
  { name: 'Wed', engagement: 2000 },
  { name: 'Thu', engagement: 2780 },
  { name: 'Fri', engagement: 1890 },
  { name: 'Sat', engagement: 2390 },
  { name: 'Sun', engagement: 3490 },
];

const StatCard = ({ icon, label, value, trend, color }: any) => (
  <div className="glass p-6 flex flex-col gap-4">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-xl bg-${color}/10 text-${color}`}>
        {icon}
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full bg-green-500/10 text-green-400`}>
        {trend}
      </span>
    </div>
    <div>
      <p className="text-gray-400 text-sm font-medium">{label}</p>
      <h3 className="text-2xl font-bold mt-1 text-white">{value}</h3>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Platform Overview</h2>
          <p className="text-gray-400">Real-time health and engagement analytics.</p>
        </div>
        <div className="flex gap-3">
          <button className="glass px-4 py-2 text-sm font-medium hover:bg-white/10 transition-all">Export PDF</button>
          <button className="bg-primary hover:bg-secondary text-white px-4 py-2 text-sm font-medium rounded-xl transition-all shadow-lg shadow-primary/20">Refresh Data</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Users size={24} />} label="Active Users" value="1,284" trend="+12.5%" color="blue-400" />
        <StatCard icon={<Activity size={24} />} label="Engagement Rate" value="64.2%" trend="+5.2%" color="primary" />
        <StatCard icon={<Zap size={24} />} label="Workflows Executed" value="8,432" trend="+18.4%" color="yellow-400" />
        <StatCard icon={<Clock size={24} />} label="Avg. AI Latency" value="142ms" trend="-14ms" color="green-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white">Engagement Trends</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-primary mt-1"></span>
              <span className="text-xs text-gray-400">User Activity</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff6f61" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff6f61" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#ff6f61' }}
                />
                <Area type="monotone" dataKey="engagement" stroke="#ff6f61" strokeWidth={3} fillOpacity={1} fill="url(#colorEngagement)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6">Workflow Status</h3>
          <div className="space-y-6 flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium">Successful</span>
              </div>
              <span className="text-sm text-gray-400">92%</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full w-[92%]"></div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <span className="text-sm font-medium">Pending</span>
              </div>
              <span className="text-sm text-gray-400">5%</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-yellow-500 h-full w-[5%]"></div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-sm font-medium">Failed</span>
              </div>
              <span className="text-sm text-gray-400">3%</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div className="bg-red-500 h-full w-[3%]"></div>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10 flex items-start gap-3">
            <AlertCircle className="text-primary mt-0.5" size={18} />
            <p className="text-xs text-gray-400 leading-relaxed">
              <span className="text-white font-medium">AI Insight:</span> Engagement is up 12% in users who received automated motivational workflows this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
