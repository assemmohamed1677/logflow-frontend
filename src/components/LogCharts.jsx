import {
  PieChart, Pie, Cell, Tooltip, Legend,
  LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
} from 'recharts';

const LEVEL_COLORS = { INFO: '#38bdf8', WARN: '#facc15', ERROR: '#f87171' };

export function LevelPieChart({ logs }) {
  const counts = logs.reduce((acc, log) => {
    acc[log.level] = (acc[log.level] || 0) + log.count;
    return acc;
  }, {});

  const data = Object.entries(counts).map(([name, value]) => ({ name, value }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={LEVEL_COLORS[entry.name] || '#94a3b8'} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function LogsLineChart({ logs }) {
  const byDay = {};
  logs.forEach((log) => {
    const day = new Date(log.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (!byDay[day]) byDay[day] = { day, INFO: 0, WARN: 0, ERROR: 0 };
    byDay[day][log.level] = (byDay[day][log.level] || 0) + log.count;
  });

  const data = Object.values(byDay).slice(-14);

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
        <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
        <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
        <Legend />
        {['INFO', 'WARN', 'ERROR'].map((level) => (
          <Line key={level} type="monotone" dataKey={level} stroke={LEVEL_COLORS[level]} dot={false} strokeWidth={2} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
