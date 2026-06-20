import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import {
  assignmentsSeed,
  auditSeed,
  damageSeed,
  equipmentSeed,
  maintenanceSeed,
  notificationsSeed,
  usersSeed
} from './data/mockData';
import Assignments from './pages/Assignments';
import AuditLogs from './pages/AuditLogs';
import DamageReports from './pages/DamageReports';
import Dashboard from './pages/Dashboard';
import Equipment from './pages/Equipment';
import Inventory from './pages/Inventory';
import Login from './pages/Login';
import Maintenance from './pages/Maintenance';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Users from './pages/Users';

const routes = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'equipment', label: 'Equipment Management', icon: 'equipment', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'inventory', label: 'Inventory', icon: 'inventory', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'assignments', label: 'Assignments', icon: 'assignments', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'maintenance', label: 'Maintenance', icon: 'maintenance', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'damage', label: 'Damage Reports', icon: 'damage', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'reports', label: 'Reports', icon: 'reports', roles: ['ADMIN', 'STORE_MANAGER'] },
  { id: 'users', label: 'Users', icon: 'users', roles: ['ADMIN'] },
  { id: 'notifications', label: 'Notifications', icon: 'notifications', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'audit', label: 'Audit Logs', icon: 'audit', roles: ['ADMIN'] },
  { id: 'profile', label: 'Profile', icon: 'profile', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] },
  { id: 'settings', label: 'Settings', icon: 'settings', roles: ['ADMIN', 'SECURITY_OFFICER', 'STORE_MANAGER'] }
];

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ThemeProvider>
  );
}

function AppShell() {
  const { user } = useAuth();
  const [activePage, setActivePage] = useState('dashboard');
  const [equipment, setEquipment] = useState(equipmentSeed);
  const [assignments, setAssignments] = useState(assignmentsSeed);
  const [maintenance, setMaintenance] = useState(maintenanceSeed);
  const [damages, setDamages] = useState(damageSeed);
  const [notifications, setNotifications] = useState(notificationsSeed);
  const [users, setUsers] = useState(usersSeed);
  const [auditLogs] = useState(auditSeed);

  const allowedRoutes = useMemo(() => {
    if (!user) return [];
    return routes.filter((route) => route.roles.includes(user.role));
  }, [user]);

  useEffect(() => {
    if (allowedRoutes.length > 0 && !allowedRoutes.some((route) => route.id === activePage)) {
      setActivePage(allowedRoutes[0].id);
    }
  }, [allowedRoutes, activePage]);

  if (!user) return <Login />;

  const pageProps = {
    equipment,
    setEquipment,
    assignments,
    setAssignments,
    maintenance,
    setMaintenance,
    damages,
    setDamages,
    notifications,
    setNotifications,
    users,
    setUsers,
    auditLogs
  };

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <Sidebar routes={allowedRoutes} activePage={activePage} onChange={setActivePage} />
      <div className="min-w-0 flex-1">
        <Topbar routes={allowedRoutes} activePage={activePage} onChange={setActivePage} notifications={notifications} />
        <main className="mx-auto max-w-[1600px] p-4 sm:p-6">
          <Page activePage={activePage} {...pageProps} />
        </main>
      </div>
    </div>
  );
}

function Page({ activePage, ...props }) {
  const pages = {
    dashboard: <Dashboard equipment={props.equipment} maintenance={props.maintenance} notifications={props.notifications} />,
    equipment: (
      <Equipment
        equipment={props.equipment}
        setEquipment={props.setEquipment}
        assignments={props.assignments}
        maintenance={props.maintenance}
        damages={props.damages}
      />
    ),
    inventory: <Inventory equipment={props.equipment} setEquipment={props.setEquipment} />,
    assignments: <Assignments assignments={props.assignments} setAssignments={props.setAssignments} equipment={props.equipment} />,
    maintenance: <Maintenance maintenance={props.maintenance} setMaintenance={props.setMaintenance} equipment={props.equipment} />,
    damage: <DamageReports damages={props.damages} setDamages={props.setDamages} equipment={props.equipment} />,
    reports: <Reports equipment={props.equipment} assignments={props.assignments} maintenance={props.maintenance} damages={props.damages} />,
    users: <Users users={props.users} setUsers={props.setUsers} />,
    notifications: <Notifications notifications={props.notifications} setNotifications={props.setNotifications} />,
    audit: <AuditLogs auditLogs={props.auditLogs} />,
    profile: <Profile />,
    settings: <Settings />
  };

  return pages[activePage] || pages.dashboard;
}
