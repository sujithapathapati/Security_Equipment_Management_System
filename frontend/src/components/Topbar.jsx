import { Bell, LogOut, Menu, Moon, Search, Sun, UserRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Badge from './Badge';

export default function Topbar({ routes, activePage, onChange, notifications }) {
  const { user, logout } = useAuth();
  const { darkMode, setDarkMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const unreadCount = notifications.filter((item) => !item.read).length;

  const activeRoute = useMemo(() => routes.find((route) => route.id === activePage), [routes, activePage]);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button className="toolbar-button lg:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label="Menu">
            <Menu size={18} />
          </button>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-hpcl-orange">HPCL Visakh Refinery</p>
            <h1 className="truncate text-xl font-black text-slate-950 dark:text-white">{activeRoute?.label || 'Dashboard'}</h1>
          </div>
        </div>

        <div className="hidden min-w-72 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 md:flex dark:border-slate-800 dark:bg-slate-900">
          <Search size={18} className="text-slate-400" />
          <input className="ml-2 w-full bg-transparent text-sm outline-none dark:text-slate-100" placeholder="Search equipment, employee, department" />
        </div>

        <div className="flex items-center gap-2">
          <button className="toolbar-button" onClick={() => setThemeMode(setDarkMode, darkMode)} aria-label="Theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="relative">
            <button className="toolbar-button relative" onClick={() => setNotificationsOpen((value) => !value)} aria-label="Notifications">
              <Bell size={18} />
              {unreadCount > 0 && <span className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full bg-hpcl-orange px-1 text-xs font-bold leading-5 text-white">{unreadCount}</span>}
            </button>
            {notificationsOpen && (
              <div className="absolute right-0 mt-3 w-80 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel dark:border-slate-800 dark:bg-slate-900">
                <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                  <p className="font-bold text-slate-950 dark:text-white">Notifications</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.slice(0, 4).map((item) => (
                    <button key={item.id} className="block w-full border-b border-slate-100 px-4 py-3 text-left hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                        <Badge value={item.type} />
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.message}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="hidden items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 sm:flex dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-hpcl-light text-hpcl-blue dark:bg-blue-500/10 dark:text-blue-300">
              <UserRound size={17} />
            </div>
            <div className="max-w-36">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">{user.fullName}</p>
              <p className="truncate text-xs text-slate-500">{user.role.replaceAll('_', ' ')}</p>
            </div>
          </div>
          <button className="toolbar-button" onClick={logout} aria-label="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="grid gap-2 border-t border-slate-200 p-4 lg:hidden dark:border-slate-800">
          {routes.map((route) => (
            <button
              key={route.id}
              onClick={() => {
                onChange(route.id);
                setMobileOpen(false);
              }}
              className={`rounded-md px-3 py-2 text-left text-sm font-semibold ${
                activePage === route.id ? 'bg-hpcl-blue text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {route.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

function setThemeMode(setDarkMode, darkMode) {
  setDarkMode(!darkMode);
}
