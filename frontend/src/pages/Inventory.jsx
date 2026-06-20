import { AlertTriangle, Boxes, PackageCheck, Plus, Warehouse } from 'lucide-react';
import { useMemo, useState } from 'react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import StatCard from '../components/StatCard';

export default function Inventory({ equipment, setEquipment }) {
  const [stockItem, setStockItem] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const summary = useMemo(() => {
    const current = equipment.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const available = equipment.filter((item) => item.status === 'Available').reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const reserved = equipment.filter((item) => item.status === 'Assigned').reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const damaged = equipment.filter((item) => item.status === 'Damaged').reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    return { current, available, reserved, damaged };
  }, [equipment]);

  const saveStock = () => {
    setEquipment((items) => items.map((item) => (item.id === stockItem.id ? { ...item, quantity: Number(item.quantity) + Number(quantity) } : item)));
    setStockItem(null);
    setQuantity(1);
  };

  const columns = [
    { key: 'equipmentId', header: 'Equipment ID' },
    { key: 'name', header: 'Name' },
    { key: 'category', header: 'Category' },
    { key: 'location', header: 'Location' },
    { key: 'quantity', header: 'Current Stock' },
    {
      key: 'available',
      header: 'Alert',
      render: (item) => {
        if (Number(item.quantity) === 0) return <Badge value="Out Of Stock" />;
        if (Number(item.quantity) < Number(item.minStockLevel)) return <Badge value="Low Stock" />;
        return <Badge value="Available" />;
      }
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => (
        <Button variant="secondary" onClick={() => setStockItem(item)}>
          <Plus size={16} /> Add Stock
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Current Stock" value={summary.current} icon={Boxes} tone="blue" />
        <StatCard label="Available Stock" value={summary.available} icon={PackageCheck} tone="green" />
        <StatCard label="Reserved Stock" value={summary.reserved} icon={Warehouse} tone="orange" />
        <StatCard label="Damaged Stock" value={summary.damaged} icon={AlertTriangle} tone="red" />
      </div>

      <section className="panel p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-950 dark:text-white">Inventory Tracking</h2>
          <span className="rounded-full bg-hpcl-light px-3 py-1 text-xs font-bold text-hpcl-blue dark:bg-blue-500/10 dark:text-blue-300">
            Low stock threshold active
          </span>
        </div>
        <DataTable columns={columns} rows={equipment} />
      </section>

      <Modal open={Boolean(stockItem)} title="Add Stock" onClose={() => setStockItem(null)} width="max-w-md">
        {stockItem && (
          <div className="space-y-4">
            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
              <p className="font-bold text-slate-950 dark:text-white">{stockItem.name}</p>
              <p className="text-sm text-slate-500">{stockItem.equipmentId}</p>
            </div>
            <label>
              <span className="label">Quantity</span>
              <input className="input mt-2" type="number" min="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
            </label>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setStockItem(null)}>
                Cancel
              </Button>
              <Button onClick={saveStock}>Save Stock</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
