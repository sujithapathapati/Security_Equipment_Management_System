import { Check, Plus, X } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';

const blankRequest = {
  equipmentId: '',
  issueDescription: '',
  priority: 'Medium',
  raisedDate: new Date().toISOString().slice(0, 10),
  completionDate: '',
  vendorName: '',
  cost: 0,
  status: 'Pending',
  remarks: ''
};

export default function Maintenance({ maintenance, setMaintenance, equipment }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blankRequest);

  const save = (event) => {
    event.preventDefault();
    setMaintenance((items) => [
      {
        ...form,
        id: Math.max(...items.map((item) => item.id), 0) + 1,
        requestId: `MNT-2026-${String(items.length + 1).padStart(3, '0')}`
      },
      ...items
    ]);
    setForm(blankRequest);
    setOpen(false);
  };

  const updateStatus = (row, status) => {
    setMaintenance((items) =>
      items.map((item) =>
        item.id === row.id
          ? {
              ...item,
              status,
              completionDate: status === 'Completed' ? new Date().toISOString().slice(0, 10) : item.completionDate
            }
          : item
      )
    );
  };

  const columns = [
    { key: 'requestId', header: 'Request ID' },
    { key: 'equipmentId', header: 'Equipment ID' },
    { key: 'issueDescription', header: 'Issue' },
    { key: 'priority', header: 'Priority', render: (item) => <Badge value={item.priority} /> },
    { key: 'raisedDate', header: 'Raised' },
    { key: 'vendorName', header: 'Vendor' },
    { key: 'cost', header: 'Cost', render: (item) => `Rs. ${Number(item.cost).toLocaleString('en-IN')}` },
    { key: 'status', header: 'Status', render: (item) => <Badge value={item.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex gap-2">
          <button className="toolbar-button" onClick={() => updateStatus(item, 'Approved')} aria-label="Approve">
            <Check size={16} />
          </button>
          <button className="toolbar-button" onClick={() => updateStatus(item, 'Rejected')} aria-label="Reject">
            <X size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white">Maintenance Management</h2>
            <p className="text-sm text-slate-500">Requests, approvals, vendor cost, and history</p>
          </div>
          <Button onClick={() => setOpen(true)}>
            <Plus size={17} /> Raise Request
          </Button>
        </div>
      </section>

      <section className="panel p-5">
        <DataTable columns={columns} rows={maintenance} />
      </section>

      <Modal open={open} title="Raise Maintenance Request" onClose={() => setOpen(false)}>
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
            <span className="label">Priority</span>
            <select className="input mt-2" value={form.priority} onChange={(event) => setForm((value) => ({ ...value, priority: event.target.value }))}>
              {['Low', 'Medium', 'High', 'Critical'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          {[
            ['Raised Date', 'raisedDate', 'date'],
            ['Completion Date', 'completionDate', 'date'],
            ['Vendor Name', 'vendorName', 'text'],
            ['Cost', 'cost', 'number']
          ].map(([label, key, type]) => (
            <label key={key}>
              <span className="label">{label}</span>
              <input className="input mt-2" type={type} value={form[key]} onChange={(event) => setForm((value) => ({ ...value, [key]: event.target.value }))} />
            </label>
          ))}
          <label className="md:col-span-2">
            <span className="label">Issue Description</span>
            <textarea className="input mt-2 min-h-24" value={form.issueDescription} onChange={(event) => setForm((value) => ({ ...value, issueDescription: event.target.value }))} required />
          </label>
          <label className="md:col-span-2">
            <span className="label">Remarks</span>
            <textarea className="input mt-2 min-h-20" value={form.remarks} onChange={(event) => setForm((value) => ({ ...value, remarks: event.target.value }))} />
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button variant="secondary" type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Submit Request</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
