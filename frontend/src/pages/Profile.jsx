import { Mail, Phone, ShieldCheck, UserRound } from 'lucide-react';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <section className="panel overflow-hidden">
        <div className="h-28 bg-[linear-gradient(135deg,#0b4ea2,#073763_65%,#f58220)]" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex h-20 w-20 items-center justify-center rounded-lg border-4 border-white bg-hpcl-light text-hpcl-blue dark:border-slate-900 dark:bg-blue-500/10 dark:text-blue-300">
            <UserRound size={34} />
          </div>
          <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">{user.fullName}</h2>
          <p className="text-sm font-semibold text-hpcl-orange">{user.role.replaceAll('_', ' ')}</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { icon: Mail, label: 'Email', value: user.email },
          { icon: ShieldCheck, label: 'Access Level', value: user.role.replaceAll('_', ' ') },
          { icon: Phone, label: 'Contact', value: '+91 891 000 0000' }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="panel p-5">
              <Icon className="text-hpcl-blue" size={22} />
              <p className="mt-3 text-sm text-slate-500">{item.label}</p>
              <p className="font-bold text-slate-950 dark:text-white">{item.value}</p>
            </div>
          );
        })}
      </section>

      <section className="panel p-5">
        <h3 className="text-lg font-black text-slate-950 dark:text-white">Password Reset</h3>
        <p className="mt-1 text-sm text-slate-500">A reset request creates an auditable notification for the administrator.</p>
        <Button className="mt-4">Request Reset</Button>
      </section>
    </div>
  );
}
