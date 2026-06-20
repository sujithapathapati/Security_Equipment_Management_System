import { Bell, Mail, Moon, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { darkMode, setDarkMode } = useTheme();
  const settings = [
    { icon: Bell, title: 'Dashboard Notifications', value: true },
    { icon: Mail, title: 'Email Notifications', value: true },
    { icon: ShieldCheck, title: 'Session Monitoring', value: true },
    { icon: Moon, title: 'Dark Mode', value: darkMode, onChange: () => setDarkMode(!darkMode) }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <h2 className="text-lg font-black text-slate-950 dark:text-white">Settings</h2>
        <p className="text-sm text-slate-500">Security, notifications, and interface preferences</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        {settings.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="panel flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-hpcl-light text-hpcl-blue dark:bg-blue-500/10 dark:text-blue-300">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-bold text-slate-950 dark:text-white">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.value ? 'Enabled' : 'Disabled'}</p>
                </div>
              </div>
              <button
                className={`h-7 w-12 rounded-full p-1 transition ${item.value ? 'bg-hpcl-blue' : 'bg-slate-300 dark:bg-slate-700'}`}
                onClick={item.onChange}
                aria-label={item.title}
              >
                <span className={`block h-5 w-5 rounded-full bg-white transition ${item.value ? 'translate-x-5' : ''}`} />
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
