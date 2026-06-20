import { Download, Edit3, Filter, Plus, QrCode, Search, Trash2, Upload } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { useMemo, useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { categories, departments, statusOptions } from '../data/mockData';

const blankForm = {
  equipmentId: '',
  name: '',
  category: categories[0],
  brand: '',
  serialNumber: '',
  purchaseDate: '',
  warrantyExpiry: '',
  status: 'Available',
  location: '',
  department: departments[0],
  quantity: 1,
  image: '/images/walkie-talkie.svg',
  remarks: '',
  minStockLevel: 5
};

export default function Equipment({ equipment, setEquipment, assignments, maintenance, damages }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blankForm);
  const [qrItem, setQrItem] = useState(null);
  const [historyItem, setHistoryItem] = useState(null);
  const pageSize = 5;

  const filtered = useMemo(() => {
    return equipment.filter((item) => {
      const text = `${item.equipmentId} ${item.name} ${item.brand} ${item.serialNumber} ${item.department}`.toLowerCase();
      const matchesQuery = text.includes(query.toLowerCase());
      const matchesCategory = category === 'All' || item.category === category;
      const matchesStatus = status === 'All' || item.status === status;
      const purchaseTime = item.purchaseDate ? new Date(item.purchaseDate).getTime() : 0;
      const fromOk = !dateRange.from || purchaseTime >= new Date(dateRange.from).getTime();
      const toOk = !dateRange.to || purchaseTime <= new Date(dateRange.to).getTime();
      return matchesQuery && matchesCategory && matchesStatus && fromOk && toOk;
    });
  }, [equipment, query, category, status, dateRange]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...blankForm, equipmentId: `SEMS-${String(Date.now()).slice(-6)}` });
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm(item);
  };

  const closeEditor = () => {
    setEditing(null);
    setForm(blankForm);
  };

  const save = (event) => {
    event.preventDefault();
    if (editing) {
      setEquipment((items) => items.map((item) => (item.id === editing.id ? { ...form, id: item.id } : item)));
    } else {
      setEquipment((items) => [{ ...form, id: Math.max(...items.map((item) => item.id), 0) + 1 }, ...items]);
    }
    setEditing(null);
    setForm(blankForm);
  };

  const remove = (id) => {
    setEquipment((items) => items.filter((item) => item.id !== id));
  };

  const onImageChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setForm((value) => ({ ...value, image: URL.createObjectURL(file) }));
    }
  };

  const columns = [
    {
      key: 'equipment',
      header: 'Equipment',
      render: (item) => (
        <button className="flex items-center gap-3 text-left" onClick={() => setHistoryItem(item)}>
          <img src={item.image} alt="" className="h-12 w-16 rounded-md object-cover ring-1 ring-slate-200 dark:ring-slate-800" />
          <span>
            <span className="block font-bold text-slate-950 dark:text-white">{item.name}</span>
            <span className="text-xs text-slate-500">{item.equipmentId}</span>
          </span>
        </button>
      )
    },
    { key: 'category', header: 'Category' },
    { key: 'brand', header: 'Brand' },
    { key: 'department', header: 'Department' },
    { key: 'quantity', header: 'Qty' },
    { key: 'status', header: 'Status', render: (item) => <Badge value={item.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <div className="flex items-center gap-2">
          <button className="toolbar-button" onClick={() => setQrItem(item)} aria-label="QR code">
            <QrCode size={17} />
          </button>
          <button className="toolbar-button" onClick={() => openEdit(item)} aria-label="Edit">
            <Edit3 size={17} />
          </button>
          <button className="toolbar-button hover:border-red-500 hover:text-red-600" onClick={() => remove(item.id)} aria-label="Delete">
            <Trash2 size={17} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="grid flex-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
            <label>
              <span className="label">Search</span>
              <span className="mt-2 flex items-center rounded-md border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
                <Search size={16} className="text-slate-400" />
                <input className="w-full bg-transparent px-2 py-2 text-sm outline-none dark:text-white" value={query} onChange={(event) => setQuery(event.target.value)} />
              </span>
            </label>
            <label>
              <span className="label">Category</span>
              <select className="input mt-2" value={category} onChange={(event) => setCategory(event.target.value)}>
                <option>All</option>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">Status</span>
              <select className="input mt-2" value={status} onChange={(event) => setStatus(event.target.value)}>
                <option>All</option>
                {statusOptions.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="label">From</span>
              <input className="input mt-2" type="date" value={dateRange.from} onChange={(event) => setDateRange((value) => ({ ...value, from: event.target.value }))} />
            </label>
            <label>
              <span className="label">To</span>
              <input className="input mt-2" type="date" value={dateRange.to} onChange={(event) => setDateRange((value) => ({ ...value, to: event.target.value }))} />
            </label>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setPage(1)}>
              <Filter size={17} /> Apply
            </Button>
            <Button onClick={openCreate}>
              <Plus size={17} /> Add Equipment
            </Button>
          </div>
        </div>
      </section>

      <section className="panel p-5">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white">Equipment Register</h2>
            <p className="text-sm text-slate-500">{filtered.length} records matched</p>
          </div>
          <Button variant="secondary">
            <Download size={17} /> Export CSV
          </Button>
        </div>
        <DataTable columns={columns} rows={paged} />
        <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <Button variant="secondary" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
              Previous
            </Button>
            <Button variant="secondary" disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>
              Next
            </Button>
          </div>
        </div>
      </section>

      <Modal open={Boolean(form.equipmentId || editing)} title={editing ? 'Update Equipment' : 'Add Equipment'} onClose={closeEditor}>
        <form onSubmit={save} className="grid gap-4 md:grid-cols-2">
          {[
            ['Equipment ID', 'equipmentId'],
            ['Equipment Name', 'name'],
            ['Brand', 'brand'],
            ['Serial Number', 'serialNumber'],
            ['Location', 'location'],
            ['Quantity', 'quantity'],
            ['Minimum Stock', 'minStockLevel']
          ].map(([label, key]) => (
            <label key={key}>
              <span className="label">{label}</span>
              <input className="input mt-2" value={form[key]} type={key.includes('quantity') || key === 'minStockLevel' ? 'number' : 'text'} onChange={(event) => setForm((value) => ({ ...value, [key]: event.target.value }))} required />
            </label>
          ))}
          <label>
            <span className="label">Category</span>
            <select className="input mt-2" value={form.category} onChange={(event) => setForm((value) => ({ ...value, category: event.target.value }))}>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Status</span>
            <select className="input mt-2" value={form.status} onChange={(event) => setForm((value) => ({ ...value, status: event.target.value }))}>
              {statusOptions.map((item) => (
                <option key={item}>{item}</option>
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
          <label>
            <span className="label">Purchase Date</span>
            <input className="input mt-2" type="date" value={form.purchaseDate} onChange={(event) => setForm((value) => ({ ...value, purchaseDate: event.target.value }))} required />
          </label>
          <label>
            <span className="label">Warranty Expiry</span>
            <input className="input mt-2" type="date" value={form.warrantyExpiry} onChange={(event) => setForm((value) => ({ ...value, warrantyExpiry: event.target.value }))} required />
          </label>
          <label className="md:col-span-2">
            <span className="label">Remarks</span>
            <textarea className="input mt-2 min-h-24" value={form.remarks} onChange={(event) => setForm((value) => ({ ...value, remarks: event.target.value }))} />
          </label>
          <label className="md:col-span-2">
            <span className="label">Equipment Image</span>
            <span className="mt-2 flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 dark:border-slate-700">
              <img src={form.image} alt="" className="h-20 w-28 rounded-md object-cover" />
              <span className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                <Upload size={16} />
                Upload
                <input className="sr-only" type="file" accept="image/*" onChange={onImageChange} />
              </span>
            </span>
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button variant="secondary" type="button" onClick={closeEditor}>
              Cancel
            </Button>
            <Button type="submit">{editing ? 'Save Changes' : 'Create Equipment'}</Button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(qrItem)} title="Equipment QR Code" onClose={() => setQrItem(null)} width="max-w-md">
        {qrItem && (
          <div className="flex flex-col items-center text-center">
            <QRCodeCanvas value={`${window.location.origin}/equipment/${qrItem.equipmentId}`} size={220} includeMargin />
            <p className="mt-4 font-bold text-slate-950 dark:text-white">{qrItem.equipmentId}</p>
            <p className="text-sm text-slate-500">{qrItem.name}</p>
          </div>
        )}
      </Modal>

      <Modal open={Boolean(historyItem)} title="Equipment History Timeline" onClose={() => setHistoryItem(null)}>
        {historyItem && <HistoryTimeline item={historyItem} assignments={assignments} maintenance={maintenance} damages={damages} />}
      </Modal>
    </div>
  );
}

function HistoryTimeline({ item, assignments, maintenance, damages }) {
  const events = [
    ...assignments.filter((row) => row.equipmentId === item.equipmentId).map((row) => ({ date: row.issueDate, title: `Assigned to ${row.employeeName}`, detail: row.remarks })),
    ...maintenance.filter((row) => row.equipmentId === item.equipmentId).map((row) => ({ date: row.raisedDate, title: `Maintenance ${row.status}`, detail: row.issueDescription })),
    ...damages.filter((row) => row.equipmentId === item.equipmentId).map((row) => ({ date: '2026-06-17', title: `Damage ${row.status}`, detail: row.damageDescription }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
        <img src={item.image} alt="" className="h-20 w-28 rounded-md object-cover" />
        <div>
          <p className="font-black text-slate-950 dark:text-white">{item.name}</p>
          <p className="text-sm text-slate-500">{item.equipmentId}</p>
          <Badge value={item.status} />
        </div>
      </div>
      <div className="space-y-3">
        {events.length === 0 ? (
          <p className="text-sm text-slate-500">No history recorded.</p>
        ) : (
          events.map((event, index) => (
            <div key={`${event.title}-${index}`} className="border-l-2 border-hpcl-blue pl-4">
              <p className="text-xs font-bold text-hpcl-orange">{event.date}</p>
              <p className="font-bold text-slate-900 dark:text-white">{event.title}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{event.detail}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
