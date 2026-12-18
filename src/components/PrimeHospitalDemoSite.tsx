import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  Download,
  FileText,
  FlaskConical,
  LayoutGrid,
  Menu,
  MessageCircle,
  Pencil,
  Pill,
  Plus,
  Receipt,
  Settings,
  Stethoscope,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { STUDIO_IMAGES } from '../data/demos';

interface PrimeHospitalDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type ModuleKey =
  | 'patients'
  | 'appointments'
  | 'doctors'
  | 'staff'
  | 'prescriptions'
  | 'billing'
  | 'pharmacy'
  | 'lab';

type PageKey = 'dashboard' | ModuleKey | 'reports' | 'settings';

interface FieldSpec {
  key: string;
  label: string;
  type: 'text' | 'tel' | 'number' | 'date' | 'time' | 'select';
  required?: boolean;
  options?: string[];
}

interface HospitalSettings {
  name: string;
  phone: string;
  wa: string;
  address: string;
}

type RecordItem = Record<string, string | number> & { id: number; createdAt?: string };

interface HospitalDB {
  patients: RecordItem[];
  appointments: RecordItem[];
  doctors: RecordItem[];
  staff: RecordItem[];
  prescriptions: RecordItem[];
  billing: RecordItem[];
  pharmacy: RecordItem[];
  lab: RecordItem[];
  settings: HospitalSettings;
}

const DB_KEY = 'primeHospitalV3Data';
const TODAY = () => new Date().toISOString().slice(0, 10);

const INITIAL_SEED_DB: HospitalDB = {
  patients: [
    {
      id: 101,
      name: 'Rajesh Sharma',
      phone: '9837011223',
      age: 42,
      gender: 'Male',
      blood: 'B+',
      address: 'Vaishali Colony, Kashipur',
    },
    {
      id: 102,
      name: 'Anita Verma',
      phone: '9758044556',
      age: 29,
      gender: 'Female',
      blood: 'O+',
      address: 'Ramnagar Road, Kashipur',
    },
  ],
  appointments: [
    {
      id: 201,
      patient: 'Rajesh Sharma',
      phone: '9837011223',
      dept: 'Cardiology',
      doctor: 'Dr. Vikram Mehta',
      date: TODAY(),
      time: '10:30',
      status: 'Pending',
      notes: 'Routine BP & ECG check',
    },
    {
      id: 202,
      patient: 'Anita Verma',
      phone: '9758044556',
      dept: 'General Medicine',
      doctor: 'Dr. Neha Pant',
      date: TODAY(),
      time: '12:00',
      status: 'Approved',
      notes: 'Seasonal fever consultation',
    },
  ],
  doctors: [
    {
      id: 301,
      name: 'Dr. Vikram Mehta',
      speciality: 'MD Cardiology',
      department: 'Cardiology',
      timing: '10:00 AM - 2:00 PM',
      phone: '9811022334',
    },
    {
      id: 302,
      name: 'Dr. Neha Pant',
      speciality: 'MBBS, General Physician',
      department: 'General Medicine',
      timing: '9:00 AM - 4:00 PM',
      phone: '9811055667',
    },
  ],
  staff: [
    {
      id: 401,
      name: 'Suresh Bisht',
      role: 'Senior Nurse',
      phone: '9719001122',
      approval: 'Approved',
    },
    {
      id: 402,
      name: 'Kiran Joshi',
      role: 'Lab Technician',
      phone: '9719003344',
      approval: 'Pending',
    },
  ],
  prescriptions: [
    {
      id: 501,
      patient: 'Anita Verma',
      doctor: 'Dr. Neha Pant',
      medicine: 'Paracetamol 650mg',
      dosage: '1 Tab SOS after meal',
      duration: '5 Days',
      date: TODAY(),
      notes: 'Drink plenty of warm fluids',
    },
  ],
  billing: [
    {
      id: 601,
      invoice: 'INV-3001',
      patient: 'Anita Verma',
      description: 'OPD Consultation + CBC Test',
      amount: 950,
      date: TODAY(),
      payment: 'Paid',
    },
    {
      id: 602,
      invoice: 'INV-3002',
      patient: 'Rajesh Sharma',
      description: 'Cardiology Consultation + ECG',
      amount: 1400,
      date: TODAY(),
      payment: 'Unpaid',
    },
  ],
  pharmacy: [
    {
      id: 701,
      name: 'Paracetamol 650mg Strip',
      batch: 'PCM-26A',
      expiry: '2027-08-15',
      stock: 48,
      price: 35,
    },
    {
      id: 702,
      name: 'Azithromycin 500mg',
      batch: 'AZM-19C',
      expiry: '2027-03-10',
      stock: 4,
      price: 118,
    },
  ],
  lab: [
    {
      id: 801,
      patient: 'Rajesh Sharma',
      test: '12-Lead ECG & Lipid Profile',
      doctor: 'Dr. Vikram Mehta',
      date: TODAY(),
      result: 'Awaiting sample collection',
      status: 'Pending',
    },
  ],
  settings: {
    name: 'Prime Hospital',
    phone: '+91 92596 38078',
    wa: '919259638078',
    address: 'Sugar Factory Road, Kashipur, Uttarakhand 244713',
  },
};

const EMPTY_DB: HospitalDB = {
  patients: [],
  appointments: [],
  doctors: [],
  staff: [],
  prescriptions: [],
  billing: [],
  pharmacy: [],
  lab: [],
  settings: { name: 'Prime Hospital', phone: '', wa: '', address: '' },
};

const MODULE_FIELDS: Record<ModuleKey, FieldSpec[]> = {
  patients: [
    { key: 'name', label: 'Patient Name', type: 'text', required: true },
    { key: 'phone', label: 'Mobile Number', type: 'tel', required: true },
    { key: 'age', label: 'Age', type: 'number' },
    { key: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'] },
    {
      key: 'blood',
      label: 'Blood Group',
      type: 'select',
      options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    },
    { key: 'address', label: 'Address', type: 'text' },
  ],
  appointments: [
    { key: 'patient', label: 'Patient Name', type: 'text', required: true },
    { key: 'phone', label: 'Mobile Number', type: 'tel', required: true },
    {
      key: 'dept',
      label: 'Department',
      type: 'select',
      required: true,
      options: [
        'General Medicine',
        'Cardiology',
        'Orthopedics',
        'Pediatrics',
        'Neurology',
        'Dermatology',
        'Gynecology',
        'ENT',
        'Dental',
      ],
    },
    { key: 'doctor', label: 'Doctor Name', type: 'text' },
    { key: 'date', label: 'Appointment Date', type: 'date', required: true },
    { key: 'time', label: 'Appointment Time', type: 'time', required: true },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      required: true,
      options: ['Pending', 'Approved', 'Completed', 'Cancelled'],
    },
    { key: 'notes', label: 'Notes', type: 'text' },
  ],
  doctors: [
    { key: 'name', label: 'Doctor Name', type: 'text', required: true },
    { key: 'speciality', label: 'Specialization', type: 'text', required: true },
    { key: 'department', label: 'Department', type: 'text' },
    { key: 'timing', label: 'OPD Timing', type: 'text' },
    { key: 'phone', label: 'Phone', type: 'tel' },
  ],
  staff: [
    { key: 'name', label: 'Staff Name', type: 'text', required: true },
    { key: 'role', label: 'Designation / Role', type: 'text', required: true },
    { key: 'phone', label: 'Phone', type: 'tel' },
    {
      key: 'approval',
      label: 'Approval',
      type: 'select',
      required: true,
      options: ['Pending', 'Approved', 'Rejected'],
    },
  ],
  prescriptions: [
    { key: 'patient', label: 'Patient Name', type: 'text', required: true },
    { key: 'doctor', label: 'Doctor Name', type: 'text', required: true },
    { key: 'medicine', label: 'Medicine Name', type: 'text', required: true },
    { key: 'dosage', label: 'Dosage / Instructions', type: 'text', required: true },
    { key: 'duration', label: 'Duration', type: 'text' },
    { key: 'date', label: 'Prescription Date', type: 'date', required: true },
    { key: 'notes', label: 'Additional Notes', type: 'text' },
  ],
  billing: [
    { key: 'invoice', label: 'Invoice Number', type: 'text', required: true },
    { key: 'patient', label: 'Patient Name', type: 'text', required: true },
    { key: 'description', label: 'Bill Description', type: 'text', required: true },
    { key: 'amount', label: 'Amount (₹)', type: 'number', required: true },
    { key: 'date', label: 'Billing Date', type: 'date', required: true },
    {
      key: 'payment',
      label: 'Payment Status',
      type: 'select',
      required: true,
      options: ['Unpaid', 'Paid'],
    },
  ],
  pharmacy: [
    { key: 'name', label: 'Medicine Name', type: 'text', required: true },
    { key: 'batch', label: 'Batch Number', type: 'text' },
    { key: 'expiry', label: 'Expiry Date', type: 'date' },
    { key: 'stock', label: 'Stock Quantity', type: 'number', required: true },
    { key: 'price', label: 'Price per Unit (₹)', type: 'number', required: true },
  ],
  lab: [
    { key: 'patient', label: 'Patient Name', type: 'text', required: true },
    { key: 'test', label: 'Test Name', type: 'text', required: true },
    { key: 'doctor', label: 'Referred Doctor', type: 'text' },
    { key: 'date', label: 'Test Date', type: 'date', required: true },
    { key: 'result', label: 'Result / Notes', type: 'text' },
    {
      key: 'status',
      label: 'Test Status',
      type: 'select',
      required: true,
      options: ['Pending', 'In Progress', 'Completed'],
    },
  ],
};

const MODULE_COLUMNS: Record<ModuleKey, string[]> = {
  patients: ['name', 'phone', 'age', 'gender', 'blood'],
  appointments: ['patient', 'phone', 'dept', 'doctor', 'date', 'time', 'status'],
  doctors: ['name', 'speciality', 'department', 'timing', 'phone'],
  staff: ['name', 'role', 'phone', 'approval'],
  prescriptions: ['patient', 'doctor', 'medicine', 'dosage', 'duration', 'date'],
  billing: ['invoice', 'patient', 'description', 'amount', 'date', 'payment'],
  pharmacy: ['name', 'batch', 'expiry', 'stock', 'price'],
  lab: ['patient', 'test', 'doctor', 'date', 'result', 'status'],
};

const COLUMN_LABELS: Record<string, string> = {
  name: 'Name',
  phone: 'Phone',
  age: 'Age',
  gender: 'Gender',
  blood: 'Blood Group',
  patient: 'Patient',
  dept: 'Department',
  doctor: 'Doctor',
  date: 'Date',
  time: 'Time',
  status: 'Status',
  speciality: 'Speciality',
  department: 'Department',
  timing: 'Timing',
  role: 'Role',
  approval: 'Approval',
  medicine: 'Medicine',
  dosage: 'Dosage',
  duration: 'Duration',
  invoice: 'Invoice',
  description: 'Description',
  amount: 'Amount',
  payment: 'Payment',
  batch: 'Batch',
  expiry: 'Expiry',
  stock: 'Stock',
  price: 'Price',
  test: 'Test',
  result: 'Result',
};

function pillTone(value: string): string {
  if (['Approved', 'Completed', 'Paid', 'Available'].includes(value)) {
    return 'bg-emerald-100 text-emerald-800';
  }
  if (['Cancelled', 'Rejected', 'Unpaid'].includes(value)) {
    return 'bg-rose-100 text-rose-800';
  }
  if (value === 'Pending' || value === 'In Progress') {
    return 'bg-amber-100 text-amber-800';
  }
  return 'bg-indigo-100 text-indigo-800';
}

function money(val: unknown): string {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`;
}

export function PrimeHospitalDemoSite({ onSubmitToBot }: PrimeHospitalDemoSiteProps) {
  const [db, setDb] = useState<HospitalDB>(() => {
    try {
      const saved = localStorage.getItem(DB_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...EMPTY_DB,
          ...parsed,
          settings: { ...EMPTY_DB.settings, ...(parsed.settings || {}) },
        };
      }
    } catch {
      // fall back to seeded
    }
    return INITIAL_SEED_DB;
  });

  const [page, setPage] = useState<PageKey>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQueries, setSearchQueries] = useState<{ appointments: string; patients: string }>({
    appointments: '',
    patients: '',
  });
  const [modalState, setModalState] = useState<{
    open: boolean;
    module: ModuleKey;
    editingId: number | null;
    values: Record<string, string>;
  }>({
    open: false,
    module: 'appointments',
    editingId: null,
    values: {},
  });
  const [settingsDraft, setSettingsDraft] = useState<HospitalSettings>(db.settings);
  const [confirmResetStep, setConfirmResetStep] = useState(0);
  const [pendingDelete, setPendingDelete] = useState<{
    module: ModuleKey;
    id: number;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch {
      notify('Storage full. Export backup and clear old data.');
    }
  }, [db]);

  useEffect(() => {
    setSettingsDraft(db.settings);
  }, [db.settings]);

  function notify(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }

  function openForm(module: ModuleKey, record: RecordItem | null = null) {
    const initialValues: Record<string, string> = {};
    MODULE_FIELDS[module].forEach((f) => {
      if (record && record[f.key] != null) {
        initialValues[f.key] = String(record[f.key]);
      } else if (f.type === 'date') {
        initialValues[f.key] = TODAY();
      } else if (f.type === 'select' && f.key === 'status') {
        initialValues[f.key] = 'Pending';
      } else if (f.type === 'select' && f.key === 'payment') {
        initialValues[f.key] = 'Unpaid';
      } else if (f.type === 'select' && f.key === 'approval') {
        initialValues[f.key] = 'Pending';
      } else {
        initialValues[f.key] = '';
      }
    });

    setModalState({
      open: true,
      module,
      editingId: record ? record.id : null,
      values: initialValues,
    });
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    const { module, editingId, values } = modalState;

    if (values.phone && !/^[0-9+\-\s]{7,15}$/.test(values.phone)) {
      notify('Please enter a valid phone number');
      return;
    }
    if (module === 'billing' && Number(values.amount) < 0) {
      notify('Invalid amount');
      return;
    }
    if (module === 'pharmacy' && Number(values.stock) < 0) {
      notify('Invalid stock');
      return;
    }

    setDb((prev) => {
      const list = prev[module];
      if (editingId !== null) {
        return {
          ...prev,
          [module]: list.map((item) =>
            item.id === editingId ? { ...item, ...values, id: editingId } : item
          ),
        };
      }
      const newRecord: RecordItem = {
        ...values,
        id: Date.now() + Math.floor(Math.random() * 1000),
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        [module]: [newRecord, ...list],
      };
    });

    setModalState((prev) => ({ ...prev, open: false }));
    notify('Record saved successfully');
  }

  function confirmRemove(module: ModuleKey, recordId: number) {
    setDb((prev) => ({
      ...prev,
      [module]: prev[module].filter((item) => item.id !== recordId),
    }));
    setPendingDelete(null);
    notify('Record deleted');
  }

  function updateStatus(module: ModuleKey, recordId: number, key: string, value: string) {
    setDb((prev) => ({
      ...prev,
      [module]: prev[module].map((item) =>
        item.id === recordId ? { ...item, [key]: value } : item
      ),
    }));
    notify('Status updated');
  }

  function sendAppointmentWhatsApp(appt: RecordItem) {
    const number = db.settings.wa;
    if (!number) {
      notify('Add WhatsApp number in Settings first');
      return;
    }
    const message = `Hello ${appt.patient}, your appointment request at ${db.settings.name} is ${appt.status}. Department: ${appt.dept}. Date: ${appt.date}, Time: ${appt.time}. Please contact hospital for confirmation.`;
    onSubmitToBot(
      message,
      String(appt.patient || 'Patient'),
      `${appt.dept} · ${appt.status} (${appt.date})`
    );
    notify(`WhatsApp alert queued for ${appt.patient}`);
  }

  function exportCSV(module: ModuleKey) {
    const cols = MODULE_COLUMNS[module];
    const rows = [
      cols.map((k) => COLUMN_LABELS[k] || k),
      ...db[module].map((r) => cols.map((k) => r[k] ?? '')),
    ];
    const csv = rows
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');
    const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prime-hospital-${module}.csv`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify(`Exported ${module} CSV`);
  }

  function backupData() {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prime-hospital-backup-${TODAY()}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify('Backup downloaded');
  }

  function restoreData(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const keys: ModuleKey[] = [
          'patients',
          'appointments',
          'doctors',
          'staff',
          'prescriptions',
          'billing',
          'pharmacy',
          'lab',
        ];
        if (!parsed || !keys.every((k) => Array.isArray(parsed[k]))) {
          throw new Error('Invalid backup');
        }
        setDb({
          ...EMPTY_DB,
          ...parsed,
          settings: { ...EMPTY_DB.settings, ...(parsed.settings || {}) },
        });
        notify('Backup restored successfully');
      } catch {
        notify('Invalid backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function saveSettings() {
    setDb((prev) => ({
      ...prev,
      settings: {
        name: settingsDraft.name.trim() || 'Prime Hospital',
        phone: settingsDraft.phone.trim(),
        wa: settingsDraft.wa.replace(/\D/g, ''),
        address: settingsDraft.address.trim(),
      },
    }));
    notify('Hospital settings saved');
  }

  function handleResetAll() {
    if (confirmResetStep === 0) {
      setConfirmResetStep(1);
      return;
    }
    setDb(EMPTY_DB);
    setConfirmResetStep(0);
    notify('All local records erased');
  }

  const paidRevenue = db.billing
    .filter((b) => b.payment === 'Paid')
    .reduce((sum, b) => sum + Number(b.amount || 0), 0);
  const pendingApprovals = db.appointments.filter((a) => a.status === 'Pending').length;
  const completedAppointments = db.appointments.filter((a) => a.status === 'Completed').length;
  const unpaidBills = db.billing.filter((b) => b.payment === 'Unpaid').length;

  const navLinks: { id: PageKey; label: string; Icon: typeof LayoutGrid }[] = [
    { id: 'dashboard', label: 'Dashboard', Icon: LayoutGrid },
    { id: 'appointments', label: 'Appointments', Icon: Calendar },
    { id: 'patients', label: 'Patients', Icon: Users },
    { id: 'doctors', label: 'Doctors & OPD', Icon: Stethoscope },
    { id: 'staff', label: 'Staff', Icon: UserCheck },
    { id: 'prescriptions', label: 'Prescriptions', Icon: FileText },
    { id: 'billing', label: 'Billing', Icon: Receipt },
    { id: 'pharmacy', label: 'Pharmacy', Icon: Pill },
    { id: 'lab', label: 'Laboratory', Icon: FlaskConical },
    { id: 'reports', label: 'Reports', Icon: BarChart3 },
    { id: 'settings', label: 'Settings & Backup', Icon: Settings },
  ];

  function renderTableModule(
    module: ModuleKey,
    title: string,
    subtitle: string,
    addBtnLabel: string,
    searchable?: 'appointments' | 'patients'
  ) {
    const query = searchable ? searchQueries[searchable].toLowerCase() : '';
    const rows = db[module].filter((r) =>
      !query ? true : Object.values(r).join(' ').toLowerCase().includes(query)
    );
    const cols = MODULE_COLUMNS[module];

    return (
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-[#172554]">{title}</h1>
            <p className="text-xs text-slate-500">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => openForm(module)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{addBtnLabel}</span>
          </button>
        </div>

        {searchable && (
          <div className="mb-4 rounded-xl border border-slate-200 bg-white p-3">
            <input
              value={searchQueries[searchable]}
              onChange={(e) =>
                setSearchQueries((prev) => ({ ...prev, [searchable]: e.target.value }))
              }
              placeholder={
                searchable === 'appointments'
                  ? 'Search patient, phone or department...'
                  : 'Search patient...'
              }
              className="w-full max-w-xs rounded-lg border border-slate-300 px-3 py-2 text-xs text-[#172554] outline-none focus:border-blue-600"
            />
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600">
                  {cols.map((col) => (
                    <th key={col} className="px-3 py-2.5 whitespace-nowrap">
                      {COLUMN_LABELS[col] || col}
                    </th>
                  ))}
                  {['appointments', 'staff', 'billing', 'lab'].includes(module) && (
                    <th className="px-3 py-2.5 whitespace-nowrap">Quick Update</th>
                  )}
                  <th className="px-3 py-2.5 whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={cols.length + 2}
                      className="py-8 text-center text-xs text-slate-400"
                    >
                      No records found
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr key={r.id} className="border-b border-slate-100 text-xs text-[#172554]">
                      {cols.map((col) => {
                        const val = r[col];
                        if (['status', 'approval', 'payment'].includes(col)) {
                          return (
                            <td key={col} className="px-3 py-2.5 whitespace-nowrap">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${pillTone(
                                  String(val || 'Pending')
                                )}`}
                              >
                                {String(val || 'Pending')}
                              </span>
                            </td>
                          );
                        }
                        if (col === 'amount' || col === 'price') {
                          return (
                            <td key={col} className="px-3 py-2.5 font-semibold whitespace-nowrap">
                              {money(val)}
                            </td>
                          );
                        }
                        if (col === 'stock' && Number(val) <= 5) {
                          return (
                            <td
                              key={col}
                              className="px-3 py-2.5 font-bold text-red-600 whitespace-nowrap"
                            >
                              {String(val)} ⚠
                            </td>
                          );
                        }
                        return (
                          <td key={col} className="px-3 py-2.5 whitespace-nowrap">
                            {String(val ?? '—') || '—'}
                          </td>
                        );
                      })}

                      {module === 'appointments' && (
                        <td className="px-3 py-2.5">
                          <select
                            aria-label="Update appointment status"
                            value={String(r.status || 'Pending')}
                            onChange={(e) =>
                              updateStatus('appointments', r.id, 'status', e.target.value)
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold"
                          >
                            {['Pending', 'Approved', 'Completed', 'Cancelled'].map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      )}

                      {module === 'staff' && (
                        <td className="px-3 py-2.5">
                          <select
                            aria-label="Update staff approval"
                            value={String(r.approval || 'Pending')}
                            onChange={(e) =>
                              updateStatus('staff', r.id, 'approval', e.target.value)
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold"
                          >
                            {['Pending', 'Approved', 'Rejected'].map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      )}

                      {module === 'billing' && (
                        <td className="px-3 py-2.5">
                          <select
                            aria-label="Update payment status"
                            value={String(r.payment || 'Unpaid')}
                            onChange={(e) =>
                              updateStatus('billing', r.id, 'payment', e.target.value)
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold"
                          >
                            {['Unpaid', 'Paid'].map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      )}

                      {module === 'lab' && (
                        <td className="px-3 py-2.5">
                          <select
                            aria-label="Update lab test status"
                            value={String(r.status || 'Pending')}
                            onChange={(e) => updateStatus('lab', r.id, 'status', e.target.value)}
                            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold"
                          >
                            {['Pending', 'In Progress', 'Completed'].map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      )}

                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openForm(module, r)}
                            className="inline-flex items-center gap-1 rounded bg-blue-50 px-2 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-100"
                          >
                            <Pencil className="h-3 w-3" />
                            <span>Edit</span>
                          </button>

                          {pendingDelete?.module === module && pendingDelete.id === r.id ? (
                            <button
                              type="button"
                              onClick={() => confirmRemove(module, r.id)}
                              className="rounded bg-red-600 px-2 py-1 text-[11px] font-bold text-white"
                            >
                              Confirm?
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setPendingDelete({ module, id: r.id })}
                              className="inline-flex items-center gap-1 rounded bg-red-50 px-2 py-1 text-[11px] font-bold text-red-600 hover:bg-red-100"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Del</span>
                            </button>
                          )}

                          {module === 'appointments' && (
                            <button
                              type="button"
                              onClick={() => sendAppointmentWhatsApp(r)}
                              className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                            >
                              <MessageCircle className="h-3 w-3" />
                              <span>WA</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[680px] flex-col bg-[#f1f5f9] font-sans text-[#172554]">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 rounded-xl bg-[#07152b] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between bg-white px-4 shadow-xs">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="rounded-lg bg-[#07152b] p-2 text-white md:hidden"
            aria-label="Toggle ERP Sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#06b6d4] text-lg font-bold text-white">
            ✚
          </div>
          <div>
            <h2 className="text-sm font-bold leading-tight text-[#0f2c56]">{db.settings.name}</h2>
            <small className="text-[11px] text-slate-500">Smart Hospital ERP • V3.0</small>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
            ● LOCAL SYSTEM
          </span>
          <button
            type="button"
            onClick={() => setPage('settings')}
            className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
            aria-label="Hospital Settings"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Split Layout */}
      <div className="relative flex flex-1">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'fixed inset-y-14 left-0 z-30 block' : 'hidden md:block'
          } w-52 shrink-0 bg-[#07152b] px-2.5 py-3 text-white`}
        >
          <div className="border-b border-white/10 px-2.5 pb-2.5 text-xs font-bold tracking-wider text-blue-300">
            ✚ PRIME HOSPITAL
          </div>
          <nav className="mt-3 flex flex-col gap-1">
            {navLinks.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setPage(id);
                  setSidebarOpen(false);
                }}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  page === id
                    ? 'bg-[#1d4ed8] font-bold text-white'
                    : 'text-[#bdcbe0] hover:bg-[#1d4ed8]/60 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Panel */}
        <main className="min-w-0 flex-1 p-4 md:p-5">
          {/* DASHBOARD */}
          {page === 'dashboard' && (
            <div>
              {/* Official Prime Hospital Banner */}
              <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-0 shadow-xs">
                <img
                  src={STUDIO_IMAGES.primeHospitalBanner}
                  alt="Prime Hospital — Compassion Today, Healthier Tomorrow"
                  loading="lazy"
                  decoding="async"
                  className="m-0 block h-auto w-full max-w-full p-0"
                />
              </div>

              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h1 className="text-xl font-bold text-[#172554]">Hospital Dashboard</h1>
                  <p className="text-xs text-slate-500">Hospital management overview</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                  {new Date().toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>

              {/* 8 KPI Tiles */}
              <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { emoji: '👥', val: db.patients.length, label: 'Total Patients' },
                  { emoji: '📅', val: db.appointments.length, label: 'Appointments' },
                  { emoji: '🩺', val: db.doctors.length, label: 'Doctors' },
                  { emoji: '⏳', val: pendingApprovals, label: 'Pending Approvals' },
                  { emoji: '💰', val: money(paidRevenue), label: 'Paid Bills' },
                  { emoji: '💊', val: db.pharmacy.length, label: 'Medicine Items' },
                  { emoji: '🔬', val: db.lab.length, label: 'Lab Tests' },
                  { emoji: '👨‍⚕️', val: db.staff.length, label: 'Staff Members' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs"
                  >
                    <div className="text-lg">{stat.emoji}</div>
                    <strong className="mt-1.5 block text-xl font-bold text-[#172554]">
                      {stat.val}
                    </strong>
                    <small className="text-[11px] text-slate-500">{stat.label}</small>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold text-[#172554]">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {[
                    {
                      module: 'appointments' as ModuleKey,
                      title: '➕ New Appointment',
                      sub: 'Register patient visit',
                    },
                    {
                      module: 'patients' as ModuleKey,
                      title: '➕ New Patient',
                      sub: 'Patient registration',
                    },
                    {
                      module: 'prescriptions' as ModuleKey,
                      title: '💊 Prescription',
                      sub: 'Record doctor prescription',
                    },
                    {
                      module: 'billing' as ModuleKey,
                      title: '🧾 Create Bill',
                      sub: 'Patient billing',
                    },
                    {
                      module: 'lab' as ModuleKey,
                      title: '🔬 Lab Request',
                      sub: 'Laboratory test record',
                    },
                    {
                      module: 'pharmacy' as ModuleKey,
                      title: '📦 Add Medicine',
                      sub: 'Manage inventory',
                    },
                  ].map((qa) => (
                    <button
                      key={qa.title}
                      type="button"
                      onClick={() => openForm(qa.module)}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition-colors hover:border-blue-400 hover:bg-blue-50/50"
                    >
                      <b className="block text-xs text-[#172554]">{qa.title}</b>
                      <small className="text-[11px] text-slate-500">{qa.sub}</small>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Appointments */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold text-[#172554]">Recent Appointments</h3>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-600">
                        <th className="px-3 py-2">Patient</th>
                        <th className="px-3 py-2">Department</th>
                        <th className="px-3 py-2">Date</th>
                        <th className="px-3 py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.appointments.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="py-6 text-center text-slate-400">
                            No appointments yet
                          </td>
                        </tr>
                      ) : (
                        db.appointments.slice(0, 5).map((a) => (
                          <tr key={a.id} className="border-b border-slate-100">
                            <td className="px-3 py-2 font-medium">{a.patient}</td>
                            <td className="px-3 py-2">{a.dept}</td>
                            <td className="px-3 py-2">{a.date}</td>
                            <td className="px-3 py-2">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${pillTone(
                                  String(a.status || 'Pending')
                                )}`}
                              >
                                {a.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {page === 'appointments' &&
            renderTableModule(
              'appointments',
              'Appointments',
              'Booking and appointment status',
              'New Booking',
              'appointments'
            )}

          {page === 'patients' &&
            renderTableModule(
              'patients',
              'Patient Management',
              'Patient registration and records',
              'Add Patient',
              'patients'
            )}

          {page === 'doctors' &&
            renderTableModule('doctors', 'Doctors & OPD', 'Doctor profiles and schedules', 'Add Doctor')}

          {page === 'staff' &&
            renderTableModule('staff', 'Staff Management', 'Staff records and approval', 'Add Staff')}

          {page === 'prescriptions' &&
            renderTableModule(
              'prescriptions',
              'Prescriptions',
              'Doctor-authorized prescription records',
              'New Prescription'
            )}

          {page === 'billing' &&
            renderTableModule(
              'billing',
              'Billing & Payments',
              'Hospital invoice management',
              'Create Bill'
            )}

          {page === 'pharmacy' &&
            renderTableModule(
              'pharmacy',
              'Pharmacy Inventory',
              'Medicine stock management',
              'Add Medicine'
            )}

          {page === 'lab' &&
            renderTableModule(
              'lab',
              'Laboratory',
              'Lab test requests and reports',
              'New Lab Request'
            )}

          {/* REPORTS */}
          {page === 'reports' && (
            <div>
              <div className="mb-4">
                <h1 className="text-xl font-bold text-[#172554]">Reports & Analytics</h1>
                <p className="text-xs text-slate-500">Local records summary</p>
              </div>
              <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <strong className="block text-xl font-bold">{db.appointments.length}</strong>
                  <small className="text-xs text-slate-500">Total Appointments</small>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <strong className="block text-xl font-bold">{completedAppointments}</strong>
                  <small className="text-xs text-slate-500">Completed</small>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <strong className="block text-xl font-bold">{money(paidRevenue)}</strong>
                  <small className="text-xs text-slate-500">Paid Revenue</small>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <strong className="block text-xl font-bold">{unpaidBills}</strong>
                  <small className="text-xs text-slate-500">Unpaid Bills</small>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-sm font-bold">Export Data</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Download individual reports as CSV files.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => exportCSV('appointments')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Appointments CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportCSV('patients')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Patients CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportCSV('billing')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#ea580c] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Billing CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportCSV('pharmacy')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#07152b] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Pharmacy CSV</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {page === 'settings' && (
            <div className="space-y-4">
              <div>
                <h1 className="text-xl font-bold text-[#172554]">Settings & Backup</h1>
                <p className="text-xs text-slate-500">Hospital profile and local data controls</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold">Hospital Information</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-bold text-slate-600">
                    Hospital Name
                    <input
                      value={settingsDraft.name}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, name: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-normal"
                    />
                  </label>
                  <label className="text-xs font-bold text-slate-600">
                    Hospital Phone
                    <input
                      value={settingsDraft.phone}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, phone: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-normal"
                    />
                  </label>
                  <label className="text-xs font-bold text-slate-600">
                    WhatsApp Number with country code
                    <input
                      value={settingsDraft.wa}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, wa: e.target.value })}
                      placeholder="91XXXXXXXXXX"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-normal"
                    />
                  </label>
                  <label className="text-xs font-bold text-slate-600">
                    Hospital Address
                    <input
                      value={settingsDraft.address}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, address: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-normal"
                    />
                  </label>
                </div>
                <button
                  type="button"
                  onClick={saveSettings}
                  className="mt-3 rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-bold text-white"
                >
                  Save Settings
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-sm font-bold">Data Backup & Restore</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Export all local records into a JSON backup file.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={backupData}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Backup</span>
                  </button>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Restore Backup</span>
                    <input
                      type="file"
                      accept=".json,application/json"
                      hidden
                      onChange={restoreData}
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-xl border border-rose-200 bg-white p-4">
                <div className="flex items-center gap-2 text-rose-700">
                  <AlertTriangle className="h-4 w-4" />
                  <h3 className="text-sm font-bold">Danger Zone</h3>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Permanently erase all records stored in this browser.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    {confirmResetStep === 1 ? 'Click Again to Confirm Reset' : 'Reset All Data'}
                  </button>
                  {confirmResetStep === 1 && (
                    <button
                      type="button"
                      onClick={() => setConfirmResetStep(0)}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500">
                <p className="font-bold text-slate-700">System Information</p>
                <p className="mt-1">Prime Hospital V3.0 • LocalStorage Database • Single Device</p>
                <p className="mt-0.5">
                  This prototype is not a certified hospital information system.
                </p>
              </div>
            </div>
          )}

          <footer className="mt-6 pb-2 text-center text-[11px] text-slate-400">
            Prime Hospital Smart Care ERP V3 • Local Demo System
          </footer>
        </main>
      </div>

      {/* Add / Edit Record Modal */}
      {modalState.open && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalState((prev) => ({ ...prev, open: false }));
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07152b]/70 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold capitalize text-[#172554]">
                {modalState.editingId !== null ? 'Edit ' : 'Add '}
                {modalState.module}
              </h2>
              <button
                type="button"
                onClick={() => setModalState((prev) => ({ ...prev, open: false }))}
                className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3">
              {MODULE_FIELDS[modalState.module].map((field) => (
                <label key={field.key} className="block text-xs font-bold text-slate-600">
                  {field.label}
                  {field.required ? ' *' : ''}
                  {field.type === 'select' ? (
                    <select
                      required={field.required}
                      value={modalState.values[field.key] || ''}
                      onChange={(e) =>
                        setModalState((prev) => ({
                          ...prev,
                          values: { ...prev.values, [field.key]: e.target.value },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-normal text-[#172554] outline-none focus:border-blue-600"
                    >
                      <option value="">Select</option>
                      {(field.options || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      required={field.required}
                      value={modalState.values[field.key] || ''}
                      onChange={(e) =>
                        setModalState((prev) => ({
                          ...prev,
                          values: { ...prev.values, [field.key]: e.target.value },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-normal text-[#172554] outline-none focus:border-blue-600"
                    />
                  )}
                </label>
              ))}
              <button
                type="submit"
                className="mt-2 w-full rounded-lg bg-[#2563eb] py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                {modalState.editingId !== null ? 'Update Record' : 'Save Record'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
