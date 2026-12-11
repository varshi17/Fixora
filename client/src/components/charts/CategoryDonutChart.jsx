import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export function CategoryDonutChart({ data = [] }) {
  const { isDark } = useTheme();
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`${value} reports (${((value / total) * 100).toFixed(1)}%)`, 'Count']}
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
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 w-full text-xs">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-slate-600 dark:text-slate-300 truncate">{item.name}</span>
            </div>
            <span className="font-semibold text-slate-800 dark:text-slate-200 ml-1">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
