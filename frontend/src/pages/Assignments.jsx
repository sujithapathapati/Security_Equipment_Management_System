import { CalendarCheck, RotateCcw, Send } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';

const blankAssignment = {
  employeeId: '',
  employeeName: '',
  equipmentId: '',
  equipmentName: '',
  issueDate: new Date().toISOString().slice(0, 10),
  expectedReturnDate: '',
  actualReturnDate: '',
  status: 'Issued',
  digitalSignature: '',
  remarks: ''
};

export default function Assignments({ assignments, setAssignments, equipment }) {
  const [form, setForm] = useState(blankAssignment);
  const [open, setOpen] = useState(false);

  const assign = (event) => {
    event.preventDefault();
    const equipmentItem = equipment.find((item) => item.equipmentId === form.equipmentId);
    setAssignments((items) => [
      {
        ...form,
        id: Math.max(...items.map((item) => item.id), 0) + 1,
        assignmentId: `ASN-2026-${String(items.length + 1).padStart(3, '0')}`,
        equipmentName: equipmentItem?.name || form.equipmentName
      },
      ...items
    ]);
    setOpen(false);
    setForm(blankAssignment);
  };

  const markReturned = (row) => {
    setAssignments((items) =>
      items.map((item) =>
        item.id === row.id
          ? {
              ...item,
              status: 'Returned',
              actualReturnDate: new Date().toISOString().slice(0, 10)
            }
          : item
      )
    );
  };

  const columns = [
    { key: 'assignmentId', header: 'Assignment ID' },
    {
      key: 'employee',
      header: 'Employee',
      render: (item) => (
        <span>
          <span className="block font-bold text-slate-950 dark:text-white">{item.employeeName}</span>
          <span className="text-xs text-slate-500">{item.employeeId}</span>
        </span>
      )
    },
    { key: 'equipmentName', header: 'Equipment' },
    { key: 'issueDate', header: 'Issue Date' },
    { key: 'expectedReturnDate', header: 'Expected Return' },
    { key: 'actualReturnDate', header: 'Actual Return' },
    { key: 'status', header: 'Status', render: (item) => <Badge value={item.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) =>
        item.status !== 'Returned' ? (
          <Button variant="secondary" onClick={() => markReturned(item)}>
            <RotateCcw size={16} /> Return
          </Button>
        ) : (
          <Badge value="Returned" />
        )
    }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white">Equipment Assignment</h2>
            <p className="text-sm text-slate-500">Guards, officers, and supervisors</p>
          </div>
          <Button onClick={() => setOpen(true)}>
            <Send size={17} /> Assign Equipment
          </Button>
        </div>
      </section>

      <section className="panel p-5">
        <DataTable columns={columns} rows={assignments} />
      </section>

      <Modal open={open} title="Assign Equipment" onClose={() => setOpen(false)}>
        <form onSubmit={assign} className="grid gap-4 md:grid-cols-2">
          {[
            ['Employee ID', 'employeeId'],
            ['Employee Name', 'employeeName'],
            ['Expected Return Date', 'expectedReturnDate'],
            ['Digital Signature', 'digitalSignature']
          ].map(([label, key]) => (
            <label key={key}>
              <span className="label">{label}</span>
              <input className="input mt-2" type={key.includes('Date') ? 'date' : 'text'} value={form[key]} onChange={(event) => setForm((value) => ({ ...value, [key]: event.target.value }))} required />
            </label>
          ))}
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
            <span className="label">Issue Date</span>
            <span className="mt-2 flex items-center gap-2">
              <CalendarCheck size={18} className="text-hpcl-orange" />
              <input className="input" type="date" value={form.issueDate} onChange={(event) => setForm((value) => ({ ...value, issueDate: event.target.value }))} />
            </span>
          </label>
          <label className="md:col-span-2">
            <span className="label">Remarks</span>
            <textarea className="input mt-2 min-h-24" value={form.remarks} onChange={(event) => setForm((value) => ({ ...value, remarks: event.target.value }))} />
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button variant="secondary" type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Issue Equipment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
