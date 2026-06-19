import React, { useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import { useHackathonStore } from '../../store/hackathonStore';
import { StatCard } from '../../components/common/StatCard';
import { TrendUpIcon } from '../../components/common/CustomIcons';

export const GlobalAnalytics: React.FC = () => {
  const { hackathons, loadHackathons, isLoading } = useHackathonStore();

  useEffect(() => {
    loadHackathons();
  }, []);

  const totalHackathons = hackathons.length;
  // Simulated stats
  const totalUniqueParticipants = 120 + hackathons.length * 15;
  const totalSubmissions = 5 + hackathons.length * 3;

  const registrationsAcrossHackathons = [
    { name: 'Jan 2026', registrations: 45 },
    { name: 'Feb 2026', registrations: 89 },
    { name: 'Mar 2026', registrations: 120 },
    { name: 'Apr 2026', registrations: 180 },
    { name: 'May 2026', registrations: 245 },
    { name: 'Jun 2026', registrations: 340 }
  ];

  const breakdownByHackathon = hackathons.map((h, i) => ({
    name: h.name,
    value: 40 + i * 35
  }));

  if (breakdownByHackathon.length === 0) {
    breakdownByHackathon.push(
      { name: 'Global AI Hackathon 2026', value: 75 },
      { name: 'DeFi Revolution 2026', value: 45 }
    );
  }

  const avgTeamSizeData = hackathons.map((h, i) => ({
    name: h.name.length > 15 ? h.name.substring(0, 12) + '..' : h.name,
    size: 2.8 + i * 0.4
  }));

  if (avgTeamSizeData.length === 0) {
    avgTeamSizeData.push(
      { name: 'Global AI Hackathon', size: 3.2 },
      { name: 'DeFi Revolution', size: 2.4 }
    );
  }

  return (
    <div className="space-y-8 text-left pb-16 animate-page-transition-enter">
      
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white flex items-center gap-2">
          <TrendUpIcon className="w-6 h-6 text-violet-600 dark:text-violet-400" />
          Global System Analytics
        </h2>
        <p className="text-xs text-neutral-450">
          Aggregated statistics across all hosted hackathons
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard label="Total Hackathons Created" value={isLoading ? '...' : totalHackathons} icon="Layers" color="violet" />
        <StatCard label="Total Unique Participants" value={isLoading ? '...' : totalUniqueParticipants} icon="Users" color="violet" trend="+15% from last month" trendType="up" />
        <StatCard label="Total Solutions Submitted" value={isLoading ? '...' : totalSubmissions} icon="ClipboardCheck" color="violet" />
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Registrations across events */}
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4 lg:col-span-2">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block text-center">Registrations Growth (2026)</span>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={registrationsAcrossHackathons}>
                <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
                <XAxis dataKey="name" stroke="#888888" fontSize={9} />
                <YAxis stroke="#888888" fontSize={9} />
                <Tooltip contentStyle={{ fontSize: 10 }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="registrations" stroke="#8B5CF6" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown by Hackathon */}
        <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block text-center">Registrations Spread</span>
          <div className="h-72 flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={breakdownByHackathon}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  nameKey="name"
                >
                  {breakdownByHackathon.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#8B5CF6', '#14B8A6', '#F59E0B', '#10B981'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 10 }} />
                <Legend wrapperStyle={{ fontSize: 9 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Average team size */}
      <div className="bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 space-y-4">
        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block text-center">Average Team Size per Hackathon</span>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={avgTeamSizeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#88888820" />
              <XAxis dataKey="name" stroke="#888888" fontSize={9} />
              <YAxis stroke="#888888" fontSize={9} />
              <Tooltip contentStyle={{ fontSize: 10 }} />
              <Bar dataKey="size" fill="#14B8A6" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
