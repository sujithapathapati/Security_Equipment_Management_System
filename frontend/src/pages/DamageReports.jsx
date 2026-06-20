import { ImagePlus, Plus } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';

const blankDamage = {
  equipmentId: '',
  reportedBy: '',
  damageDescription: '',
  image: '/images/security-guard.svg',
  severity: 'Moderate',
  status: 'Open',
  resolutionNotes: ''
};

export default function DamageReports({ damages, setDamages, equipment }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blankDamage);

  const save = (event) => {
    event.preventDefault();
    setDamages((items) => [
      {
        ...form,
        id: Math.max(...items.map((item) => item.id), 0) + 1,
        reportId: `DMG-2026-${String(items.length + 1).padStart(3, '0')}`
      },
      ...items
    ]);
    setOpen(false);
    setForm(blankDamage);
  };

  const resolve = (row) => {
    setDamages((items) => items.map((item) => (item.id === row.id ? { ...item, status: 'Resolved', resolutionNotes: item.resolutionNotes || 'Resolved by store manager' } : item)));
  };

  const columns = [
    { key: 'reportId', header: 'Report ID' },
    { key: 'equipmentId', header: 'Equipment ID' },
    { key: 'reportedBy', header: 'Reported By' },
    { key: 'damageDescription', header: 'Damage Description' },
    { key: 'severity', header: 'Severity', render: (item) => <Badge value={item.severity} /> },
    { key: 'status', header: 'Status', render: (item) => <Badge value={item.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) =>
        item.status === 'Open' ? (
          <Button variant="secondary" onClick={() => resolve(item)}>
            Resolve
          </Button>
        ) : (
          <span className="text-xs text-slate-500">{item.resolutionNotes}</span>
        )
    }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white">Damage Reports</h2>
            <p className="text-sm text-slate-500">Image evidence, severity, status, and resolution notes</p>
          </div>
          <Button onClick={() => setOpen(true)}>
            <Plus size={17} /> Report Damage
          </Button>
        </div>
      </section>

      <section className="panel p-5">
        <DataTable columns={columns} rows={damages} />
      </section>

      <Modal open={open} title="Report Damaged Equipment" onClose={() => setOpen(false)}>
        <form onSubmit={save} className="grid gap-4 md:grid-cols-2">
          <label>
            <span className="label">Equipment</span>
            <select className="input mt-2" value={form.equipmentId} onChange={(event) => setForm((value) => ({ ...value, equipmentId: event.target.value }))} required>
              <option value="">Select equipment</option>
              {equipment.map((item) => (
                <option key={item.equipmentId} value={item.equipmentId}>
                  {item.equipmentId} - {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Reported By</span>
            <input className="input mt-2" value={form.reportedBy} onChange={(event) => setForm((value) => ({ ...value, reportedBy: event.target.value }))} required />
          </label>
          <label>
            <span className="label">Severity</span>
            <select className="input mt-2" value={form.severity} onChange={(event) => setForm((value) => ({ ...value, severity: event.target.value }))}>
              {['Minor', 'Moderate', 'Severe'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Image Upload</span>
            <span className="mt-2 flex h-11 items-center gap-2 rounded-md border border-slate-200 px-3 dark:border-slate-700">
              <ImagePlus size={18} className="text-hpcl-orange" />
              <input
                className="text-sm"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) setForm((value) => ({ ...value, image: URL.createObjectURL(file) }));
                }}
              />
            </span>
          </label>
          <label className="md:col-span-2">
            <span className="label">Damage Description</span>
            <textarea className="input mt-2 min-h-24" value={form.damageDescription} onChange={(event) => setForm((value) => ({ ...value, damageDescription: event.target.value }))} required />
          </label>
          <label className="md:col-span-2">
            <span className="label">Resolution Notes</span>
            <textarea className="input mt-2 min-h-20" value={form.resolutionNotes} onChange={(event) => setForm((value) => ({ ...value, resolutionNotes: event.target.value }))} />
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button variant="secondary" type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Submit Report</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
