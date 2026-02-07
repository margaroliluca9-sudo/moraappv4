import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Search,
  PlusCircle,
  Save,
  Download,
  HardHat,
  Factory,
  Wrench,
  History,
  User,
  X,
  Trash2,
  Lock,
  Settings,
  ChevronRight,
  ChevronDown,
  Monitor,
  Smartphone,
  CheckCircle2,
  ShieldCheck,
  CloudUpload,
  Database,
  FileSpreadsheet,
  RefreshCw,
  Layers,
  Calendar,
  ClipboardList,
  Share2,
  TrendingUp,
  Edit,
  Weight,
  Maximize2,
  Users,
  Unlock,
  Clock,
  Paperclip,
  Image as ImageIcon,
  FileText,
  Eye,
  LogIn,
  Tablet,
  Laptop,
  ChevronsUpDown,
  Check,
  Menu,
  SaveAll,
  LayoutGrid,
  BarChart3,
  Wifi,
  WifiOff,
  CloudOff,
  Folder,
} from "lucide-react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  signInWithCustomToken,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  doc,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  getDocs,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// --- Configurazione Firebase ---
const firebaseConfig = {
  apiKey: "AIzaSyCQ3VhCtvxIP2cxtdSgMzYXaTg4E1zPlZE",
  authDomain: "mora-app-36607.firebaseapp.com",
  projectId: "mora-app-36607",
  storageBucket: "mora-app-36607.firebasestorage.app",
  messagingSenderId: "1039836991600",
  appId: "1:1039836991600:web:dc33445a0cd54a9473e4b5",
};

// Inizializzazione Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const appId = "mora-maintenance-v1";
const ADMIN_PASSWORD = "Mora1932";

// --- REGISTRAZIONE SERVICE WORKER (PWA) ---
const registerServiceWorker = () => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => console.log("PWA: Service Worker registrato!", reg))
        .catch((err) => console.log("PWA: Errore SW", err));
    });
  }
};

// --- HELPER ---
const getDeviceDetails = () => {
  const ua = navigator.userAgent;
  if (/iPad/i.test(ua) || (/Mac/i.test(ua) && "ontouchend" in document))
    return "iPad";
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/Android/i.test(ua)) return "Smartphone Android";
  if (/Win/i.test(ua)) return "PC Windows";
  return "Dispositivo Web";
};

// --- COMPONENTI UI ---

function NavButton({ icon: Icon, label, active, onClick, desktop = false }) {
  if (desktop) {
    return (
      <button
        onClick={onClick}
        className={`px-5 py-2.5 rounded-xl flex items-center gap-2 font-black text-[10px] uppercase tracking-widest transition-all duration-200 ${
          active
            ? "bg-white text-blue-700 shadow-md"
            : "text-blue-100 hover:bg-white/10"
        }`}
      >
        <Icon className="w-4 h-4" />
        {label}
      </button>
    );
  }
  return (
    <button
      onClick={onClick}
      className="flex-1 flex flex-col items-center justify-center gap-1.5 group"
    >
      <div
        className={`p-2.5 rounded-2xl transition-all duration-200 ${
          active ? "bg-blue-50 text-blue-600" : "text-slate-400"
        }`}
      >
        <Icon className="w-6 h-6" strokeWidth={active ? 2.5 : 2} />
      </div>
      <span
        className={`text-[9px] font-black uppercase tracking-tight transition-colors ${
          active ? "text-blue-600" : "text-slate-400"
        }`}
      >
        {label}
      </span>
    </button>
  );
}

function AdminTab({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 min-w-[100px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
        active
          ? "bg-blue-700 text-white shadow-md"
          : "text-slate-400 hover:bg-slate-50"
      }`}
    >
      <Icon className="w-3.5 h-3.5" /> {label}
    </button>
  );
}

// --- MODALI ---

function AdminLoginModal({ onSuccess, onCancel }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const handleLogin = () => {
    if (pin === ADMIN_PASSWORD) onSuccess();
    else {
      setError(true);
      setPin("");
    }
  };
  return (
    <div className="fixed inset-0 bg-slate-900/80 z-[150] flex items-center justify-center p-4 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-xs w-full p-10 space-y-8 border border-white/20">
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Lock className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">
            Accesso Admin
          </h3>
        </div>
        <input
          type="password"
          autoFocus
          className={`w-full p-5 bg-slate-50 border-4 rounded-2xl text-center text-3xl font-black outline-none ${
            error
              ? "border-red-500 animate-bounce"
              : "border-slate-100 focus:border-blue-600"
          }`}
          placeholder="••••"
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            setError(false);
          }}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />
        <div className="flex flex-col gap-3">
          <button
            onClick={handleLogin}
            className="w-full py-4 bg-blue-700 text-white rounded-2xl font-black text-xs uppercase shadow-lg"
          >
            Conferma
          </button>
          <button
            onClick={onCancel}
            className="w-full py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-xs uppercase"
          >
            Annulla
          </button>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirmDialog({
  onConfirm,
  onCancel,
  pin,
  setPin,
  error,
  title,
}) {
  return (
    <div className="fixed inset-0 bg-slate-900/90 z-[200] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] p-8 max-w-xs w-full text-center space-y-6 shadow-2xl">
        <Lock className="w-12 h-12 text-red-500 mx-auto" />
        <h4 className="font-black text-slate-800 uppercase text-sm">{title}</h4>
        <input
          type="password"
          placeholder="••••"
          className={`w-full p-4 bg-slate-50 border-2 rounded-xl text-center text-2xl font-black outline-none ${
            error ? "border-red-500" : "border-slate-100 focus:border-blue-500"
          }`}
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onConfirm()}
          autoFocus
        />
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onConfirm}
            className="py-4 bg-red-600 text-white rounded-xl font-black text-xs uppercase shadow-lg"
          >
            Elimina
          </button>
          <button
            onClick={onCancel}
            className="py-4 bg-slate-100 text-slate-400 rounded-xl font-black text-xs uppercase"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
}

function EditLogModal({ log, customers, technicians, machineTypes, onClose }) {
  const [data, setData] = useState({ ...log });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "maintenance_logs",
          log.id
        ),
        {
          technician: data.technician,
          customer: data.customer,
          machineId: data.machineId.toUpperCase().replace(/\//g, "-"),
          machineType: data.machineType,
          capacity: data.capacity,
          description: data.description,
          dateString: data.dateString,
        }
      );
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 z-[200] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 bg-slate-50 border-b flex justify-between items-center">
          <h3 className="font-black text-slate-600 uppercase tracking-widest text-xs">
            Modifica Rapporto
          </h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Tecnico
              </label>
              <select
                className="w-full p-3 bg-slate-50 rounded-xl border font-bold"
                value={data.technician}
                onChange={(e) =>
                  setData({ ...data, technician: e.target.value })
                }
              >
                {technicians.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Data
              </label>
              <input
                type="text"
                className="w-full p-3 bg-slate-50 rounded-xl border font-bold"
                value={data.dateString}
                onChange={(e) =>
                  setData({ ...data, dateString: e.target.value })
                }
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Cliente
            </label>
            <select
              className="w-full p-3 bg-slate-50 rounded-xl border font-bold"
              value={data.customer}
              onChange={(e) => setData({ ...data, customer: e.target.value })}
            >
              {customers.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Matricola
              </label>
              <input
                type="text"
                className="w-full p-3 bg-slate-50 rounded-xl border font-black uppercase"
                value={data.machineId}
                onChange={(e) =>
                  setData({
                    ...data,
                    machineId: e.target.value.toUpperCase().replace(/\//g, "-"),
                  })
                }
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Tipo
              </label>
              <select
                className="w-full p-3 bg-slate-50 rounded-xl border text-xs font-bold"
                value={data.machineType}
                onChange={(e) =>
                  setData({ ...data, machineType: e.target.value })
                }
              >
                {machineTypes.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Portata
              </label>
              <input
                type="text"
                className="w-full p-3 bg-slate-50 rounded-xl border font-bold"
                value={data.capacity || ""}
                onChange={(e) => setData({ ...data, capacity: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Descrizione
            </label>
            <textarea
              rows="4"
              className="w-full p-3 bg-slate-50 rounded-xl border font-medium text-sm"
              value={data.description}
              onChange={(e) =>
                setData({ ...data, description: e.target.value })
              }
            />
          </div>
        </div>
        <div className="p-6 border-t bg-slate-50">
          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full py-4 bg-blue-700 text-white rounded-xl font-black text-xs uppercase shadow-lg"
          >
            {loading ? "Salvataggio..." : "Salva Modifiche"}
          </button>
        </div>
      </div>
    </div>
  );
}

function EditMachineModal({ machine, customers, machineTypes, onClose }) {
  const [data, setData] = useState({ ...machine });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await setDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "machines",
          machine.id.toLowerCase()
        ),
        {
          id: machine.id,
          customerName: data.customerName,
          type: data.type,
          capacity: data.capacity,
        },
        { merge: true }
      );
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 z-[200] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden p-6 space-y-4">
        <h3 className="font-black text-slate-600 uppercase text-xs">
          Modifica Gru: {machine.id}
        </h3>
        <select
          className="w-full p-3 bg-slate-50 rounded-xl border font-bold"
          value={data.customerName}
          onChange={(e) => setData({ ...data, customerName: e.target.value })}
        >
          {customers.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          className="w-full p-3 bg-slate-50 rounded-xl border font-bold"
          value={data.type}
          onChange={(e) => setData({ ...data, type: e.target.value })}
        >
          {machineTypes.map((t) => (
            <option key={t.id} value={t.name}>
              {t.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          className="w-full p-3 bg-slate-50 rounded-xl border font-bold"
          value={data.capacity || ""}
          onChange={(e) => setData({ ...data, capacity: e.target.value })}
          placeholder="Portata..."
        />
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full py-4 bg-blue-700 text-white rounded-xl font-black text-xs uppercase mt-4"
        >
          Salva
        </button>
        <button
          onClick={onClose}
          className="w-full py-4 bg-slate-100 text-slate-400 rounded-xl font-black text-xs uppercase"
        >
          Chiudi
        </button>
      </div>
    </div>
  );
}

function MachineHistoryModal({ machineId, machines, allLogs, onClose }) {
  const liveMachine = useMemo(() => {
    return (
      machines.find((m) => m.id.toLowerCase() === machineId.toLowerCase()) || {
        id: machineId,
        customerName: "...",
        type: "...",
        capacity: "...",
      }
    );
  }, [machines, machineId]);

  const machineLogs = useMemo(() => {
    return allLogs.filter(
      (l) => l.machineId.toLowerCase() === machineId.toLowerCase()
    );
  }, [allLogs, machineId]);

  return (
    <div className="fixed inset-0 bg-slate-900/90 z-[200] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-50 w-full max-w-4xl h-[90vh] rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl">
        <div className="bg-blue-700 p-6 flex flex-col gap-4 text-white shrink-0 relative">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-2xl">
                <Factory className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase tracking-tighter leading-none">
                  {liveMachine.customerName}
                </h2>
                <div className="flex flex-wrap gap-2 text-xs font-medium text-blue-200 mt-2">
                  <span className="bg-white/20 px-2 py-1 rounded border border-white/10">
                    MAT: {liveMachine.id}
                  </span>
                  <span className="bg-white/20 px-2 py-1 rounded border border-white/10">
                    TIPO: {liveMachine.type}
                  </span>
                  {liveMachine.capacity && (
                    <span className="bg-white/20 px-2 py-1 rounded border border-white/10">
                      {liveMachine.capacity}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <span className="font-black text-[10px] uppercase tracking-[0.2em] text-blue-100">
            Cronologia Interventi
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-100">
          <div className="space-y-6">
            {machineLogs.map((log, idx) => (
              <div key={log.id} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full ring-4 ring-blue-100 mt-2 shrink-0"></div>
                  {idx !== machineLogs.length - 1 && (
                    <div className="w-0.5 bg-blue-200 flex-1 my-2"></div>
                  )}
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex-1 hover:border-blue-300 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-blue-600 font-black text-xs uppercase">
                      {log.dateString}
                    </span>
                    <div className="flex items-center gap-2 text-slate-400">
                      <User className="w-3 h-3" />
                      <span className="text-[10px] font-bold uppercase">
                        {log.technician}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed font-medium">
                    "{log.description}"
                  </p>
                </div>
              </div>
            ))}
            {machineLogs.length === 0 && (
              <div className="text-center py-20 text-slate-400 font-bold uppercase text-xs tracking-widest">
                Nessun intervento registrato
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- VISTE PRINCIPALI ---

function DashboardView({ onNavigate }) {
  return (
    <div className="max-w-5xl mx-auto py-10 px-4 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
        <button
          onClick={() => onNavigate("new")}
          className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col items-center gap-4 hover:scale-[1.02] transition-all"
        >
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            <PlusCircle className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">
            Nuovo
          </h3>
        </button>
        <button
          onClick={() => onNavigate("history")}
          className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col items-center gap-4 hover:scale-[1.02] transition-all"
        >
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
            <History className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">
            Storico
          </h3>
        </button>
        <a
          href="https://drive.google.com/drive/folders/1Q-eci-R03-T_ELVfQJaLP0ToH5Hzr-z9?usp=drive_link"
          target="_blank"
          rel="noreferrer"
          className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col items-center gap-4 hover:scale-[1.02] transition-all"
        >
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
            <Folder className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">
            Drive
          </h3>
        </a>
        <button
          onClick={() => onNavigate("admin")}
          className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col items-center gap-4 hover:scale-[1.02] transition-all"
        >
          <div className="w-20 h-20 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center">
            <Settings className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">
            Admin
          </h3>
        </button>
      </div>
    </div>
  );
}

function NewEntryForm({
  user,
  customers,
  technicians,
  machineTypes,
  machineMap,
  machines,
  onSuccess,
  isMobile,
  isOnline,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoFilled, setAutoFilled] = useState({
    customer: false,
    type: false,
    capacity: false,
  });
  const [formData, setFormData] = useState({
    technician: "",
    customer: "",
    machineType: "",
    machineId: "",
    capacity: "",
    description: "",
  });
  const [customerSearch, setCustomerSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [relatedMachines, setRelatedMachines] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("mora_tech_last_name");
    if (saved) setFormData((p) => ({ ...p, technician: saved }));
    if (!formData.machineType && machineTypes.length > 0)
      setFormData((p) => ({ ...p, machineType: machineTypes[0].name }));
  }, [machineTypes]);

  useEffect(() => {
    if (formData.technician)
      localStorage.setItem("mora_tech_last_name", formData.technician);
  }, [formData.technician]);

  const handleCustomerSearchChange = (e) => {
    const val = e.target.value;
    setCustomerSearch(val);
    setFormData((p) => ({ ...p, customer: val }));
    setShowSuggestions(val.length > 0);
  };

  const selectCustomer = (name) => {
    setCustomerSearch(name);
    setFormData((p) => ({ ...p, customer: name }));
    setShowSuggestions(false);
    setRelatedMachines(machines.filter((m) => m.customerName === name));
  };

  const handleMachineIdChange = (e) => {
    const raw = e.target.value.toUpperCase();
    const clean = raw.replace(/\//g, "-");
    const updates = { machineId: clean };
    const known = machineMap[clean.toLowerCase().trim()];
    if (known) {
      updates.customer = known.customer;
      updates.machineType = known.type;
      updates.capacity = known.capacity;
      setCustomerSearch(known.customer);
      setAutoFilled({ customer: true, type: true, capacity: true });
    }
    setFormData((p) => ({ ...p, ...updates }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.technician ||
      !formData.customer ||
      !formData.description ||
      !formData.machineId
    )
      return;
    setIsSubmitting(true);
    const logData = {
      ...formData,
      machineId: formData.machineId.toUpperCase().trim(),
      dateString: new Date().toLocaleDateString("it-IT"),
      userId: user.uid,
    };

    if (!isOnline) {
      const pending = JSON.parse(
        localStorage.getItem("mora_pending_logs") || "[]"
      );
      pending.push({ ...logData, createdAt: Date.now(), type: "log" });
      localStorage.setItem("mora_pending_logs", JSON.stringify(pending));
      alert("Salvato OFFLINE.");
      onSuccess();
      setIsSubmitting(false);
      return;
    }

    try {
      await addDoc(
        collection(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "maintenance_logs"
        ),
        { ...logData, createdAt: serverTimestamp() }
      );
      const custId = formData.customer.toLowerCase().replace(/\s+/g, "_");
      await setDoc(
        doc(db, "artifacts", appId, "public", "data", "customers", custId),
        { name: formData.customer, lastUpdate: serverTimestamp() },
        { merge: true }
      );
      await setDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "machines",
          formData.machineId.toLowerCase().trim()
        ),
        {
          id: formData.machineId,
          customerName: formData.customer,
          type: formData.machineType,
          capacity: formData.capacity,
        },
        { merge: true }
      );
      onSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden">
      <div className="px-8 py-6 bg-slate-50 border-b flex justify-between items-center">
        <h2 className="font-black text-slate-700 text-xs tracking-widest uppercase">
          Nuovo Intervento
        </h2>
        <div className="bg-blue-100 text-blue-600 p-2 rounded-xl">
          <HardHat className="w-5 h-5" />
        </div>
      </div>
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Tecnico
            </label>
            <select
              required
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
              value={formData.technician}
              onChange={(e) =>
                setFormData({ ...formData, technician: e.target.value })
              }
            >
              <option value="">Seleziona...</option>
              {technicians.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Matricola
              </label>
              <input
                type="text"
                required
                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-black uppercase"
                value={formData.machineId}
                onChange={handleMachineIdChange}
                placeholder="12345"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Tipo
              </label>
              <select
                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
                value={formData.machineType}
                onChange={(e) =>
                  setFormData({ ...formData, machineType: e.target.value })
                }
              >
                {machineTypes.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 relative">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Cliente
            </label>
            <input
              type="text"
              required
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
              value={customerSearch}
              onChange={handleCustomerSearchChange}
              placeholder="Cerca cliente..."
            />
            {showSuggestions && (
              <ul className="absolute z-50 left-0 right-0 mt-2 bg-white border rounded-2xl shadow-xl max-h-40 overflow-y-auto">
                {customers
                  .filter((c) =>
                    c.name.toLowerCase().includes(customerSearch.toLowerCase())
                  )
                  .map((c) => (
                    <li
                      key={c.id}
                      onClick={() => selectCustomer(c.name)}
                      className="p-3 hover:bg-blue-50 cursor-pointer font-bold text-sm uppercase"
                    >
                      {c.name}
                    </li>
                  ))}
              </ul>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
              Portata
            </label>
            <input
              type="text"
              className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
              value={formData.capacity}
              onChange={(e) =>
                setFormData({ ...formData, capacity: e.target.value })
              }
              placeholder="1000kg"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
            Lavoro
          </label>
          <textarea
            required
            rows="4"
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-medium"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Descrizione..."
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-5 bg-blue-700 text-white rounded-2xl font-black shadow-xl uppercase"
        >
          Salva Rapporto
        </button>
      </form>
    </div>
  );
}

function HistoryView({ logs, machines, loading, isMobile, onAuthAdmin }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDeleting, setIsDeleting] = useState(null);
  const [isEditing, setIsEditing] = useState(null);
  const [viewingMachineHistory, setViewingMachineHistory] = useState(null);
  const [pin, setPin] = useState("");
  const [err, setErr] = useState(false);

  const filtered = useMemo(() => {
    const s = searchTerm.toLowerCase().trim();
    if (!s) return logs;
    return logs.filter((l) =>
      `${l.customer} ${l.machineId} ${l.technician} ${l.description}`
        .toLowerCase()
        .includes(s)
    );
  }, [logs, searchTerm]);

  const openMachineDetail = (mId) => {
    const machine = machines.find(
      (m) => m.id.toLowerCase() === mId.toLowerCase()
    );
    setViewingMachineHistory(
      machine || { id: mId, customerName: "N.D.", type: "N.D." }
    );
  };

  const confirmDelete = async () => {
    if (pin !== ADMIN_PASSWORD) {
      setErr(true);
      return;
    }
    try {
      await deleteDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "maintenance_logs",
          isDeleting
        )
      );
      setIsDeleting(null);
      setPin("");
      setErr(false);
    } catch (e) {
      console.error(e);
    }
  };

  if (loading)
    return (
      <div className="py-20 text-center">
        <RefreshCw className="animate-spin mx-auto text-blue-600 w-10 h-10" />
      </div>
    );

  return (
    <div className="space-y-6">
      <div className="relative group">
        <div className="absolute left-5 top-4 text-slate-300 group-focus-within:text-blue-500">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          placeholder="Cerca cliente o matricola..."
          className="w-full pl-14 pr-6 py-4 bg-white border-2 border-slate-100 rounded-2xl font-bold shadow-sm outline-none focus:border-blue-500 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-lg">
        {isMobile ? (
          <div className="divide-y">
            {filtered.map((log) => (
              <div key={log.id} className="p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h4 className="font-black text-slate-800 uppercase">
                      {log.customer}
                    </h4>
                    <button
                      onClick={() => openMachineDetail(log.machineId)}
                      className="text-[10px] font-black text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 uppercase hover:bg-blue-100 transition-colors"
                    >
                      MAT: {log.machineId}
                    </button>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                    {log.dateString}
                  </span>
                </div>
                <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl">
                  "{log.description}"
                </p>
                <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {log.technician}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsEditing(log.id)}
                      className="p-2 bg-slate-100 rounded-full"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setIsDeleting(log.id);
                        onAuthAdmin();
                      }}
                      className="p-2 bg-red-50 text-red-400 rounded-full"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Data
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Cliente
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Matricola
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Descrizione
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">
                    Azioni
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-bold text-slate-400">
                      {log.dateString}
                    </td>
                    <td className="px-6 py-4 font-black text-slate-800 uppercase text-xs">
                      {log.customer}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openMachineDetail(log.machineId)}
                        className="text-[10px] font-black text-blue-700 bg-blue-50 px-2 py-1 rounded-lg border border-blue-100 uppercase hover:bg-blue-100 transition-colors text-left"
                      >
                        {log.machineId}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-500 max-w-xs truncate">
                      {log.description}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => setIsEditing(log.id)}
                          className="p-2 text-slate-400 hover:text-blue-600"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setIsDeleting(log.id);
                            onAuthAdmin();
                          }}
                          className="p-2 text-slate-400 hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isDeleting && (
        <DeleteConfirmDialog
          onConfirm={confirmDelete}
          onCancel={() => setIsDeleting(null)}
          pin={pin}
          setPin={setPin}
          error={err}
          title="Elimina Rapporto"
        />
      )}
      {isEditing && (
        <EditLogModal
          log={logs.find((l) => l.id === isEditing)}
          customers={[]}
          technicians={[]}
          machineTypes={[]}
          onClose={() => setIsEditing(null)}
        />
      )}
      {viewingMachineHistory && (
        <MachineHistoryModal
          machineId={viewingMachineHistory.id}
          machines={machines}
          allLogs={logs}
          onClose={() => setViewingMachineHistory(null)}
        />
      )}
    </div>
  );
}

function AdminPanel({ customers, technicians, machines, machineTypes }) {
  const [view, setView] = useState("techs");
  const [inputValue, setInputValue] = useState("");
  const [itemToDelete, setItemToDelete] = useState(null);
  const [pin, setPin] = useState("");
  const [err, setErr] = useState(false);

  const addItem = async () => {
    if (!inputValue.trim()) return;
    const coll = view === "techs" ? "technicians" : "machine_types";
    const id = inputValue.toLowerCase().trim().replace(/\s+/g, "_");
    await setDoc(doc(db, "artifacts", appId, "public", "data", coll, id), {
      name: inputValue.trim(),
    });
    setInputValue("");
  };

  const confirmDelete = async () => {
    if (pin !== ADMIN_PASSWORD) {
      setErr(true);
      return;
    }
    await deleteDoc(
      doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        itemToDelete.coll,
        itemToDelete.id
      )
    );
    setItemToDelete(null);
    setPin("");
    setErr(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex bg-white p-2 rounded-2xl border overflow-x-auto gap-2 shadow-sm">
        <AdminTab
          active={view === "techs"}
          onClick={() => setView("techs")}
          icon={User}
          label="Staff"
        />
        <AdminTab
          active={view === "types"}
          onClick={() => setView("types")}
          icon={Layers}
          label="Tipi"
        />
        <AdminTab
          active={view === "clients"}
          onClick={() => setView("clients")}
          icon={Factory}
          label="Anagrafica"
        />
      </div>

      {view !== "clients" ? (
        <div className="bg-white p-6 rounded-[2rem] border space-y-4 shadow-sm">
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 p-4 bg-slate-50 border rounded-xl font-bold"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Aggiungi..."
            />
            <button
              onClick={addItem}
              className="px-6 bg-blue-700 text-white rounded-xl"
            >
              <PlusCircle />
            </button>
          </div>
          <div className="space-y-2">
            {(view === "techs" ? technicians : machineTypes).map((i) => (
              <div
                key={i.id}
                className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border"
              >
                <span className="font-black text-xs uppercase text-slate-700">
                  {i.name}
                </span>
                <button
                  onClick={() =>
                    setItemToDelete({
                      coll: view === "techs" ? "technicians" : "machine_types",
                      id: i.id,
                    })
                  }
                  className="text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-3xl border shadow-sm max-h-[500px] overflow-y-auto space-y-2">
            <h4 className="text-[10px] font-black text-slate-400 uppercase p-2">
              Clienti
            </h4>
            {customers.map((c) => (
              <div
                key={c.id}
                className="flex justify-between p-3 border rounded-xl items-center"
              >
                <span className="font-black text-[11px] uppercase truncate max-w-[150px]">
                  {c.name}
                </span>
                <button
                  onClick={() =>
                    setItemToDelete({ coll: "customers", id: c.id })
                  }
                  className="text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="bg-white p-4 rounded-3xl border shadow-sm max-h-[500px] overflow-y-auto space-y-2">
            <h4 className="text-[10px] font-black text-slate-400 uppercase p-2">
              Matricole
            </h4>
            {machines.map((m) => (
              <div
                key={m.id}
                className="flex justify-between p-3 border rounded-xl items-center"
              >
                <div className="flex flex-col">
                  <span className="font-black text-xs text-blue-700 uppercase">
                    {m.id}
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 uppercase">
                    {m.customerName}
                  </span>
                </div>
                <button
                  onClick={() =>
                    setItemToDelete({ coll: "machines", id: m.id })
                  }
                  className="text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      {itemToDelete && (
        <DeleteConfirmDialog
          title="Elimina Elemento"
          onConfirm={confirmDelete}
          onCancel={() => setItemToDelete(null)}
          pin={pin}
          setPin={setPin}
          error={err}
        />
      )}
    </div>
  );
}

// --- APP PRINCIPALE ---

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [logs, setLogs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [machines, setMachines] = useState([]);
  const [machineTypes, setMachineTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  useEffect(() => {
    registerServiceWorker(); // Attivazione PWA
    const initAuth = async () => {
      try {
        await signInAnonymously(auth);
      } catch (e) {
        console.error("Auth error", e);
      }
    };
    initAuth();
    const unsubAuth = onAuthStateChanged(auth, setUser);
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!user) return;
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    const unsubLogs = onSnapshot(
      collection(db, "artifacts", appId, "public", "data", "maintenance_logs"),
      (s) => {
        const fetched = s.docs.map((d) => ({ id: d.id, ...d.data() }));
        setLogs(
          fetched.sort(
            (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
          )
        );
        setLoading(false);
      }
    );
    const unsubCustomers = onSnapshot(
      collection(db, "artifacts", appId, "public", "data", "customers"),
      (s) => {
        setCustomers(
          s.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => a.name.localeCompare(b.name))
        );
      }
    );
    const unsubTechs = onSnapshot(
      collection(db, "artifacts", appId, "public", "data", "technicians"),
      (s) => {
        setTechnicians(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    );
    const unsubMachines = onSnapshot(
      collection(db, "artifacts", appId, "public", "data", "machines"),
      (s) => {
        setMachines(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    );
    const unsubTypes = onSnapshot(
      collection(db, "artifacts", appId, "public", "data", "machine_types"),
      (s) => {
        const t = s.docs.map((d) => ({ id: d.id, ...d.data() }));
        setMachineTypes(
          t.length
            ? t
            : [
                { id: "carro", name: "Carroponte" },
                { id: "band", name: "Gru a Bandiera" },
              ]
        );
      }
    );

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      unsubLogs();
      unsubCustomers();
      unsubTechs();
      unsubMachines();
      unsubTypes();
    };
  }, [user]);

  const machineMap = useMemo(() => {
    const map = {};
    machines.forEach((m) => {
      if (m.id)
        map[m.id.toLowerCase().trim()] = {
          customer: m.customerName,
          type: m.type,
          capacity: m.capacity,
        };
    });
    return map;
  }, [machines]);

  return (
    <div
      className={`min-h-screen bg-slate-50 font-sans ${
        window.innerWidth < 768 ? "pb-24" : ""
      }`}
    >
      <header className="bg-blue-700 text-white shadow-lg sticky top-0 z-50 p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setActiveTab("dashboard")}
          >
            <HardHat className="w-6 h-6" />
            <h1 className="text-xl font-black uppercase tracking-tighter">
              Mora App
            </h1>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase">
            {isOnline ? (
              <>
                <Wifi className="w-4 h-4 text-green-400" /> Online
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-orange-400" /> Offline
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {!user ? (
          <div className="py-40 text-center">
            <RefreshCw className="animate-spin mx-auto text-blue-600 w-12 h-12" />
          </div>
        ) : (
          <>
            {activeTab === "dashboard" && (
              <DashboardView onNavigate={setActiveTab} />
            )}
            {activeTab === "new" && (
              <NewEntryForm
                user={user}
                customers={customers}
                technicians={technicians}
                machineTypes={machineTypes}
                machineMap={machineMap}
                machines={machines}
                onSuccess={() => setActiveTab("history")}
                isOnline={isOnline}
              />
            )}
            {activeTab === "history" && (
              <HistoryView
                logs={logs}
                machineMap={machineMap}
                loading={loading}
                isMobile={window.innerWidth < 768}
                isAdmin={isAdminAuthenticated}
                customers={customers}
                technicians={technicians}
                machineTypes={machineTypes}
                machines={machines}
                onAuthAdmin={() => setShowAdminLogin(true)}
              />
            )}
            {activeTab === "admin" && isAdminAuthenticated && (
              <AdminPanel
                logs={logs}
                customers={customers}
                technicians={technicians}
                machines={machines}
                machineTypes={machineTypes}
              />
            )}
          </>
        )}
      </main>

      {window.innerWidth < 768 && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-around shadow-2xl z-50">
          <NavButton
            icon={PlusCircle}
            label="Nuovo"
            active={activeTab === "new"}
            onClick={() => setActiveTab("new")}
          />
          <NavButton
            icon={History}
            label="Storico"
            active={activeTab === "history"}
            onClick={() => setActiveTab("history")}
          />
          <NavButton
            icon={Settings}
            label="Admin"
            active={activeTab === "admin"}
            onClick={() => {
              if (isAdminAuthenticated) setActiveTab("admin");
              else setShowAdminLogin(true);
            }}
          />
        </nav>
      )}

      {showAdminLogin && (
        <AdminLoginModal
          onSuccess={() => {
            setIsAdminAuthenticated(true);
            setShowAdminLogin(false);
            if (activeTab === "admin") setActiveTab("admin");
          }}
          onCancel={() => setShowAdminLogin(false)}
        />
      )}
    </div>
  );
}
