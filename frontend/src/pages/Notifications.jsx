import { CheckCheck } from 'lucide-react';
import Badge from '../components/Badge';
import Button from '../components/Button';

export default function Notifications({ notifications, setNotifications }) {
  const markAll = () => {
    setNotifications((items) => items.map((item) => ({ ...item, read: true })));
  };

  return (
    <div className="space-y-6">
      <section className="panel flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-black text-slate-950 dark:text-white">Notifications</h2>
          <p className="text-sm text-slate-500">Returns, warranty, maintenance, low stock, and damage alerts</p>
        </div>
        <Button variant="secondary" onClick={markAll}>
          <CheckCheck size={17} /> Mark All Read
        </Button>
      </section>
      <section className="grid gap-3">
        {notifications.map((item) => (
          <div key={item.id} className={`panel p-5 ${item.read ? 'opacity-75' : 'ring-2 ring-hpcl-orange/25'}`}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-bold text-slate-950 dark:text-white">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.message}</p>
                <p className="mt-2 text-xs font-semibold text-slate-400">{item.createdAt}</p>
              </div>
              <Badge value={item.type} />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
