import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { appsApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Card, Spinner } from '../components/ui';

export default function Dashboard() {
  const { developer } = useAuth();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    appsApi.getAll()
      .then((res) => setApps(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  async function createApp(e) {
    e.preventDefault();
    setError('');
    setCreating(true);
    try {
      const res = await appsApi.create({ name: newName });
      setApps([res.data.data, ...apps]);
      setNewName('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create app');
    } finally {
      setCreating(false);
    }
  }

  async function deleteApp(name) {
    if (!confirm(`Delete "${name}"? This will remove all its logs.`)) return;
    await appsApi.remove(name);
    setApps(apps.filter((a) => a.name !== name));
  }

  function copyApiKey() {
    navigator.clipboard.writeText(developer.apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-100">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your applications and API access</p>
      </div>

      <Card className="mb-6">
        <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Your API Key</p>
        <div className="flex items-center gap-3">
          <code className="flex-1 bg-slate-900 text-indigo-300 text-sm px-3 py-2 rounded-lg font-mono truncate">
            {developer.apiKey}
          </code>
          <Button variant="outline" size="sm" onClick={copyApiKey}>
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
        <p className="text-xs text-slate-500 mt-2">Use this key in the SDK to send logs.</p>
      </Card>

      <Card className="mb-6">
        <p className="text-sm font-medium text-slate-300 mb-3">New Application</p>
        <form onSubmit={createApp} className="flex gap-3">
          <Input
            className="flex-1"
            placeholder="my-app-name (no spaces)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <Button type="submit" loading={creating}>Create</Button>
        </form>
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
      </Card>

      <div>
        <p className="text-sm text-slate-500 mb-3">{apps.length} application{apps.length !== 1 ? 's' : ''}</p>
        {loading ? (
          <Spinner />
        ) : apps.length === 0 ? (
          <p className="text-slate-500 text-sm text-center py-8">No applications yet. Create one above.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {apps.map((app) => (
              <div key={app._id} className="bg-slate-800 border border-slate-700 rounded-xl px-5 py-4 flex items-center justify-between">
                <div>
                  <Link to={`/apps/${app.name}`} className="text-slate-100 font-medium hover:text-indigo-400 transition-colors">
                    {app.name}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Created {new Date(app.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link to={`/apps/${app.name}`}>
                    <Button variant="outline" size="sm">View logs</Button>
                  </Link>
                  <Button variant="danger" size="sm" onClick={() => deleteApp(app.name)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
