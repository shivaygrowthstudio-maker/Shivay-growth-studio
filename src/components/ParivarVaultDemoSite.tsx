import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Lock,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

interface ParivarVaultDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type DocCategory = 'warranty' | 'insurance' | 'medical' | 'bill';
type MemberId = 'shared_household' | 'rajesh' | 'sunita' | 'aarav';
type SortMode = 'expiry_asc' | 'recent' | 'amount_desc';

interface ShareLinkInfo {
  url: string;
  expiresLabel: string;
}

interface VaultDocument {
  id: string;
  title: string;
  category: DocCategory;
  vendor: string;
  documentNumber: string;
  issueDate: string | null;
  expiryDate: string | null;
  amountInr: number | null;
  assignedMember: MemberId;
  visibility: 'shared' | 'private';
  extractionStatus: 'confirmed' | 'needs_review';
  expiryConfidence: number;
  channels: ('push' | 'whatsapp' | 'email')[];
  summaryBullets: string[];
  notes: string;
  shareLink: ShareLinkInfo | null;
}

const STORAGE_KEY = 'parivar_vault_documents_v1';
const TODAY_STR = '2026-12-13';

const FAMILY_MEMBERS: { id: 'all' | MemberId; label: string }[] = [
  { id: 'all', label: 'All Members' },
  { id: 'shared_household', label: 'Shared / Household' },
  { id: 'rajesh', label: 'Rajesh (Papa)' },
  { id: 'sunita', label: 'Sunita (Mom)' },
  { id: 'aarav', label: 'Aarav (Self)' },
];

const CATEGORIES: { id: 'all' | DocCategory; label: string }[] = [
  { id: 'all', label: 'All Files' },
  { id: 'warranty', label: 'Warranty' },
  { id: 'insurance', label: 'Insurance' },
  { id: 'medical', label: 'Medical' },
  { id: 'bill', label: 'Bills & Tax' },
];

interface PresetData {
  fileSizeLabel: string;
  title: string;
  category: DocCategory;
  vendor: string;
  documentNumber: string;
  issueDate: string;
  expiryDate: string;
  amountInr: number | string;
  assignedMember: MemberId;
  visibility: 'shared' | 'private';
  expiryConfidence: number;
  uncertainExpiry: boolean;
  summaryBullets: string[];
  notes: string;
}

const SAMPLE_PRESETS: Record<'sony_tv' | 'car_insurance' | 'mom_thyroid', PresetData> = {
  sony_tv: {
    fileSizeLabel: 'JPG • 1.8 MB',
    title: 'Sony Bravia 55" 4K Google TV',
    category: 'warranty',
    vendor: 'Vijay Sales',
    documentNumber: 'VS-DEL-2026-44910',
    issueDate: '2026-12-12',
    expiryDate: '2027-12-12',
    amountInr: 64990,
    assignedMember: 'shared_household',
    visibility: 'shared',
    expiryConfidence: 72,
    uncertainExpiry: true,
    summaryBullets: [
      '12-month standard Sony India manufacturer warranty from invoice date.',
      'Serial number recorded on tax invoice; valid across authorized service centres.',
    ],
    notes: 'Wall-mounted in living room; extended warranty offer valid for 30 days.',
  },
  car_insurance: {
    fileSizeLabel: 'PDF • 640 KB',
    title: 'Honda City Comprehensive Car Insurance',
    category: 'insurance',
    vendor: 'HDFC ERGO General Insurance',
    documentNumber: '2311-2049-8812-00',
    issueDate: '2026-12-10',
    expiryDate: '2027-12-09',
    amountInr: 14250,
    assignedMember: 'rajesh',
    visibility: 'shared',
    expiryConfidence: 96,
    uncertainExpiry: false,
    summaryBullets: [
      'Zero-depreciation + engine protect cover for DL-8C-AB-4921.',
      'Cashless garage network enabled; 24x7 roadside assistance included.',
    ],
    notes: 'NCB 35% applied; renew at least 3 days before expiry to avoid inspection.',
  },
  mom_thyroid: {
    fileSizeLabel: 'PDF • 420 KB',
    title: 'Thyroid Profile (T3, T4, TSH) & HbA1c Report',
    category: 'medical',
    vendor: 'Dr Lal PathLabs',
    documentNumber: 'LPL-9928410',
    issueDate: '2026-12-11',
    expiryDate: '2027-03-11',
    amountInr: 1450,
    assignedMember: 'sunita',
    visibility: 'shared',
    expiryConfidence: 68,
    uncertainExpiry: true,
    summaryBullets: [
      'TSH within normal reference range (3.12 uIU/mL); HbA1c at 5.8%.',
      'Doctor recommended routine repeat checkup after 90 days.',
    ],
    notes: 'Show comparison report during next endocrinologist visit.',
  },
};

const DEFAULT_DOCUMENTS: VaultDocument[] = [
  {
    id: 'doc-101',
    title: 'Honda City PUC Certificate (DL-8C-AB-4921)',
    category: 'insurance',
    vendor: 'Delhi Transport Dept Authorised Centre',
    documentNumber: 'PUC-DL-0948271',
    issueDate: '2026-06-22',
    expiryDate: '2026-12-21',
    amountInr: 100,
    assignedMember: 'rajesh',
    visibility: 'shared',
    extractionStatus: 'confirmed',
    expiryConfidence: 98,
    channels: ['push', 'whatsapp'],
    summaryBullets: [
      '6-month BS-VI petrol emission validity certificate.',
      'Mandatory to carry digital or physical copy to avoid ₹10,000 challan.',
    ],
    notes: 'Nearest PUC booth at Sector 18 IndianOil pump.',
    shareLink: null,
  },
  {
    id: 'doc-102',
    title: 'Star Health Family Health Optima Policy',
    category: 'insurance',
    vendor: 'Star Health & Allied Insurance',
    documentNumber: 'P/161114/01/2026/008912',
    issueDate: '2026-01-08',
    expiryDate: '2027-01-07',
    amountInr: 28450,
    assignedMember: 'shared_household',
    visibility: 'shared',
    extractionStatus: 'confirmed',
    expiryConfidence: 97,
    channels: ['push', 'whatsapp', 'email'],
    summaryBullets: [
      '₹10,00,000 family floater cover for Rajesh, Sunita & Aarav.',
      'Cashless hospitalisation at Max, Fortis & Apollo network hospitals.',
    ],
    notes: 'TPA Helpline: 1800-425-2255. Keep e-card handy during hospital admission.',
    shareLink: null,
  },
  {
    id: 'doc-103',
    title: 'Samsung 324L Convertible Double Door Fridge',
    category: 'warranty',
    vendor: 'Croma Electronics',
    documentNumber: 'CRM-INV-2026-7731',
    issueDate: '2026-05-15',
    expiryDate: '2027-05-15',
    amountInr: 36990,
    assignedMember: 'shared_household',
    visibility: 'shared',
    extractionStatus: 'confirmed',
    expiryConfidence: 94,
    channels: ['push', 'whatsapp'],
    summaryBullets: [
      '1-year comprehensive warranty + 10-year digital inverter compressor warranty.',
      'Tax invoice required for free home visit during comprehensive period.',
    ],
    notes: 'Model RT34C4523S8; serial sticker pasted on inside right wall.',
    shareLink: null,
  },
  {
    id: 'doc-104',
    title: 'Papa — Complete Lipid Profile & ECG Report',
    category: 'medical',
    vendor: 'Apollo Diagnostics',
    documentNumber: 'APL-DX-55419',
    issueDate: '2026-10-18',
    expiryDate: '2027-04-18',
    amountInr: 2200,
    assignedMember: 'rajesh',
    visibility: 'shared',
    extractionStatus: 'confirmed',
    expiryConfidence: 91,
    channels: ['push', 'whatsapp'],
    summaryBullets: [
      'LDL Cholesterol 108 mg/dL; normal sinus rhythm on resting ECG.',
      '6-month follow-up review scheduled with Dr. Mehta.',
    ],
    notes: 'Morning fasting sample taken; continue daily 5mg statin as prescribed.',
    shareLink: null,
  },
  {
    id: 'doc-105',
    title: 'LG 1.5 Ton 5-Star Dual Inverter Split AC',
    category: 'warranty',
    vendor: 'Reliance Digital',
    documentNumber: 'RD-2026-19048',
    issueDate: '2026-03-10',
    expiryDate: '2027-03-10',
    amountInr: 44500,
    assignedMember: 'shared_household',
    visibility: 'shared',
    extractionStatus: 'needs_review',
    expiryConfidence: 74,
    channels: ['push', 'whatsapp'],
    summaryBullets: [
      '1-year comprehensive + 5-year PCB warranty from installation date.',
      'Includes 2 complimentary wet-jet services within first 12 months.',
    ],
    notes: 'Master bedroom AC; verify installation slip date.',
    shareLink: null,
  },
  {
    id: 'doc-106',
    title: 'FY 2025-26 ELSS Tax Saver & PPF Statement',
    category: 'bill',
    vendor: 'Zerodha Coin / SBI',
    documentNumber: '80C-FY26-AARAV',
    issueDate: '2026-03-28',
    expiryDate: null,
    amountInr: 150000,
    assignedMember: 'aarav',
    visibility: 'private',
    extractionStatus: 'confirmed',
    expiryConfidence: 99,
    channels: ['email'],
    summaryBullets: [
      'Section 80C investment proof consolidated for ITR filing.',
      'Private document visible only to Aarav.',
    ],
    notes: 'Keep ready for CA verification in July.',
    shareLink: null,
  },
];

function parseISODate(dateStr: string | null): Date | null {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(Date.UTC(y, m - 1, d));
}

function daysUntil(expiryStr: string | null): number | null {
  const target = parseISODate(expiryStr);
  const today = parseISODate(TODAY_STR);
  if (!target || !today) return null;
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDisplayDate(dateStr: string | null): string {
  const dt = parseISODate(dateStr);
  if (!dt) return 'No expiry';
  return dt.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function formatINR(amount: number | string | null | undefined): string {
  if (amount === null || amount === undefined || amount === '' || Number.isNaN(Number(amount))) {
    return '—';
  }
  return `₹${Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

function subtractDaysISO(dateStr: string, days: number): string | null {
  const dt = parseISODate(dateStr);
  if (!dt) return null;
  dt.setUTCDate(dt.getUTCDate() - days);
  return dt.toISOString().slice(0, 10);
}

function addMonthsISO(dateStr: string, months: number): string {
  const dt = parseISODate(dateStr) || parseISODate(TODAY_STR)!;
  dt.setUTCMonth(dt.getUTCMonth() + months);
  return dt.toISOString().slice(0, 10);
}

function getMemberLabel(memberId: MemberId): string {
  return FAMILY_MEMBERS.find((m) => m.id === memberId)?.label || 'Shared / Household';
}

function getCategoryMeta(cat: DocCategory) {
  const map: Record<DocCategory, { label: string; badgeClass: string }> = {
    warranty: { label: 'Warranty', badgeClass: 'bg-blue-50 text-blue-700 border-blue-200' },
    insurance: { label: 'Insurance', badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    medical: { label: 'Medical', badgeClass: 'bg-rose-50 text-rose-700 border-rose-200' },
    bill: { label: 'Bill / Tax', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200' },
  };
  return map[cat] || map.bill;
}

function computeUpcomingReminders(doc: VaultDocument) {
  if (!doc.expiryDate) return [];
  return [30, 7, 1]
    .map((leadDays) => {
      const sendDate = subtractDaysISO(doc.expiryDate!, leadDays);
      const fromToday = daysUntil(sendDate);
      if (sendDate && fromToday !== null && fromToday >= 0) {
        return {
          leadDays,
          sendDate,
          formattedDate: formatDisplayDate(sendDate),
          timeIST: '09:30 AM IST',
        };
      }
      return null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
}

export function ParivarVaultDemoSite({ onSubmitToBot }: ParivarVaultDemoSiteProps) {
  const [documents, setDocuments] = useState<VaultDocument[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fall back to default
    }
    return DEFAULT_DOCUMENTS;
  });

  const [selectedMember, setSelectedMember] = useState<'all' | MemberId>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | DocCategory>('all');
  const [privateOnly, setPrivateOnly] = useState(false);
  const [expiringOnly, setExpiringOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('expiry_asc');

  const [detailDocId, setDetailDocId] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addStep, setAddStep] = useState<'upload' | 'scanning' | 'confirm'>('upload');
  const [editingDocId, setEditingDocId] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    fileSizeLabel: 'PDF • 1.2 MB',
    title: '',
    category: 'warranty' as DocCategory,
    vendor: '',
    documentNumber: '',
    amountInr: '',
    issueDate: '',
    expiryDate: '',
    assignedMember: 'shared_household' as MemberId,
    visibility: 'shared' as 'shared' | 'private',
    chanPush: true,
    chanWhatsapp: true,
    chanEmail: false,
    notes: '',
    expiryConfidence: 96,
    uncertainExpiry: false,
    summaryBullets: [] as string[],
  });

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
    } catch {
      // ignore storage errors
    }
  }, [documents]);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }

  const stats = useMemo(() => {
    const total = documents.length;
    const sharedCount = documents.filter((d) => d.visibility === 'shared').length;
    let expiringCount = 0;
    let activeWarranties = 0;
    let coveredValue = 0;
    let reminderCount = 0;

    for (const doc of documents) {
      const d = daysUntil(doc.expiryDate);
      if (d !== null && d >= 0 && d <= 30) expiringCount++;
      if (doc.category === 'warranty' && (d === null || d >= 0)) {
        activeWarranties++;
        coveredValue += Number(doc.amountInr) || 0;
      }
      reminderCount += computeUpcomingReminders(doc).length;
    }

    return { total, sharedCount, expiringCount, activeWarranties, coveredValue, reminderCount };
  }, [documents]);

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return documents
      .filter((doc) => {
        if (privateOnly && doc.visibility !== 'private') return false;
        if (selectedMember !== 'all' && doc.assignedMember !== selectedMember) return false;
        if (selectedCategory !== 'all' && doc.category !== selectedCategory) return false;
        if (expiringOnly) {
          const d = daysUntil(doc.expiryDate);
          if (d === null || d < 0 || d > 30) return false;
        }
        if (q) {
          const hay = [
            doc.title,
            doc.vendor,
            doc.documentNumber,
            getMemberLabel(doc.assignedMember),
            doc.notes || '',
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'amount_desc') {
          return (Number(b.amountInr) || 0) - (Number(a.amountInr) || 0);
        }
        if (sortBy === 'recent') {
          return b.id.localeCompare(a.id);
        }
        const da = daysUntil(a.expiryDate);
        const db = daysUntil(b.expiryDate);
        if (da === null && db === null) return 0;
        if (da === null) return 1;
        if (db === null) return -1;
        return da - db;
      });
  }, [documents, privateOnly, selectedMember, selectedCategory, expiringOnly, searchQuery, sortBy]);

  const activeDetailDoc = useMemo(
    () => documents.find((d) => d.id === detailDocId) || null,
    [documents, detailDocId]
  );

  function openAddModal() {
    setEditingDocId(null);
    setAddStep('upload');
    setAddModalOpen(true);
  }

  function openEditModal(doc: VaultDocument) {
    setEditingDocId(doc.id);
    setFormState({
      fileSizeLabel: 'VAULT • ENCRYPTED',
      title: doc.title,
      category: doc.category,
      vendor: doc.vendor,
      documentNumber: doc.documentNumber,
      amountInr: doc.amountInr !== null ? String(doc.amountInr) : '',
      issueDate: doc.issueDate || '',
      expiryDate: doc.expiryDate || '',
      assignedMember: doc.assignedMember,
      visibility: doc.visibility,
      chanPush: doc.channels.includes('push'),
      chanWhatsapp: doc.channels.includes('whatsapp'),
      chanEmail: doc.channels.includes('email'),
      notes: doc.notes || '',
      expiryConfidence: doc.expiryConfidence || 88,
      uncertainExpiry: doc.extractionStatus === 'needs_review',
      summaryBullets: doc.summaryBullets.length
        ? doc.summaryBullets
        : ['Verified household vault record.'],
    });
    setAddStep('confirm');
    setAddModalOpen(true);
  }

  function runSimulatedOCR(preset: PresetData) {
    setAddStep('scanning');
    window.setTimeout(() => {
      setFormState({
        fileSizeLabel: preset.fileSizeLabel,
        title: preset.title,
        category: preset.category,
        vendor: preset.vendor,
        documentNumber: preset.documentNumber,
        amountInr: preset.amountInr !== '' ? String(preset.amountInr) : '',
        issueDate: preset.issueDate,
        expiryDate: preset.expiryDate,
        assignedMember: preset.assignedMember,
        visibility: preset.visibility,
        chanPush: true,
        chanWhatsapp: true,
        chanEmail: false,
        notes: preset.notes,
        expiryConfidence: preset.expiryConfidence,
        uncertainExpiry: preset.uncertainExpiry,
        summaryBullets: preset.summaryBullets,
      });
      setAddStep('confirm');
    }, 550);
  }

  function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const cleanTitle = file.name
      .replace(/\.[^/.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());
    const sizeKB = Math.max(120, Math.round(file.size / 1024));
    const ext = (file.name.split('.').pop() || 'PDF').toUpperCase();

    runSimulatedOCR({
      fileSizeLabel: `${ext} • ${sizeKB} KB`,
      title: cleanTitle || 'New Household Receipt',
      category: 'warranty',
      vendor: 'Detected Merchant',
      documentNumber: `INV-${Math.floor(100000 + Math.random() * 900000)}`,
      issueDate: TODAY_STR,
      expiryDate: addMonthsISO(TODAY_STR, 12),
      amountInr: '',
      assignedMember: 'shared_household',
      visibility: 'shared',
      expiryConfidence: 69,
      uncertainExpiry: true,
      summaryBullets: [
        'Extracted purchase date from uploaded file; please verify warranty expiry.',
        'Encrypted copy saved to Sharma Family Vault.',
      ],
      notes: '',
    });
    e.target.value = '';
  }

  function applyWarrantyMonths(months: number) {
    const base = formState.issueDate || TODAY_STR;
    setFormState((prev) => ({
      ...prev,
      expiryDate: addMonthsISO(base, months),
      uncertainExpiry: false,
      expiryConfidence: 100,
    }));
  }

  function handleSaveConfirmed(e: FormEvent) {
    e.preventDefault();
    if (!formState.title.trim()) return;

    const channels: ('push' | 'whatsapp' | 'email')[] = [];
    if (formState.chanPush) channels.push('push');
    if (formState.chanWhatsapp) channels.push('whatsapp');
    if (formState.chanEmail) channels.push('email');

    const amountNum = formState.amountInr !== '' ? Number(formState.amountInr) : null;

    if (editingDocId) {
      setDocuments((prev) =>
        prev.map((d) =>
          d.id === editingDocId
            ? {
                ...d,
                title: formState.title.trim(),
                category: formState.category,
                vendor: formState.vendor.trim(),
                documentNumber: formState.documentNumber.trim(),
                amountInr: amountNum,
                issueDate: formState.issueDate || null,
                expiryDate: formState.expiryDate || null,
                assignedMember: formState.assignedMember,
                visibility: formState.visibility,
                notes: formState.notes.trim(),
                channels,
                extractionStatus: 'confirmed',
                expiryConfidence: 100,
              }
            : d
        )
      );
      showToast(`Updated "${formState.title.trim()}" and synced reminders.`);
    } else {
      const newDoc: VaultDocument = {
        id: `doc-${Date.now()}`,
        title: formState.title.trim(),
        category: formState.category,
        vendor: formState.vendor.trim(),
        documentNumber: formState.documentNumber.trim(),
        issueDate: formState.issueDate || null,
        expiryDate: formState.expiryDate || null,
        amountInr: amountNum,
        assignedMember: formState.assignedMember,
        visibility: formState.visibility,
        extractionStatus: 'confirmed',
        expiryConfidence: 100,
        channels,
        summaryBullets: formState.summaryBullets.length
          ? formState.summaryBullets
          : ['Confirmed and saved in Sharma Family Vault.'],
        notes: formState.notes.trim(),
        shareLink: null,
      };
      setDocuments((prev) => [newDoc, ...prev]);
      const remCount = computeUpcomingReminders(newDoc).length;
      showToast(
        remCount > 0
          ? `Saved "${newDoc.title}" + scheduled ${remCount} reminders (9:30 AM IST).`
          : `Saved "${newDoc.title}" to Sharma Family Vault.`
      );
      if (channels.includes('whatsapp')) {
        onSubmitToBot(
          `ParivarVault Reminder Active:\nDocument: ${newDoc.title}\nVendor: ${newDoc.vendor}\nValid Till: ${formatDisplayDate(
            newDoc.expiryDate
          )}\nAlerts: 30d / 7d / 1d at 09:30 AM IST`,
          getMemberLabel(newDoc.assignedMember),
          `${newDoc.title} (${remCount} reminders)`
        );
      }
    }

    setAddModalOpen(false);
  }

  function generateShareLink(docId: string) {
    const token =
      Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 6);
    const link: ShareLinkInfo = {
      url: `https://parivarvault.in/s/${token}`,
      expiresLabel: '14 Dec 2026, 01:23 PM IST',
    };
    setDocuments((prev) => prev.map((d) => (d.id === docId ? { ...d, shareLink: link } : d)));
    showToast('24-hour encrypted share link generated.');
  }

  function revokeShareLink(docId: string) {
    setDocuments((prev) => prev.map((d) => (d.id === docId ? { ...d, shareLink: null } : d)));
    showToast('Share link revoked immediately.');
  }

  async function copyShareLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      showToast('Share link copied to clipboard.');
    } catch {
      showToast('Share link ready to copy.');
    }
  }

  function deleteDocument(docId: string) {
    const target = documents.find((d) => d.id === docId);
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
    setDetailDocId(null);
    showToast(`Deleted "${target?.title || 'document'}" and cancelled pending reminders.`);
  }

  function renderExpiryPill(expiryDate: string | null) {
    const days = daysUntil(expiryDate);
    if (days === null) {
      return (
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
          No Expiry
        </span>
      );
    }
    if (days < 0) {
      return (
        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-800">
          Expired {Math.abs(days)}d ago
        </span>
      );
    }
    if (days <= 10) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
          {days === 0 ? 'Expires Today' : `${days}d left`}
        </span>
      );
    }
    if (days <= 30) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          {days}d left
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {days}d left
      </span>
    );
  }

  return (
    <div className="relative min-h-[680px] bg-slate-50 font-sans text-slate-900">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl">
          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-xs">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-sm font-bold text-slate-900 sm:text-base">
                    Sharma Family Vault
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />4 Members
                  </span>
                </div>
                <p className="hidden text-[11px] text-slate-500 sm:block">
                  Encrypted household bills, warranties, insurance &amp; medical files
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPrivateOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  privateOnly
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Lock className={`h-3.5 w-3.5 ${privateOnly ? 'text-amber-300' : 'text-slate-500'}`} />
                <span>Private to Me</span>
              </button>

              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Document</span>
              </button>
            </div>
          </div>

          {/* Member Filter Row */}
          <div className="mt-3 flex items-center justify-between gap-3 overflow-x-auto pb-0.5">
            <div className="flex items-center gap-1.5">
              {FAMILY_MEMBERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMember(m.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap transition ${
                    selectedMember === m.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setDocuments(DEFAULT_DOCUMENTS);
                setSelectedMember('all');
                setSelectedCategory('all');
                setPrivateOnly(false);
                setExpiringOnly(false);
                setSearchQuery('');
                showToast('Demo vault reset to original 6 Sharma family documents.');
              }}
              className="shrink-0 text-[11px] font-medium text-slate-500 underline hover:text-blue-600"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5">
        {/* 4 Summary Metric Cards */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>Total Vault Files</span>
              <span className="rounded-lg bg-blue-50 p-1 text-blue-600">
                <FileText className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-900">{stats.total}</span>
              <span className="text-[11px] text-slate-500">
                {stats.sharedCount} shared • {stats.total - stats.sharedCount} private
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>Expiring Within 30d</span>
              <span className="rounded-lg bg-amber-50 p-1 text-amber-600">
                <Clock className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-xl font-bold text-amber-600">{stats.expiringCount}</span>
              <span className="text-[11px] text-slate-500">action needed soon</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>Active Warranties</span>
              <span className="rounded-lg bg-emerald-50 p-1 text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-900">{stats.activeWarranties}</span>
              <span className="text-[11px] text-slate-500">
                {formatINR(stats.coveredValue)} covered
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>Scheduled Alerts</span>
              <span className="rounded-lg bg-purple-50 p-1 text-purple-600">
                <Bell className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-xl font-bold text-slate-900">{stats.reminderCount}</span>
              <span className="text-[11px] text-slate-500">30d / 7d / 1d IST</span>
            </div>
          </div>
        </section>

        {/* Search, Quick Expiring Filter & Category Tabs */}
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search appliance, vendor, policy no. (e.g. Samsung, Star Health, PUC)..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-9 text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[11px] font-semibold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setExpiringOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  expiringOnly
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span>Expiring Soon (&le;30d)</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500"
              >
                <option value="expiry_asc">Sort: Expiring Soonest</option>
                <option value="recent">Sort: Recently Added</option>
                <option value="amount_desc">Sort: Highest Value (₹)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pt-0.5">
            {CATEGORIES.map((c) => {
              const count =
                c.id === 'all'
                  ? documents.length
                  : documents.filter((d) => d.category === c.id).length;
              const active = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(c.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-[11px] font-semibold whitespace-nowrap transition ${
                    active
                      ? 'border-blue-200 bg-blue-50 text-blue-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{c.label}</span>
                  <span
                    className={`rounded-full px-1.5 text-[10px] ${
                      active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Vault Document Cards */}
        <section>
          <p className="mb-3 text-xs font-medium text-slate-600">
            Showing {filteredDocuments.length} of {documents.length} vault documents
          </p>

          {filteredDocuments.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <h3 className="text-sm font-bold text-slate-900">No matching vault documents</h3>
              <p className="mt-1 text-xs text-slate-500">
                Try clearing filters or upload a new household bill, policy, or medical file.
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMember('all');
                    setSelectedCategory('all');
                    setPrivateOnly(false);
                    setExpiringOnly(false);
                    setSearchQuery('');
                  }}
                  className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  Clear Filters
                </button>
                <button
                  type="button"
                  onClick={openAddModal}
                  className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Add Document
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
              {filteredDocuments.map((doc) => {
                const cat = getCategoryMeta(doc.category);
                const isPrivate = doc.visibility === 'private';
                const needsReview = doc.extractionStatus === 'needs_review';
                return (
                  <article
                    key={doc.id}
                    onClick={() => setDetailDocId(doc.id)}
                    className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${cat.badgeClass}`}
                          >
                            {cat.label}
                          </span>
                          {isPrivate ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-white">
                              <Lock className="h-2.5 w-2.5 text-amber-300" />
                              Private
                            </span>
                          ) : (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                              Shared
                            </span>
                          )}
                        </div>
                        {renderExpiryPill(doc.expiryDate)}
                      </div>

                      <h3 className="mt-2.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-blue-600">
                        {doc.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">
                        {doc.vendor}
                        {doc.documentNumber ? ` • ${doc.documentNumber}` : ''}
                      </p>

                      {needsReview && (
                        <div className="mt-2 flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] text-amber-900">
                          <span>Expiry date needs 1-tap verify</span>
                          <span className="font-bold underline">Review</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3.5 space-y-2 border-t border-slate-100 pt-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-700">
                            {getMemberLabel(doc.assignedMember).charAt(0)}
                          </span>
                          <span>{getMemberLabel(doc.assignedMember)}</span>
                        </span>
                        <span className="font-bold text-slate-900">{formatINR(doc.amountInr)}</span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span>Issued: {formatDisplayDate(doc.issueDate)}</span>
                        <span>
                          Valid till:{' '}
                          <strong className="text-slate-700">
                            {formatDisplayDate(doc.expiryDate)}
                          </strong>
                        </span>
                      </div>

                      <div
                        className="flex items-center gap-2 pt-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setDetailDocId(doc.id)}
                          className="flex-1 rounded-xl bg-slate-900 py-1.5 text-[11px] font-semibold text-white hover:bg-slate-800"
                        >
                          View &amp; Share
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(doc)}
                          className="rounded-xl border border-slate-200 px-3 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
                        >
                          {needsReview ? 'Confirm' : 'Edit'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* MODAL 1: ADD DOCUMENT & SMART OCR CONFIRMATION */}
      {addModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddModalOpen(false);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-3 backdrop-blur-xs"
        >
          <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <div>
                <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                  {addStep === 'confirm'
                    ? 'Step 2 of 2 • 1-Tap Verification'
                    : 'Step 1 of 2 • Smart OCR Upload'}
                </span>
                <h2 className="mt-1 text-base font-bold text-slate-900">
                  {editingDocId
                    ? 'Confirm Document Details'
                    : addStep === 'confirm'
                    ? 'Verify Extracted Details'
                    : 'Add Household Document'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {addStep === 'upload' && (
              <div className="space-y-5 p-5">
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-7 text-center transition hover:border-blue-500 hover:bg-blue-50/30">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    hidden
                    onChange={handleFileUpload}
                  />
                  <div className="mb-2.5 grid h-11 w-11 place-items-center rounded-2xl bg-blue-100 text-blue-600">
                    <Upload className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                    Tap to upload bill, warranty card, policy PDF, or lab report
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Supports JPG, PNG, PDF • AI extracts dates, amounts &amp; warranty periods
                  </p>
                </label>

                <div>
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="font-semibold uppercase tracking-wider text-slate-500">
                      Or Test 1-Click Sample Indian Receipts
                    </span>
                    <span className="text-slate-400">Simulates OCR + confidence check</span>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => runSimulatedOCR(SAMPLE_PRESETS.sony_tv)}
                      className="rounded-xl border border-slate-200 p-3 text-left transition hover:border-blue-500 hover:bg-blue-50/30"
                    >
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                        Warranty
                      </span>
                      <p className="mt-1.5 text-xs font-bold text-slate-900">Sony Bravia 55&quot; TV</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">Vijay Sales • ₹64,990</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => runSimulatedOCR(SAMPLE_PRESETS.car_insurance)}
                      className="rounded-xl border border-slate-200 p-3 text-left transition hover:border-blue-500 hover:bg-blue-50/30"
                    >
                      <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                        Insurance
                      </span>
                      <p className="mt-1.5 text-xs font-bold text-slate-900">
                        Car Comprehensive Policy
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">HDFC ERGO • ₹14,250</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => runSimulatedOCR(SAMPLE_PRESETS.mom_thyroid)}
                      className="rounded-xl border border-slate-200 p-3 text-left transition hover:border-blue-500 hover:bg-blue-50/30"
                    >
                      <span className="rounded bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
                        Medical
                      </span>
                      <p className="mt-1.5 text-xs font-bold text-slate-900">
                        Mom Thyroid &amp; HbA1c
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">Dr Lal PathLabs • 90d</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {addStep === 'scanning' && (
              <div className="space-y-2.5 p-12 text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                <h3 className="text-sm font-semibold text-slate-900">
                  Reading document &amp; extracting dates...
                </h3>
                <p className="text-xs text-slate-500">
                  Checking invoice number, issue date, warranty duration &amp; family member.
                </p>
              </div>
            )}

            {addStep === 'confirm' && (
              <form
                onSubmit={handleSaveConfirmed}
                className="grid max-h-[75vh] grid-cols-1 overflow-y-auto lg:grid-cols-12"
              >
                {/* Left Receipt Preview */}
                <div className="flex flex-col justify-between border-b border-slate-200 bg-slate-100 p-4 lg:col-span-5 lg:border-r lg:border-b-0">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-[10px] font-semibold text-slate-500">
                      <span>SCANNED RECEIPT</span>
                      <span className="rounded border border-slate-200 bg-white px-2 py-0.5">
                        {formState.fileSizeLabel}
                      </span>
                    </div>
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-[11px] shadow-2xs">
                      <div className="flex items-start justify-between border-b border-dashed border-slate-300 pb-2">
                        <div>
                          <p className="font-bold text-slate-900 uppercase">
                            {formState.vendor || 'HOUSEHOLD RECEIPT'}
                          </p>
                          <p className="text-[10px] text-slate-500">Tax Invoice / Copy</p>
                        </div>
                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-emerald-700">
                          OCR Verified
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Item:</span>
                        <span className="text-right font-semibold text-slate-900">
                          {formState.title || '—'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Ref:</span>
                        <span>{formState.documentNumber || '—'}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Issue:</span>
                        <span>{formState.issueDate || '—'}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Expiry:</span>
                        <span className="rounded bg-amber-50 px-1 font-semibold text-amber-800">
                          {formState.expiryDate || 'None'}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-dashed border-slate-300 pt-2 font-sans font-bold text-slate-900">
                        <span>Total Paid</span>
                        <span>{formatINR(formState.amountInr)}</span>
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-slate-200 bg-white/80 p-3">
                      <p className="mb-1 text-[11px] font-semibold text-slate-800">
                        AI Key Takeaways
                      </p>
                      <ul className="list-disc space-y-1 pl-4 text-[11px] text-slate-600">
                        {formState.summaryBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {!editingDocId && (
                    <button
                      type="button"
                      onClick={() => setAddStep('upload')}
                      className="mt-3 text-left text-xs font-semibold text-blue-600 hover:underline"
                    >
                      &larr; Choose another file
                    </button>
                  )}
                </div>

                {/* Right Verified Form */}
                <div className="space-y-3 p-4 lg:col-span-7">
                  {formState.uncertainExpiry && (
                    <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-[11px] text-amber-900">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div>
                        <p className="font-semibold">Quick 1-Tap Verification Needed</p>
                        <p>Confirm expiry date or tap +6M / +12M / +24M below.</p>
                      </div>
                    </div>
                  )}

                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <label className="block text-[11px] font-semibold text-slate-700 sm:col-span-2">
                      Document Title *
                      <input
                        required
                        value={formState.title}
                        onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-normal"
                      />
                    </label>
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Category *
                      <select
                        value={formState.category}
                        onChange={(e) =>
                          setFormState({ ...formState, category: e.target.value as DocCategory })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-normal"
                      >
                        <option value="warranty">Warranty</option>
                        <option value="insurance">Insurance</option>
                        <option value="medical">Medical</option>
                        <option value="bill">Bill / Tax</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Vendor / Lab
                      <input
                        value={formState.vendor}
                        onChange={(e) => setFormState({ ...formState, vendor: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-normal"
                      />
                    </label>
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Ref / Policy No.
                      <input
                        value={formState.documentNumber}
                        onChange={(e) =>
                          setFormState({ ...formState, documentNumber: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-normal"
                      />
                    </label>
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Amount (₹)
                      <input
                        type="number"
                        min={0}
                        value={formState.amountInr}
                        onChange={(e) => setFormState({ ...formState, amountInr: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-normal"
                      />
                    </label>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Issue Date
                      <input
                        type="date"
                        value={formState.issueDate}
                        onChange={(e) => setFormState({ ...formState, issueDate: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-normal"
                      />
                    </label>

                    <div
                      className={`rounded-xl border p-2 ${
                        formState.uncertainExpiry
                          ? 'border-amber-300 bg-amber-50'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-800">Expiry / Renewal</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            formState.uncertainExpiry
                              ? 'bg-amber-200 text-amber-900'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {formState.uncertainExpiry
                            ? `${formState.expiryConfidence}% - Verify`
                            : 'Verified'}
                        </span>
                      </div>
                      <input
                        type="date"
                        value={formState.expiryDate}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            expiryDate: e.target.value,
                            uncertainExpiry: false,
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs"
                      />
                      <div className="mt-1.5 flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => applyWarrantyMonths(6)}
                          className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold hover:border-blue-500"
                        >
                          +6M
                        </button>
                        <button
                          type="button"
                          onClick={() => applyWarrantyMonths(12)}
                          className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold hover:border-blue-500"
                        >
                          +12M
                        </button>
                        <button
                          type="button"
                          onClick={() => applyWarrantyMonths(24)}
                          className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold hover:border-blue-500"
                        >
                          +24M
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setFormState({ ...formState, expiryDate: '', uncertainExpiry: false })
                          }
                          className="ml-auto text-[10px] text-slate-500 hover:underline"
                        >
                          No expiry
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Assign Member
                      <select
                        value={formState.assignedMember}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            assignedMember: e.target.value as MemberId,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-normal"
                      >
                        <option value="shared_household">Shared / Household</option>
                        <option value="rajesh">Rajesh (Papa)</option>
                        <option value="sunita">Sunita (Mom)</option>
                        <option value="aarav">Aarav (Self)</option>
                      </select>
                    </label>

                    <div>
                      <span className="block text-[11px] font-semibold text-slate-700">
                        Vault Visibility
                      </span>
                      <div className="mt-1 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setFormState({ ...formState, visibility: 'shared' })}
                          className={`rounded-xl border py-1.5 text-[11px] font-semibold ${
                            formState.visibility === 'shared'
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-slate-200 text-slate-600'
                          }`}
                        >
                          Family Shared
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormState({ ...formState, visibility: 'private' })}
                          className={`rounded-xl border py-1.5 text-[11px] font-semibold ${
                            formState.visibility === 'private'
                              ? 'border-slate-800 bg-slate-800 text-white'
                              : 'border-slate-200 text-slate-600'
                          }`}
                        >
                          Private to Me
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold text-slate-700">
                      Automated Reminders (30d, 7d, 1d at 9:30 AM IST)
                    </span>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs">
                      <label className="inline-flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={formState.chanPush}
                          onChange={(e) => setFormState({ ...formState, chanPush: e.target.checked })}
                        />
                        <span>Push</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={formState.chanWhatsapp}
                          onChange={(e) =>
                            setFormState({ ...formState, chanWhatsapp: e.target.checked })
                          }
                        />
                        <span>WhatsApp</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          checked={formState.chanEmail}
                          onChange={(e) =>
                            setFormState({ ...formState, chanEmail: e.target.checked })
                          }
                        />
                        <span>Email</span>
                      </label>
                    </div>
                  </div>

                  <label className="block text-[11px] font-semibold text-slate-700">
                    Quick Note
                    <input
                      value={formState.notes}
                      onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                      placeholder="Warranty card location or policy tip"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-normal"
                    />
                  </label>

                  <div className="flex justify-end gap-2 border-t border-slate-200 pt-3">
                    <button
                      type="button"
                      onClick={() => setAddModalOpen(false)}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Confirm &amp; Save to Vault
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: DOCUMENT DETAIL, REMINDERS & 24H SHARE LINK */}
      {activeDetailDoc && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailDocId(null);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-3 backdrop-blur-xs"
        >
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                      getCategoryMeta(activeDetailDoc.category).badgeClass
                    }`}
                  >
                    {getCategoryMeta(activeDetailDoc.category).label}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      activeDetailDoc.visibility === 'private'
                        ? 'bg-slate-800 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {activeDetailDoc.visibility === 'private' ? 'Private to Me' : 'Family Shared'}
                  </span>
                </div>
                <h2 className="mt-1.5 text-base font-bold text-slate-900">
                  {activeDetailDoc.title}
                </h2>
                <p className="text-xs text-slate-500">
                  {activeDetailDoc.vendor}
                  {activeDetailDoc.documentNumber
                    ? ` • Ref: ${activeDetailDoc.documentNumber}`
                    : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailDocId(null)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-4 overflow-y-auto p-5">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-4">
                <div>
                  <span className="block text-[10px] text-slate-500">Assigned To</span>
                  <span className="text-xs font-semibold text-slate-900">
                    {getMemberLabel(activeDetailDoc.assignedMember)}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">Issue Date</span>
                  <span className="text-xs font-semibold text-slate-900">
                    {formatDisplayDate(activeDetailDoc.issueDate)}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">Expiry</span>
                  <span className="text-xs font-semibold text-slate-900">
                    {formatDisplayDate(activeDetailDoc.expiryDate)}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-500">Amount</span>
                  <span className="text-xs font-semibold text-slate-900">
                    {formatINR(activeDetailDoc.amountInr)}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  AI Document Highlights
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 rounded-xl border border-slate-200 bg-white p-3 pl-6 text-xs text-slate-700">
                  {activeDetailDoc.summaryBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {activeDetailDoc.notes && (
                  <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                    Note: {activeDetailDoc.notes}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Automated Reminder Schedule (9:30 AM IST)
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    {activeDetailDoc.channels
                      .map((c) => (c === 'whatsapp' ? 'WhatsApp' : c === 'email' ? 'Email' : 'Push'))
                      .join(' + ')}
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {computeUpcomingReminders(activeDetailDoc).length === 0 ? (
                    <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                      No upcoming alerts scheduled.
                    </p>
                  ) : (
                    computeUpcomingReminders(activeDetailDoc).map((rem) => (
                      <div
                        key={rem.leadDays}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-blue-500" />
                          <div>
                            <p className="font-semibold text-slate-900">
                              {rem.leadDays} {rem.leadDays === 1 ? 'day' : 'days'} before expiry
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {rem.formattedDate} at {rem.timeIST}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                          Scheduled
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* 24h Share Link */}
              <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <Share2 className="h-3.5 w-3.5 text-blue-600" />
                      <span>24-Hour Encrypted Share Link</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Read-only link for insurer, service center, or doctor.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => generateShareLink(activeDetailDoc.id)}
                    className="shrink-0 rounded-xl bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-700"
                  >
                    {activeDetailDoc.shareLink ? 'Regenerate Link' : 'Generate 24h Link'}
                  </button>
                </div>

                {activeDetailDoc.shareLink && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center gap-1.5">
                      <input
                        readOnly
                        value={activeDetailDoc.shareLink.url}
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-[11px]"
                      />
                      <button
                        type="button"
                        onClick={() => copyShareLink(activeDetailDoc.shareLink!.url)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-white"
                      >
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => revokeShareLink(activeDetailDoc.id)}
                        className="rounded-lg border border-rose-200 px-2.5 py-1.5 text-[11px] font-medium text-rose-600 hover:bg-rose-50"
                      >
                        Revoke
                      </button>
                    </div>
                    <p className="text-[10px] font-medium text-emerald-700">
                      Active • Auto-expires on {activeDetailDoc.shareLink.expiresLabel}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3">
              <button
                type="button"
                onClick={() => deleteDocument(activeDetailDoc.id)}
                className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete File</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = activeDetailDoc;
                    setDetailDocId(null);
                    openEditModal(target);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Edit / Verify
                </button>
                <button
                  type="button"
                  onClick={() => setDetailDocId(null)}
                  className="rounded-xl bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
