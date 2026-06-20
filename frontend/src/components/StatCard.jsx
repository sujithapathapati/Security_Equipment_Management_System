export default function StatCard({ label, value, icon: Icon, tone = 'blue', trend }) {
  const tones = {
    blue: 'bg-blue-50 text-hpcl-blue dark:bg-blue-500/10 dark:text-blue-300',
    orange: 'bg-orange-50 text-hpcl-orange dark:bg-orange-500/10 dark:text-orange-300',
    green: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    red: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300',
    slate: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
  };

  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon size={24} />
        </div>
      </div>
      {trend && <p className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">{trend}</p>}
    </div>
  );
}
