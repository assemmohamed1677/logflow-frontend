import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { logsApi } from '../api';
import { Badge, Button, Input, Select, Spinner, Card } from '../components/ui';
import { LevelPieChart, LogsLineChart } from '../components/LogCharts';

const LEVELS = ['', 'INFO', 'WARN', 'ERROR'];

export default function AppDetail() {
  const { name } = useParams();
  const [logs, setLogs] = useState([]);
  const [allLogs, setAllLogs] = useState([]); // for charts
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({ level: '', search: '', sort: 'desc' });
  const [page, setPage] = useState(1);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20, sort: filters.sort };
      if (filters.level) params.level = filters.level;
      if (filters.search) params.search = filters.search;

      const res = await logsApi.getLogs(name, params);
      setLogs(res.data.data.logs);
      setPagination(res.data.data.pagination);
    } finally {
      setLoading(false);
    }
  }, [name, filters, page]);

  // Fetch all logs for charts (no pagination, higher limit)
  useEffect(() => {
    logsApi.getLogs(name, { limit: 500 })
      .then((res) => setAllLogs(res.data.data.logs))
      .catch(() => {});
  }, [name]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  function handleFilterChange(key, value) {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <Link to="/" className="text-slate-500 text-sm hover:text-slate-300">← Dashboard</Link>
        <h1 className="text-2xl font-bold text-slate-100 mt-1">{name}</h1>
        <p className="text-slate-400 text-sm">{pagination.total} total log entries</p>
      </div>

      {allLogs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card>
            <p className="text-sm font-medium text-slate-400 mb-3">Level breakdown</p>
            <LevelPieChart logs={allLogs} />
          </Card>
          <Card>
            <p className="text-sm font-medium text-slate-400 mb-3">Logs over time</p>
            <LogsLineChart logs={allLogs} />
          </Card>
        </div>
      )}

      <Card>
        <div className="flex flex-wrap gap-3 mb-4">
          <Input
            placeholder="Search messages..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
          <Select value={filters.level} onChange={(e) => handleFilterChange('level', e.target.value)}>
            <option value="">All levels</option>
            {LEVELS.filter(Boolean).map((l) => <option key={l}>{l}</option>)}
          </Select>
          <Select value={filters.sort} onChange={(e) => handleFilterChange('sort', e.target.value)}>
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </Select>
        </div>

        {loading ? (
          <Spinner />
        ) : logs.length === 0 ? (
          <p className="text-slate-500 text-sm text-center py-8">No logs found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-700">
                  <th className="pb-3 pr-4">Level</th>
                  <th className="pb-3 pr-4">Message</th>
                  <th className="pb-3 pr-4">Count</th>
                  <th className="pb-3 pr-4">Last seen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-slate-750">
                    <td className="py-3 pr-4"><Badge level={log.level} /></td>
                    <td className="py-3 pr-4 text-slate-200 max-w-md break-words">{log.message}</td>
                    <td className="py-3 pr-4 text-slate-400">{log.count}</td>
                    <td className="py-3 pr-4 text-slate-400 whitespace-nowrap">
                      {new Date(log.updatedAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pagination.pages > 1 && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-700">
            <p className="text-sm text-slate-500">
              Page {pagination.page} of {pagination.pages}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setPage(page - 1)} disabled={page <= 1}>
                Previous
              </Button>
              <Button variant="outline" size="sm" onClick={() => setPage(page + 1)} disabled={page >= pagination.pages}>
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
