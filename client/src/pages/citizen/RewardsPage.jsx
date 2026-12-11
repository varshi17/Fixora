import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MOCK_LEADERBOARD } from '../../mocks/users';
import {
  Award,
  Sparkles,
  Trophy,
  Shield,
  CheckCircle,
  Zap,
  TrendingUp,
  Flame
} from 'lucide-react';

export function RewardsPage() {
  const { user } = useAuth();
  const points = user?.stats?.civicPoints || 850;
  const nextMilestone = 1000;
  const progressPct = Math.min(100, (points / nextMilestone) * 100);

  const badges = [
    {
      id: 'b1',
      title: 'First Civic Voice',
      desc: 'Submitted your first verified civic issue to municipal authorities.',
      unlocked: true,
      icon: Award,
      color: 'bg-amber-500 text-white'
    },
    {
      id: 'b2',
      title: 'Verified Sentinel',
      desc: 'Submitted 10+ accurate reports with AI visual confirmation.',
      unlocked: true,
      icon: CheckCircle,
      color: 'bg-primary-600 text-white'
    },
    {
      id: 'b3',
      title: 'Neighbourhood Hero',
      desc: 'Helped resolve 5+ critical community hazards in your ward.',
      unlocked: true,
      icon: Shield,
      color: 'bg-indigo-500 text-white'
    },
    {
      id: 'b4',
      title: 'Urban Champion',
      desc: 'Achieve 1,000+ civic points through verified reports and upvotes.',
      unlocked: false,
      icon: Trophy,
      color: 'bg-slate-300 dark:bg-slate-700 text-slate-500'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-700 via-primary-600 to-indigo-700 text-white shadow-soft relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-primary-100">
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <span>Civic Vigilance Rewards Program</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Turn Civic Care into Recognition
          </h1>
          <p className="text-xs sm:text-sm text-primary-100 leading-relaxed">
            Every valid report and community confirmation earns points that power ward-level leaderboards and unlock municipal badges.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center shrink-0 w-full md:w-auto z-10">
          <span className="text-3xl font-black font-mono tracking-tight">{points}</span>
          <p className="text-[10px] uppercase font-bold text-primary-200 mt-0.5">Total Civic Points</p>
          <div className="mt-3 w-full bg-black/20 rounded-full h-2 overflow-hidden">
            <div className="bg-amber-400 h-full rounded-full" style={{ width: `${progressPct}%` }} />
          </div>
          <p className="text-[10px] text-primary-200 mt-1">
            {nextMilestone - points} points to Urban Champion
          </p>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Civic Badges & Milestones
          </h2>
          <p className="text-xs text-slate-500">Collect honors for active participation</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((b) => {
            const Icon = b.icon;
            return (
              <Card
                key={b.id}
                className={`p-5 flex flex-col justify-between space-y-4 ${
                  !b.unlocked ? 'opacity-60 bg-slate-50/50 dark:bg-slate-900/40' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${b.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {b.unlocked ? (
                      <Badge variant="success" size="xs">Unlocked</Badge>
                    ) : (
                      <Badge variant="default" size="xs">Locked</Badge>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{b.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{b.desc}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <span>Ward Vigilance Leaderboard</span>
            </h2>
            <p className="text-xs text-slate-500">Top citizen reporters in Ludhiana Municipal Area</p>
          </div>
          <span className="self-start sm:self-auto text-xs font-semibold text-primary-600 dark:text-primary-400">Updated Hourly</span>
        </div>

        {/* Mobile Leaderboard Cards */}
        <div className="md:hidden space-y-2.5">
          {MOCK_LEADERBOARD.map((item) => (
            <div
              key={item.rank}
              className={`p-3.5 rounded-2xl border transition ${
                item.isCurrentUser
                  ? 'bg-primary-50/80 dark:bg-primary-950/40 border-primary-300 dark:border-primary-800'
                  : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`w-6 h-6 rounded-full shrink-0 inline-flex items-center justify-center font-bold text-xs ${
                    item.rank === 1 ? 'bg-amber-400 text-slate-950 shadow-xs' :
                    item.rank === 2 ? 'bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white' :
                    item.rank === 3 ? 'bg-amber-600 text-white' : 'text-slate-500 bg-slate-100 dark:bg-slate-800'
                  }`}>
                    {item.rank}
                  </span>
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#E2E8F0] dark:border-[#334155] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {item.name} {item.isCurrentUser && <span className="text-[10px] text-primary-600 font-bold">(You)</span>}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{item.ward}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono font-bold text-xs text-primary-600 dark:text-primary-400">
                    {item.points} pts
                  </span>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                    {item.resolvedCount} fixed
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Leaderboard Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
          <table className="w-full min-w-[500px] text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider font-semibold border-b border-[#E2E8F0] dark:border-[#334155]">
              <tr>
                <th className="py-3.5 px-4">Rank</th>
                <th className="py-3.5 px-4">Citizen</th>
                <th className="py-3.5 px-4">Ward</th>
                <th className="py-3.5 px-4">Resolved Issues</th>
                <th className="py-3.5 px-4 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {MOCK_LEADERBOARD.map((item) => (
                <tr
                  key={item.rank}
                  className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition ${
                    item.isCurrentUser ? 'bg-primary-50/60 dark:bg-primary-950/30 font-bold' : ''
                  }`}
                >
                  <td className="py-3.5 px-4">
                    <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center font-bold text-xs ${
                      item.rank === 1 ? 'bg-amber-400 text-slate-950 shadow-xs' :
                      item.rank === 2 ? 'bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white' :
                      item.rank === 3 ? 'bg-amber-600 text-white' : 'text-slate-500'
                    }`}>
                      {item.rank}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-7 h-7 rounded-full object-cover border border-[#E2E8F0] dark:border-[#334155]"
                      />
                      <span className="text-slate-800 dark:text-slate-200">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{item.ward}</td>
                  <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-bold">
                    {item.resolvedCount} fixed
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-primary-600 dark:text-primary-400">
                    {item.points} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
