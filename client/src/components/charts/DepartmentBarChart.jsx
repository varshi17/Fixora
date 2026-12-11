import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export function DepartmentBarChart({ data = [] }) {
  const { isDark } = useTheme();

  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.6} />
          <XAxis type="number" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={11} tickLine={false} axisLine={false} />
          <YAxis
            type="category"
            dataKey="code"
            stroke={isDark ? '#94a3b8' : '#64748b'}
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            formatter={(val, name) => [
              name === 'avgHours' ? `${val} hrs avg resolution` : val,
              name === 'avgHours' ? 'Resolution Time' : name
            ]}
            contentStyle={{
              backgroundColor: isDark ? '#111827' : '#FFFFFF',
              borderRadius: '12px',
              border: isDark ? '1px solid #334155' : '1px solid #E2E8F0',
              color: isDark ? '#F8FAFC' : '#0F172A',
              boxShadow: isDark ? '0 10px 25px -5px rgba(0,0,0,0.5)' : '0 10px 25px -5px rgba(15,23,42,0.1)',
              fontSize: '12px',
              fontWeight: '600'
            }}
          />
          <Bar dataKey="totalAssigned" name="Assigned" fill={isDark ? '#475569' : '#94a3b8'} radius={[0, 4, 4, 0]} />
          <Bar dataKey="resolved" name="Resolved" fill="#2563EB" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
