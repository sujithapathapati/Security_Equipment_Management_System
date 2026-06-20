import { Lock, ShieldCheck, UserRound } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, authError } = useAuth();
  const [form, setForm] = useState({
    email: 'admin@hpcl-sems.local',
    password: 'Admin@123'
  });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative flex items-center overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(245,130,32,0.22),transparent_30%),linear-gradient(135deg,#073763,#0b4ea2_58%,#06264a)] px-6 py-10 sm:px-10">
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/30 to-transparent" />
          <div className="relative max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/10 px-4 py-3 backdrop-blur">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-lg font-black text-hpcl-blue">HP</div>
              <div>
                <p className="text-sm font-black uppercase tracking-wide">HPCL Visakh Refinery</p>
                <p className="text-xs font-semibold text-blue-100">Security Equipment Management System</p>
              </div>
            </div>
            <h1 className="max-w-xl text-4xl font-black leading-tight sm:text-5xl">Security equipment accountability, live inventory, and faster response.</h1>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {['JWT Access', 'QR Tracking', 'Audit Logs'].map((item) => (
                <div key={item} className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <ShieldCheck className="mb-3 text-hpcl-amber" size={24} />
                  <p className="text-sm font-bold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center bg-slate-50 px-6 py-10 dark:bg-slate-950">
          <form onSubmit={submit} className="panel w-full max-w-md p-6">
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-wide text-hpcl-orange">Secure Login</p>
              <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">SEMS Portal</h2>
            </div>
            <div className="space-y-4">
              <label className="block">
                <span className="label">Email</span>
                <span className="mt-2 flex items-center rounded-md border border-slate-200 bg-white px-3 focus-within:border-hpcl-blue focus-within:ring-2 focus-within:ring-hpcl-blue/20 dark:border-slate-700 dark:bg-slate-950">
                  <UserRound size={18} className="text-slate-400" />
                  <input
                    className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 outline-none dark:text-white"
                    value={form.email}
                    onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))}
                    type="email"
                    required
                  />
                </span>
              </label>
              <label className="block">
                <span className="label">Password</span>
                <span className="mt-2 flex items-center rounded-md border border-slate-200 bg-white px-3 focus-within:border-hpcl-blue focus-within:ring-2 focus-within:ring-hpcl-blue/20 dark:border-slate-700 dark:bg-slate-950">
                  <Lock size={18} className="text-slate-400" />
                  <input
                    className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 outline-none dark:text-white"
                    value={form.password}
                    onChange={(event) => setForm((value) => ({ ...value, password: event.target.value }))}
                    type="password"
                    required
                  />
                </span>
              </label>
              {authError && <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{authError}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
