import { Plus, UserCog } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { departments, roles } from '../data/mockData';

const blankUser = {
  employeeId: '',
  fullName: '',
  email: '',
  role: 'SECURITY_OFFICER',
  department: departments[0],
  status: 'Active'
};

export default function Users({ users, setUsers }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blankUser);

  const save = (event) => {
    event.preventDefault();
    setUsers((items) => [{ ...form, id: Math.max(...items.map((item) => item.id), 0) + 1 }, ...items]);
    setOpen(false);
    setForm(blankUser);
  };

  const columns = [
    { key: 'employeeId', header: 'Employee ID' },
    { key: 'fullName', header: 'Full Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role', render: (item) => roles[item.role] },
    { key: 'department', header: 'Department' },
    { key: 'status', header: 'Status', render: (item) => <Badge value={item.status} /> }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white">User Management</h2>
            <p className="text-sm text-slate-500">Admin, Security Officer, and Store Manager access</p>
          </div>
          <Button onClick={() => setOpen(true)}>
            <Plus size={17} /> Add User
          </Button>
        </div>
      </section>
      <section className="panel p-5">
        <DataTable columns={columns} rows={users} />
      </section>
      <Modal open={open} title="Add User" onClose={() => setOpen(false)}>
        <form onSubmit={save} className="grid gap-4 md:grid-cols-2">
          {[
            ['Employee ID', 'employeeId'],
            ['Full Name', 'fullName'],
            ['Email', 'email']
          ].map(([label, key]) => (
            <label key={key}>
              <span className="label">{label}</span>
              <input className="input mt-2" type={key === 'email' ? 'email' : 'text'} value={form[key]} onChange={(event) => setForm((value) => ({ ...value, [key]: event.target.value }))} required />
            </label>
          ))}
          <label>
            <span className="label">Role</span>
            <select className="input mt-2" value={form.role} onChange={(event) => setForm((value) => ({ ...value, role: event.target.value }))}>
              {Object.entries(roles).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Department</span>
            <select className="input mt-2" value={form.department} onChange={(event) => setForm((value) => ({ ...value, department: event.target.value }))}>
              {departments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button variant="secondary" type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <UserCog size={17} /> Create User
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
