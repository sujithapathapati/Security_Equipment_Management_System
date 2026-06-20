import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import DataTable from '../components/DataTable';

export default function AuditLogs({ auditLogs }) {
  const [query, setQuery] = useState('');
  const rows = useMemo(() => {
    return auditLogs.filter((item) => `${item.user} ${item.action} ${item.ipAddress}`.toLowerCase().includes(query.toLowerCase()));
  }, [auditLogs, query]);

  const columns = [
    { key: 'user', header: 'User' },
    { key: 'action', header: 'Action' },
    { key: 'timestamp', header: 'Timestamp' },
    { key: 'oldValue', header: 'Old Value' },
    { key: 'newValue', header: 'New Value' },
    { key: 'ipAddress', header: 'IP Address' }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white">Audit Logs</h2>
            <p className="text-sm text-slate-500">User, action, timestamp, old value, new value, and IP address</p>
          </div>
          <label className="flex min-w-72 items-center rounded-md border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
            <Search size={16} className="text-slate-400" />
            <input className="w-full bg-transparent px-2 py-2 text-sm outline-none dark:text-white" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>
      </section>
      <section className="panel p-5">
        <DataTable columns={columns} rows={rows} />
      </section>
    </div>
  );
}
