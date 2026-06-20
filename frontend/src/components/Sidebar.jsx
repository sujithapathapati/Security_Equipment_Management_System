import {
  BarChart3,
  Bell,
  ClipboardList,
  FileBarChart,
  HardHat,
  History,
  LayoutDashboard,
  PackageCheck,
  Settings,
  ShieldCheck,
  TriangleAlert,
  User,
  Users,
  Wrench
} from 'lucide-react';

const iconMap = {
  dashboard: LayoutDashboard,
  equipment: ShieldCheck,
  inventory: PackageCheck,
  assignments: ClipboardList,
  maintenance: Wrench,
  damage: TriangleAlert,
  reports: FileBarChart,
  users: Users,
  settings: Settings,
  profile: User,
  notifications: Bell,
  audit: History,
  analytics: BarChart3,
  ppe: HardHat
};

export default function Sidebar({ routes, activePage, onChange }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-950">
      <div className="flex h-20 items-center gap-3 border-b border-slate-200 px-6 dark:border-slate-800">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-hpcl-blue text-sm font-black text-white">
          HP
        </div>
        <div>
          <p className="text-sm font-black text-slate-950 dark:text-white">HPCL SEMS</p>
          <p className="text-xs font-semibold text-slate-500">Visakh Refinery</p>
        </div>
      </div>
      <nav className="space-y-1 p-4">
        {routes.map((route) => {
          const Icon = iconMap[route.icon] || ShieldCheck;
          const active = activePage === route.id;
          return (
            <button
              key={route.id}
              onClick={() => onChange(route.id)}
              className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-semibold transition ${
                active
                  ? 'bg-hpcl-blue text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-hpcl-blue dark:text-slate-300 dark:hover:bg-slate-900'
              }`}
            >
              <Icon size={18} />
              <span>{route.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
