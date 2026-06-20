import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import Button from '../components/Button';
import DataTable from '../components/DataTable';

const reportCards = [
  { name: 'Inventory Report', key: 'inventory', description: 'Category, location, status, quantity' },
  { name: 'Equipment Assignment Report', key: 'assignments', description: 'Issue, return, employee, signature' },
  { name: 'Maintenance Report', key: 'maintenance', description: 'Priority, vendor, cost, completion' },
  { name: 'Damage Report', key: 'damages', description: 'Severity, reporter, resolution notes' },
  { name: 'Monthly Report', key: 'monthly', description: 'Month-wise stock and maintenance summary' },
  { name: 'Yearly Report', key: 'yearly', description: 'Annual inventory and accountability summary' },
  { name: 'Employee-wise Report', key: 'employee', description: 'Employee assignment ledger' },
  { name: 'Department-wise Report', key: 'department', description: 'Department stock and usage' }
];

export default function Reports({ equipment, assignments, maintenance, damages }) {
  const rowsByReport = {
    inventory: equipment,
    assignments,
    maintenance,
    damages,
    monthly: equipment,
    yearly: equipment,
    employee: assignments,
    department: equipment
  };

  const exportReport = (report, format) => {
    const rows = rowsByReport[report.key] || [];
    const filename = `${report.key}-report`;
    if (format === 'pdf') exportPdf(report.name, rows, filename);
    if (format === 'csv') exportCsv(rows, filename);
    if (format === 'xlsx') exportXlsx(rows, filename);
  };

  const columns = [
    {
      key: 'name',
      header: 'Report',
      render: (row) => (
        <span>
          <span className="block font-bold text-slate-950 dark:text-white">{row.name}</span>
          <span className="text-xs text-slate-500">{row.description}</span>
        </span>
      )
    },
    {
      key: 'pdf',
      header: 'PDF',
      render: (row) => (
        <Button variant="secondary" onClick={() => exportReport(row, 'pdf')}>
          <FileText size={16} /> PDF
        </Button>
      )
    },
    {
      key: 'excel',
      header: 'Excel',
      render: (row) => (
        <Button variant="secondary" onClick={() => exportReport(row, 'xlsx')}>
          <FileSpreadsheet size={16} /> Excel
        </Button>
      )
    },
    {
      key: 'csv',
      header: 'CSV',
      render: (row) => (
        <Button variant="secondary" onClick={() => exportReport(row, 'csv')}>
          <Download size={16} /> CSV
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <h2 className="text-lg font-black text-slate-950 dark:text-white">Reports</h2>
        <p className="text-sm text-slate-500">Inventory, assignments, maintenance, damage, employee, and department reports</p>
      </section>
      <section className="panel p-5">
        <DataTable columns={columns} rows={reportCards.map((item, index) => ({ ...item, id: index + 1 }))} />
      </section>
    </div>
  );
}

function exportPdf(title, rows, filename) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(`HPCL SEMS - ${title}`, 14, 18);
  doc.setFontSize(9);
  const keys = Object.keys(rows[0] || { message: 'No records' }).slice(0, 6);
  let y = 30;
  rows.slice(0, 28).forEach((row, index) => {
    const line = keys.map((key) => `${key}: ${row[key] ?? ''}`).join(' | ');
    doc.text(`${index + 1}. ${line}`.slice(0, 110), 14, y);
    y += 8;
  });
  doc.save(`${filename}.pdf`);
}

function exportCsv(rows, filename) {
  const keys = Object.keys(rows[0] || {});
  const csv = [keys.join(','), ...rows.map((row) => keys.map((key) => `"${String(row[key] ?? '').replaceAll('"', '""')}"`).join(','))].join('\n');
  downloadBlob(csv, `${filename}.csv`, 'text/csv;charset=utf-8');
}

function exportXlsx(rows, filename) {
  const workbook = XLSX.utils.book_new();
  const sheet = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(workbook, sheet, 'Report');
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
