import React from 'react';
import { Zap, Clock, CheckCircle2, XCircle, AlertCircle, Play, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

const WorkflowCard = ({ title, description, status, lastRun, type }: any) => (
  <div className="glass p-6 flex flex-col gap-4 relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
      <MoreVertical size={18} className="text-gray-400 cursor-pointer" />
    </div>
    
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-xl ${
        status === 'active' ? 'bg-primary/20 text-primary' : 'bg-gray-800 text-gray-400'
      }`}>
        <Zap size={24} />
      </div>
      <div>
        <h4 className="font-bold text-white">{title}</h4>
        <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">{type}</span>
      </div>
    </div>
    
    <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
    
    <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/5">
      <div className="flex items-center gap-2">
        {status === 'active' ? (
          <CheckCircle2 size={16} className="text-green-500" />
        ) : status === 'failed' ? (
          <XCircle size={16} className="text-red-500" />
        ) : (
          <Clock size={16} className="text-yellow-500" />
        )}
        <span className="text-xs font-medium capitalize">{status}</span>
      </div>
      <span className="text-[10px] text-gray-500 font-medium">Last run: {lastRun}</span>
    </div>
    
    {status === 'failed' && (
      <button className="mt-2 w-full py-2 bg-red-500/10 text-red-400 text-xs font-bold rounded-lg border border-red-500/20 hover:bg-red-500/20 transition-all">
        Retry Workflow
      </button>
    )}
  </div>
);

const Workflows: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Engagement Workflows</h2>
          <p className="text-gray-400">Automated AI agents managing user lifecycle.</p>
        </div>
        <button className="bg-primary hover:bg-secondary text-white px-6 py-3 font-bold rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
          <Plus size={20} /> Create Workflow
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <WorkflowCard 
          title="Inactivity Re-engagement" 
          description="Triggers an AI-generated motivational message if a user hasn't logged a workout in 3 days."
          status="active"
          lastRun="2 hours ago"
          type="Automation"
        />
        <WorkflowCard 
          title="Goal Achievement Celebration" 
          description="Automatically detects when a user hits a milestone and generates a personalized celebration summary."
          status="pending"
          lastRun="Never"
          type="Event-Driven"
        />
        <WorkflowCard 
          title="Weekly Progress Analysis" 
          description="Analyzes last week's data every Monday at 8 AM and sends a habit report to the user."
          status="active"
          lastRun="2 days ago"
          type="Scheduled"
        />
        <WorkflowCard 
          title="Morning Motivation" 
          description="Daily 6 AM reminder with a custom workout suggestion based on current weather and past performance."
          status="failed"
          lastRun="12 hours ago"
          type="Scheduled"
        />
      </div>

      <div className="mt-12">
        <h3 className="text-xl font-bold text-white mb-6">Recent Activity Log</h3>
        <div className="glass overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Workflow</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Event</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Target</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Zap size={14} className="text-primary" />
                      <span className="text-sm font-medium">Inactivity Reminder</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">AI Message Generated</td>
                  <td className="px-6 py-4 text-sm text-gray-400">User #4829</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-500/10 text-green-500 text-[10px] font-bold rounded-full uppercase">Success</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">14:32:05 today</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Add missing Plus icon
import { Plus } from 'lucide-react';

export default Workflows;
