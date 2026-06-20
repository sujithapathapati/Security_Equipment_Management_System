import {
  AlertTriangle,
  BellRing,
  CalendarClock,
  CheckCircle2,
  Package,
  PackageCheck,
  ShieldCheck,
  Wrench
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import ChartPanel from '../components/ChartPanel';
import StatCard from '../components/StatCard';
import { activityFeed, categories, inventoryTrend, maintenanceBars } from '../data/mockData';

const statusColors = ['#10b981', '#0b4ea2', '#f58220', '#ef4444', '#64748b'];

export default function Dashboard({ equipment, maintenance, notifications }) {
  const totalQuantity = equipment.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const countStatus = (status) => equipment.filter((item) => item.status === status).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const nextThirtyDays = new Date();
  nextThirtyDays.setDate(nextThirtyDays.getDate() + 30);
  const warrantySoon = equipment.filter((item) => item.warrantyExpiry && new Date(item.warrantyExpiry) <= nextThirtyDays).length;

  const statusData = ['Available', 'Assigned', 'Maintenance', 'Damaged', 'Retired'].map((name) => ({
    name,
    value: name === 'Retired' ? equipment.filter((item) => item.status === 'Retired').length : countStatus(name)
  }));

  const categoryData = categories
    .map((category) => ({
      category,
      count: equipment.filter((item) => item.category === category).reduce((sum, item) => sum + Number(item.quantity || 0), 0)
    }))
    .filter((item) => item.count > 0)
    .slice(0, 7);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatCard label="Total Equipment" value={totalQuantity} icon={Package} tone="blue" trend="All categories" />
        <StatCard label="Available" value={countStatus('Available')} icon={PackageCheck} tone="green" trend="Ready for issue" />
        <StatCard label="Assigned" value={countStatus('Assigned')} icon={ShieldCheck} tone="blue" trend="With personnel" />
        <StatCard label="Maintenance" value={countStatus('Maintenance')} icon={Wrench} tone="orange" trend={`${maintenance.length} active requests`} />
        <StatCard label="Damaged" value={countStatus('Damaged')} icon={AlertTriangle} tone="red" trend="Needs resolution" />
        <StatCard label="Expiring" value={warrantySoon} icon={CalendarClock} tone="slate" trend="Next 30 days" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <ChartPanel title="Inventory Trend">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={inventoryTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="available" stroke="#10b981" strokeWidth={3} />
                <Line type="monotone" dataKey="assigned" stroke="#0b4ea2" strokeWidth={3} />
                <Line type="monotone" dataKey="maintenance" stroke="#f58220" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>

        <ChartPanel title="Equipment Status">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={68} outerRadius={108} paddingAngle={3}>
                  {statusData.map((_, index) => (
                    <Cell key={index} fill={statusColors[index % statusColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <ChartPanel title="Maintenance Requests">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={maintenanceBars}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#0b4ea2" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>

        <ChartPanel title="Category Distribution">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="category" width={118} />
                <Tooltip />
                <Bar dataKey="count" fill="#f58220" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>

        <section className="panel p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">Activity Feed</h2>
            <BellRing className="text-hpcl-orange" size={20} />
          </div>
          <div className="space-y-4">
            {activityFeed.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-hpcl-light text-hpcl-blue dark:bg-blue-500/10 dark:text-blue-300">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.detail}</p>
                  <p className="mt-1 text-xs font-semibold text-hpcl-orange">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {notifications.length > 0 && (
        <section className="grid gap-3 sm:grid-cols-3">
          {notifications.slice(0, 3).map((item) => (
            <div key={item.id} className="rounded-lg border border-orange-200 bg-orange-50 p-4 dark:border-orange-500/30 dark:bg-orange-500/10">
              <p className="text-sm font-bold text-orange-800 dark:text-orange-200">{item.title}</p>
              <p className="mt-1 text-xs text-orange-700 dark:text-orange-300">{item.message}</p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
