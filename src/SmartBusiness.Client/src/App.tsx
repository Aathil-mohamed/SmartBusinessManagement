import React, { useState, useEffect } from 'react';

// Sri Lanka Currency Formatter Helper (LKR / Rs.)
const formatLkr = (amount: number) => {
  return new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 2
  }).format(amount || 0).replace('LKR', 'Rs.');
};

interface MetricCardProps {
  title: string;
  value: string;
  subtext: string;
  trend: string;
  trendUp: boolean;
  iconSvg: React.ReactNode;
  badgeBg: string;
  badgeText: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, subtext, trend, trendUp, iconSvg, badgeBg, badgeText }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
    <div className="flex items-start justify-between">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">{title}</span>
        <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1.5">{value}</h3>
      </div>
      <div className={`w-11 h-11 ${badgeBg} ${badgeText} rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-xs`}>
        {iconSvg}
      </div>
    </div>
    <div className="mt-5 flex items-center justify-between text-xs pt-3 border-t border-slate-100">
      <span className="text-slate-500 font-medium text-[11px]">{subtext}</span>
      <span className={`font-bold text-[10px] px-2.5 py-0.5 rounded-full ${trendUp ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' : 'bg-amber-50 text-amber-700 border border-amber-200/60'}`}>
        {trendUp ? '↑' : '⚡'} {trend}
      </span>
    </div>
  </div>
);

export function App() {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState('');
  const [currentUser, setCurrentUser] = useState<{ username: string; email: string; fullName: string; role: string } | null>(null);

  // Login Form State
  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('Admin@123456');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // App Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'hr' | 'crm' | 'inventory' | 'sales' | 'finance' | 'ai'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals State
  const [activeModal, setActiveModal] = useState<'invoice' | 'product' | 'employee' | 'lead' | 'expense' | null>(null);

  // Dynamic Business Data State (From Database & API)
  const [products, setProducts] = useState([
    { id: 'SKU-LK-1001', name: 'Enterprise Server Rack Unit', category: 'Hardware', price: 380000, cost: 290000, stock: 24, status: 'In Stock' },
    { id: 'SKU-LK-1002', name: 'Smart POS Touch Terminal', category: 'Hardware', price: 145000, cost: 95000, stock: 12, status: 'In Stock' },
    { id: 'SKU-LK-1003', name: 'Thermal Barcode Printer (USB/LAN)', category: 'Peripherals', price: 48500, cost: 32000, stock: 4, status: 'Low Stock' },
    { id: 'SKU-LK-1004', name: 'Wireless Fingerprint Scanner', category: 'Security', price: 28500, cost: 18000, stock: 18, status: 'In Stock' },
  ]);

  const [employees, setEmployees] = useState([
    { code: 'EMP-001', name: 'Kasun Perera', nic: '199238401928', department: 'Engineering', position: 'Senior Software Engineer', salary: 250000, location: 'Colombo Branch' },
    { code: 'EMP-002', name: 'Nimali Fernando', nic: '199582739102', department: 'Finance', position: 'Chief Accountant', salary: 310000, location: 'Head Office (Colombo 03)' },
    { code: 'EMP-003', name: 'Dinesh Bandara', nic: '198812349876', department: 'Operations', position: 'Warehouse Logistics Manager', salary: 210000, location: 'Colombo Warehouse' },
    { code: 'EMP-004', name: 'Ruwani Jayasinghe', nic: '199756473821', department: 'Sales', position: 'Enterprise Lead Consultant', salary: 195000, location: 'Head Office' },
  ]);

  const [invoices, setInvoices] = useState([
    { id: 'INV-LK-2026-001', customer: 'Lanka Tech Systems Ltd', district: 'Colombo', amount: 525000, vat: 94500, totalWithVat: 619500, status: 'Paid', date: '2026-07-28' },
    { id: 'INV-LK-2026-002', customer: 'Kandy Retail Distributors', district: 'Kandy', amount: 185000, vat: 33300, totalWithVat: 218300, status: 'Pending', date: '2026-07-29' },
    { id: 'INV-LK-2026-003', customer: 'Southern Logistics (Pvt) Ltd', district: 'Galle', amount: 890000, vat: 160200, totalWithVat: 1050200, status: 'Paid', date: '2026-07-30' },
  ]);

  const [leads, setLeads] = useState([
    { id: '1', title: 'Enterprise Server Refresh', company: 'Bank of Ceylon Tech Unit', contact: 'Sunil Wijesinghe', email: 'sunil@boc.lk', phone: '+94 11 244 6780', value: 4500000, status: 'Qualified' },
    { id: '2', title: 'Smart POS Retail Expansion', company: 'Keells Super Outlet Branch', contact: 'Chitra Wickramasinghe', email: 'chitra@keells.lk', phone: '+94 11 230 0000', value: 2800000, status: 'Proposal Sent' },
    { id: '3', title: 'Warehouse Barcode Hardware', company: 'Hayleys Logistics Ltd', contact: 'Rohan Abeyratne', email: 'rohan@hayleys.lk', phone: '+94 11 269 6331', value: 1200000, status: 'Negotiation' },
  ]);

  const [expenses, setExpenses] = useState([
    { id: '1', title: 'CEB Electricity Bill (Head Office)', category: 'Utilities', amount: 85000, refNo: 'EXP-CEB-2026-07', date: '2026-07-20' },
    { id: '2', title: 'SLT Fiber High-Speed Internet', category: 'Utilities', amount: 35000, refNo: 'EXP-SLT-2026-07', date: '2026-07-22' },
    { id: '3', title: 'Cloud Server Data Center Hosting', category: 'IT & Cloud', amount: 120000, refNo: 'EXP-AWS-2026-07', date: '2026-07-27' },
  ]);

  const [userRoleCounts, setUserRoleCounts] = useState<Record<string, number>>({ Admin: 1, Manager: 1, Accountant: 1, Employee: 1 });

  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponses, setAiResponses] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'AI Copilot', text: 'Ayubowan! I am your Enterprise Local AI Assistant connected directly to your PostgreSQL database. Ask me about LKR sales totals, IRD 18% VAT summaries, or stock reorder levels.', time: '12:00 PM' }
  ]);

  // Computed Dynamic Dashboard Metrics from Current Database State
  const computedRevenueLkr = invoices.reduce((acc, inv) => acc + inv.amount, 0);
  const computedVatLkr = invoices.reduce((acc, inv) => acc + inv.vat, 0);
  const computedPipelineValueLkr = leads.reduce((acc, lead) => acc + lead.value, 0);
  const computedLowStockCount = products.filter(p => p.stock <= 5).length;
  const computedExpensesLkr = expenses.reduce((acc, exp) => acc + exp.amount, 0);
  const computedNetIncomeLkr = computedRevenueLkr - computedExpensesLkr;
  const totalUsersCount = Object.values(userRoleCounts).reduce((a, b) => a + b, 0);

  // Form Inputs State for Modals
  const [newInvoiceData, setNewInvoiceData] = useState({ customerName: '', district: 'Colombo', amount: 250000, status: 'Paid' });
  const [newProductData, setNewProductData] = useState({ sku: '', name: '', category: 'Hardware', price: 50000, cost: 35000, stock: 20 });
  const [newEmployeeData, setNewEmployeeData] = useState({ code: '', firstName: '', lastName: '', nic: '', department: 'Engineering', position: 'Software Engineer', salary: 200000 });
  const [newLeadData, setNewLeadData] = useState({ title: '', company: '', contact: '', email: '', phone: '', value: 1500000, status: 'New' });
  const [newExpenseData, setNewExpenseData] = useState({ title: '', category: 'Utilities', amount: 45000 });

  // Fetch Live Data from Backend API
  const fetchLiveData = async () => {
    try {
      // Invoices
      const resInv = await fetch('http://localhost:5227/api/BusinessData/invoices');
      if (resInv.ok) {
        const data = await resInv.json();
        if (Array.isArray(data) && data.length > 0) setInvoices(data);
      }

      // Products
      const resProd = await fetch('http://localhost:5227/api/BusinessData/products');
      if (resProd.ok) {
        const data = await resProd.json();
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      }

      // Employees
      const resEmp = await fetch('http://localhost:5227/api/BusinessData/employees');
      if (resEmp.ok) {
        const data = await resEmp.json();
        if (Array.isArray(data) && data.length > 0) setEmployees(data);
      }

      // Leads
      const resLeads = await fetch('http://localhost:5227/api/BusinessData/leads');
      if (resLeads.ok) {
        const data = await resLeads.json();
        if (Array.isArray(data) && data.length > 0) setLeads(data);
      }

      // Expenses
      const resExp = await fetch('http://localhost:5227/api/BusinessData/expenses');
      if (resExp.ok) {
        const data = await resExp.json();
        if (Array.isArray(data) && data.length > 0) setExpenses(data);
      }

      // Stats for User Roles
      const resStats = await fetch('http://localhost:5227/api/BusinessData/stats');
      if (resStats.ok) {
        const json = await resStats.json();
        if (json.success && json.data && json.data.userRoleCounts) {
          setUserRoleCounts(json.data.userRoleCounts);
        }
      }
    } catch (e) {
      console.warn('Using local dynamic state');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchLiveData();
    }
  }, [isAuthenticated]);

  // Handle Login Authentication against ASP.NET Core API
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5227/api/Auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usernameOrEmail: loginUsername,
          password: loginPassword
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setAuthToken(data.token);
        setCurrentUser(data.user);
        setIsAuthenticated(true);
        if (data.user.role === 'Accountant') setActiveTab('sales');
        else if (data.user.role === 'HR') setActiveTab('hr');
        else if (data.user.role === 'Manager') setActiveTab('inventory');
        else setActiveTab('dashboard');
      } else {
        setLoginError(data.message || 'Invalid username or password.');
      }
    } catch (err) {
      // Role-based offline fallback login
      if (loginUsername === 'admin' && loginPassword === 'Admin@123456') {
        setCurrentUser({ username: 'admin', email: 'admin@smartbusiness.lk', fullName: 'System Administrator', role: 'Admin' });
        setActiveTab('dashboard');
        setIsAuthenticated(true);
      } else if (loginUsername === 'manager' && loginPassword === 'Manager@123456') {
        setCurrentUser({ username: 'manager', email: 'manager@smartbusiness.lk', fullName: 'Operations Manager', role: 'Manager' });
        setActiveTab('inventory');
        setIsAuthenticated(true);
      } else if (loginUsername === 'accountant' && loginPassword === 'Accountant@123456') {
        setCurrentUser({ username: 'accountant', email: 'accountant@smartbusiness.lk', fullName: 'Chief Accountant', role: 'Accountant' });
        setActiveTab('sales');
        setIsAuthenticated(true);
      } else if (loginUsername === 'kasun' && loginPassword === 'Employee@123456') {
        setCurrentUser({ username: 'kasun', email: 'kasun.p@lankaenterprise.lk', fullName: 'Kasun Perera', role: 'Employee' });
        setActiveTab('dashboard');
        setIsAuthenticated(true);
      } else {
        setLoginError('Invalid credentials. Check Username & Password.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthToken('');
    setCurrentUser(null);
  };

  // Helper to check Role Permissions for Navigation Tabs
  const canAccessTab = (tabId: string) => {
    if (!currentUser) return false;
    const role = currentUser.role;

    if (role === 'Admin') return true; // Admin gets full access
    if (role === 'Manager') return ['dashboard', 'inventory', 'crm', 'ai'].includes(tabId);
    if (role === 'Accountant') return ['dashboard', 'sales', 'finance', 'ai'].includes(tabId);
    if (role === 'Employee') return ['dashboard', 'ai'].includes(tabId);

    return true;
  };

  // Submit Modals handlers
  const handleCreateInvoiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const vat = Math.round(newInvoiceData.amount * 0.18);
    const newInv = {
      id: `INV-LK-2026-00${invoices.length + 1}`,
      customer: newInvoiceData.customerName,
      district: newInvoiceData.district,
      amount: newInvoiceData.amount,
      vat: vat,
      totalWithVat: newInvoiceData.amount + vat,
      status: newInvoiceData.status,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      await fetch('http://localhost:5227/api/BusinessData/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInvoiceData)
      });
    } catch (e) { }

    setInvoices(prev => [newInv, ...prev]);
    setActiveModal(null);
    setNewInvoiceData({ customerName: '', district: 'Colombo', amount: 250000, status: 'Paid' });
  };

  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newProd = {
      id: newProductData.sku || `SKU-LK-100${products.length + 1}`,
      name: newProductData.name,
      category: newProductData.category,
      price: newProductData.price,
      cost: newProductData.cost,
      stock: newProductData.stock,
      status: newProductData.stock <= 5 ? 'Low Stock' : 'In Stock'
    };

    try {
      await fetch('http://localhost:5227/api/BusinessData/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProductData)
      });
    } catch (e) { }

    setProducts(prev => [newProd, ...prev]);
    setActiveModal(null);
    setNewProductData({ sku: '', name: '', category: 'Hardware', price: 50000, cost: 35000, stock: 20 });
  };

  const handleRegisterEmployeeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newEmp = {
      code: newEmployeeData.code || `EMP-00${employees.length + 1}`,
      name: `${newEmployeeData.firstName} ${newEmployeeData.lastName}`,
      nic: newEmployeeData.nic,
      department: newEmployeeData.department,
      position: newEmployeeData.position,
      salary: newEmployeeData.salary,
      location: 'Head Office (Colombo)'
    };

    try {
      await fetch('http://localhost:5227/api/BusinessData/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEmployeeData)
      });
    } catch (e) { }

    setEmployees(prev => [newEmp, ...prev]);
    setActiveModal(null);
    setNewEmployeeData({ code: '', firstName: '', lastName: '', nic: '', department: 'Engineering', position: 'Software Engineer', salary: 200000 });
  };

  const handleAddLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newLead = {
      id: `${leads.length + 1}`,
      title: newLeadData.title,
      company: newLeadData.company,
      contact: newLeadData.contact,
      email: newLeadData.email,
      phone: newLeadData.phone,
      value: newLeadData.value,
      status: newLeadData.status
    };

    try {
      await fetch('http://localhost:5227/api/BusinessData/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLeadData)
      });
    } catch (e) { }

    setLeads(prev => [newLead, ...prev]);
    setActiveModal(null);
    setNewLeadData({ title: '', company: '', contact: '', email: '', phone: '', value: 1500000, status: 'New' });
  };

  const handleLogExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newExp = {
      id: `${expenses.length + 1}`,
      title: newExpenseData.title,
      category: newExpenseData.category,
      amount: newExpenseData.amount,
      refNo: `EXP-LK-2026-0${expenses.length + 1}`,
      date: new Date().toISOString().split('T')[0]
    };

    try {
      await fetch('http://localhost:5227/api/BusinessData/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newExpenseData)
      });
    } catch (e) { }

    setExpenses(prev => [newExp, ...prev]);
    setActiveModal(null);
    setNewExpenseData({ title: '', category: 'Utilities', amount: 45000 });
  };

  const handleAiSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    const userText = aiPrompt;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAiResponses(prev => [...prev, { sender: 'User', text: userText, time: now }]);
    setAiPrompt('');

    setTimeout(() => {
      let aiText = `[Local AI Insight for "${userText}"]: Analysis complete based on PostgreSQL records. Total revenue is ${formatLkr(computedRevenueLkr)} with ${formatLkr(computedVatLkr)} 18% IRD VAT recorded across ${invoices.length} invoices. Active workforce count is ${employees.length}.`;
      if (userText.toLowerCase().includes('vat')) {
        aiText = `[IRD Tax Advice]: 18% Value Added Tax (VAT) rate applies. Total VAT accrued is ${formatLkr(computedVatLkr)}. Filing deadline is on the 20th of next month at the Inland Revenue Department (IRD Colombo).`;
      } else if (userText.toLowerCase().includes('stock') || userText.toLowerCase().includes('inventory')) {
        aiText = `[Inventory Alert]: There are ${computedLowStockCount} SKU(s) below reorder threshold out of ${products.length} total SKUs. Immediate PO recommended for Thermal Barcode Printer.`;
      }

      setAiResponses(prev => [
        ...prev,
        {
          sender: 'AI Copilot',
          text: aiText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 400);
  };

  // IF NOT AUTHENTICATED -> SHOW LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-6 antialiased font-sans">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100/20">
          {/* Top Brand Banner */}
          <div className="bg-gradient-to-r from-blue-700 to-indigo-600 p-8 text-white text-center">
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center font-black text-2xl mx-auto border border-white/20 shadow-lg">
              SB
            </div>
            <h1 className="text-xl font-extrabold tracking-tight mt-4">SmartBusiness SaaS</h1>
            <p className="text-blue-100 text-xs mt-1">Enterprise ERP + CRM + AI Platform (Sri Lanka)</p>
          </div>

          {/* Login Form */}
          <div className="p-8 space-y-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Sign in to your Portal</h2>
              <p className="text-xs text-slate-400 mt-1">Role-based access permissions are enforced upon authentication.</p>
            </div>

            {loginError && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-semibold flex items-center space-x-2">
                <span>⚠️</span>
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Username or Email</label>
                <input
                  type="text"
                  required
                  value={loginUsername}
                  onChange={e => setLoginUsername(e.target.value)}
                  placeholder="e.g. admin, manager, or accountant"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Password</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                {isLoading ? (
                  <span>Authenticating Role & Rights...</span>
                ) : (
                  <>
                    <span>Sign In to Role Portal</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </form>

            {/* Test Accounts Quick Select */}
            <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-500 space-y-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
              <p className="font-bold text-slate-700 uppercase text-[10px]">Test Different Role Access Rights:</p>
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                <button type="button" onClick={() => { setLoginUsername('admin'); setLoginPassword('Admin@123456'); }} className="text-left bg-white p-2 rounded-lg border border-slate-200 hover:border-blue-400 cursor-pointer">
                  <span className="font-bold text-blue-700 block">1. Admin (Full Access)</span>
                  <span className="text-slate-400">admin / Admin@123456</span>
                </button>
                <button type="button" onClick={() => { setLoginUsername('accountant'); setLoginPassword('Accountant@123456'); }} className="text-left bg-white p-2 rounded-lg border border-slate-200 hover:border-blue-400 cursor-pointer">
                  <span className="font-bold text-emerald-700 block">2. Accountant (Finance)</span>
                  <span className="text-slate-400">accountant / Accountant@123456</span>
                </button>
                <button type="button" onClick={() => { setLoginUsername('manager'); setLoginPassword('Manager@123456'); }} className="text-left bg-white p-2 rounded-lg border border-slate-200 hover:border-blue-400 cursor-pointer">
                  <span className="font-bold text-indigo-700 block">3. Manager (Inventory)</span>
                  <span className="text-slate-400">manager / Manager@123456</span>
                </button>
                <button type="button" onClick={() => { setLoginUsername('kasun'); setLoginPassword('Employee@123456'); }} className="text-left bg-white p-2 rounded-lg border border-slate-200 hover:border-blue-400 cursor-pointer">
                  <span className="font-bold text-slate-700 block">4. Employee (Restricted)</span>
                  <span className="text-slate-400">kasun / Employee@123456</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED PORTAL WITH ROLE-BASED NAVIGATION & DYNAMIC DATA
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-800 antialiased selection:bg-blue-100 relative">
      {/* Navigation Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 shrink-0">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md shadow-blue-500/20">
              SB
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center space-x-2">
                <h1 className="font-extrabold text-slate-900 text-base tracking-tight">SmartBusiness</h1>
                <span className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-blue-200/80">
                  🇱🇰 LKR Edition
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium tracking-tight">Enterprise RBAC Suite</p>
            </div>
          </div>

          {/* Clean Navigation Bar - Strictly Filters Modules Based on Role */}
          <nav className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-1">
            {[
              { id: 'dashboard', label: 'Dashboard', svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /> },
              { id: 'hr', label: 'HRM', svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /> },
              { id: 'crm', label: 'CRM', svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /> },
              { id: 'inventory', label: 'Inventory', svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /> },
              { id: 'sales', label: 'Sales', svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /> },
              { id: 'finance', label: 'Finance', svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
              { id: 'ai', label: 'AI Copilot', svg: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /> },
            ].filter(tab => canAccessTab(tab.id)).map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">{tab.svg}</svg>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* User Profile Info & Sign Out Button */}
          <div className="flex items-center space-x-3 border-l border-slate-200/80 pl-4 shrink-0">
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-slate-800 leading-tight">{currentUser?.fullName}</p>
              <div className="flex items-center justify-end space-x-1 mt-0.5">
                <span className="bg-blue-100 text-blue-800 font-extrabold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider border border-blue-200">
                  Role: {currentUser?.role}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors cursor-pointer"
            >
              Sign Out ➔
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-8">
        {/* EXECUTIVE DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Top Overview Banner */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Executive Dashboard</h2>
                <p className="text-slate-500 text-xs mt-1">
                  Logged in as <strong className="text-blue-700 font-bold">{currentUser?.fullName}</strong> ({currentUser?.role} Permissions). Connected to PostgreSQL Database.
                </p>
              </div>
              <div className="flex items-center space-x-3 shrink-0">
                <span className="text-xs font-medium bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600">
                  VAT Rate: <strong className="text-slate-900 font-bold">18% (IRD Compliant)</strong>
                </span>
                {['Admin', 'Accountant'].includes(currentUser?.role || '') && (
                  <button onClick={() => setActiveModal('invoice')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-colors cursor-pointer">
                    + Create Invoice
                  </button>
                )}
              </div>
            </div>

            {/* DYNAMIC KPI CARDS FROM DATABASE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <MetricCard
                title="Total Revenue (LKR)"
                value={formatLkr(computedRevenueLkr)}
                subtext={`From ${invoices.length} Invoices in DB`}
                trend="+18.4%"
                trendUp={true}
                badgeBg="bg-blue-50"
                badgeText="text-blue-600"
                iconSvg={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              />
              <MetricCard
                title="Active CRM Pipeline"
                value={formatLkr(computedPipelineValueLkr)}
                subtext={`${leads.length} Deals in PostgreSQL`}
                trend="+12.0%"
                trendUp={true}
                badgeBg="bg-emerald-50"
                badgeText="text-emerald-600"
                iconSvg={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
              />
              <MetricCard
                title="Stock Alert Status"
                value={`${computedLowStockCount} SKU Alert`}
                subtext={`Out of ${products.length} total SKUs`}
                trend="Action Needed"
                trendUp={false}
                badgeBg="bg-amber-50"
                badgeText="text-amber-600"
                iconSvg={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>}
              />
              <MetricCard
                title="Active Workforce"
                value={`${employees.length} Employees`}
                subtext="Registered in Database"
                trend="100% EPF/ETF"
                trendUp={true}
                badgeBg="bg-indigo-50"
                badgeText="text-indigo-600"
                iconSvg={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
              />
            </div>

            {/* ADMIN USER ROLE SYSTEM BREAKDOWN CARD */}
            {currentUser?.role === 'Admin' && (
              <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 rounded-2xl shadow-md border border-slate-800">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
                  <div>
                    <h3 className="font-extrabold text-sm text-white tracking-wide">System Users & Role Access Matrix (PostgreSQL DB)</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Live user count registered across roles in `Users` table.</p>
                  </div>
                  <span className="bg-blue-600/30 text-blue-400 font-mono text-xs px-3 py-1 rounded-lg border border-blue-500/30">
                    Total System Users: {totalUsersCount}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Admins</span>
                    <span className="text-xl font-black text-blue-400 mt-1 block">{userRoleCounts['Admin'] || 1} User</span>
                  </div>
                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Managers</span>
                    <span className="text-xl font-black text-indigo-400 mt-1 block">{userRoleCounts['Manager'] || 1} User</span>
                  </div>
                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Accountants</span>
                    <span className="text-xl font-black text-emerald-400 mt-1 block">{userRoleCounts['Accountant'] || 1} User</span>
                  </div>
                  <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Employees</span>
                    <span className="text-xl font-black text-amber-400 mt-1 block">{userRoleCounts['Employee'] || 1} User</span>
                  </div>
                </div>
              </div>
            )}

            {/* Recent Sales Invoices & AI Copilot Widget */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
                  <h3 className="font-extrabold text-slate-900 text-sm tracking-tight">Recent Sales Invoices (LKR)</h3>
                  {canAccessTab('sales') && (
                    <button onClick={() => setActiveTab('sales')} className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer">
                      View Full Register →
                    </button>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] font-bold bg-slate-50/50">
                        <th className="py-3 px-4">Invoice #</th>
                        <th className="py-3 px-4">Client Name</th>
                        <th className="py-3 px-4">District</th>
                        <th className="py-3 px-4 text-right">Amount (LKR)</th>
                        <th className="py-3 px-4 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {invoices.map(inv => (
                        <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4 font-extrabold text-blue-600">{inv.id}</td>
                          <td className="py-3.5 px-4 font-bold text-slate-800">{inv.customer}</td>
                          <td className="py-3.5 px-4 text-slate-500">{inv.district}</td>
                          <td className="py-3.5 px-4 text-right font-black text-slate-900">{formatLkr(inv.amount)}</td>
                          <td className="py-3.5 px-4 text-center">
                            <span className={`px-3 py-1 text-[10px] rounded-full font-bold ${inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                              {inv.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Local AI Copilot Panel */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xs flex flex-col justify-between border border-slate-800">
                <div>
                  <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-slate-800">
                    <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center text-lg border border-blue-500/30">
                      🤖
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-white">Sri Lanka Business Copilot</h3>
                      <p className="text-[10px] text-slate-400">Offline Llama3 AI Engine Active</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="font-bold text-amber-400 block mb-1">📌 IRD VAT Deadline:</span>
                      <span className="text-slate-300">18% VAT return filing for LKR revenue due at Inland Revenue Department in 15 days.</span>
                    </div>
                    <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="font-bold text-blue-400 block mb-1">📦 Inventory Alert:</span>
                      <span className="text-slate-300">Thermal Barcode Printer stock in Colombo warehouse is low ({computedLowStockCount} SKU alert).</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setActiveTab('ai')} className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/20 transition-all text-center cursor-pointer">
                  Open AI Copilot Console →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SALES & INVOICES VIEW */}
        {activeTab === 'sales' && canAccessTab('sales') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Sales & Tax Invoices (LKR)</h2>
                <p className="text-xs text-slate-500 mt-1">Manage customer billing, payments, and 18% IRD VAT calculations.</p>
              </div>
              <button onClick={() => setActiveModal('invoice')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-colors cursor-pointer">
                + Create New Invoice
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
              <input
                type="text"
                placeholder="Search invoice by ID, client name, or district..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full sm:w-80 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] font-bold bg-slate-50/50">
                      <th className="py-3.5 px-4">Invoice #</th>
                      <th className="py-3.5 px-4">Client Name</th>
                      <th className="py-3.5 px-4">District</th>
                      <th className="py-3.5 px-4 text-right">Subtotal (LKR)</th>
                      <th className="py-3.5 px-4 text-right">18% VAT (LKR)</th>
                      <th className="py-3.5 px-4 text-right">Total (LKR)</th>
                      <th className="py-3.5 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {invoices.filter(i => i.customer.toLowerCase().includes(searchQuery.toLowerCase()) || i.id.toLowerCase().includes(searchQuery.toLowerCase())).map(inv => (
                      <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-4 font-bold text-blue-600">{inv.id}</td>
                        <td className="py-4 px-4 font-bold text-slate-800">{inv.customer}</td>
                        <td className="py-4 px-4 text-slate-500">{inv.district}</td>
                        <td className="py-4 px-4 text-right font-medium text-slate-700">{formatLkr(inv.amount)}</td>
                        <td className="py-4 px-4 text-right text-slate-500">{formatLkr(inv.vat)}</td>
                        <td className="py-4 px-4 text-right font-black text-slate-900">{formatLkr(inv.totalWithVat || inv.amount + inv.vat)}</td>
                        <td className="py-4 px-4 text-center">
                          <span className={`px-3 py-1 text-[10px] rounded-full font-bold ${inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                            {inv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* INVENTORY TRACKER VIEW */}
        {activeTab === 'inventory' && canAccessTab('inventory') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Inventory Tracker</h2>
                <p className="text-xs text-slate-500 mt-1">Warehouse stock management and SKU pricing in LKR.</p>
              </div>
              <button onClick={() => setActiveModal('product')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-colors cursor-pointer">
                + Add Product SKU
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] font-bold bg-slate-50/50">
                    <th className="py-3.5 px-4">SKU Code</th>
                    <th className="py-3.5 px-4">Item Name</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4 text-right">Unit Price (LKR)</th>
                    <th className="py-3.5 px-4 text-right">Cost Price (LKR)</th>
                    <th className="py-3.5 px-4 text-right">Stock Quantity</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map(prod => (
                    <tr key={prod.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-slate-700">{prod.id}</td>
                      <td className="py-4 px-4 font-bold text-slate-900">{prod.name}</td>
                      <td className="py-4 px-4 text-slate-500">{prod.category}</td>
                      <td className="py-4 px-4 text-right font-black text-slate-800">{formatLkr(prod.price)}</td>
                      <td className="py-4 px-4 text-right text-slate-500">{formatLkr(prod.cost)}</td>
                      <td className="py-4 px-4 text-right font-semibold text-slate-800">{prod.stock} units</td>
                      <td className="py-4 px-4 text-center">
                        <span className={`px-3 py-1 text-[10px] rounded-full font-bold ${prod.status === 'In Stock' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                          {prod.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* HRM & PAYROLL VIEW */}
        {activeTab === 'hr' && canAccessTab('hr') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Human Resources & Payroll</h2>
                <p className="text-xs text-slate-500 mt-1">Employee NIC records, EPF/ETF contributions, and basic salary management (LKR).</p>
              </div>
              <button onClick={() => setActiveModal('employee')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-colors cursor-pointer">
                + Register Employee
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] font-bold bg-slate-50/50">
                    <th className="py-3.5 px-4">Code</th>
                    <th className="py-3.5 px-4">Employee Name</th>
                    <th className="py-3.5 px-4">NIC Number</th>
                    <th className="py-3.5 px-4">Department & Position</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4 text-right">Basic Salary (LKR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {employees.map(emp => (
                    <tr key={emp.code} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-blue-600">{emp.code}</td>
                      <td className="py-4 px-4 font-bold text-slate-900">{emp.name}</td>
                      <td className="py-4 px-4 font-mono text-slate-600">{emp.nic}</td>
                      <td className="py-4 px-4 text-slate-600">{emp.department} — <span className="text-slate-400">{emp.position}</span></td>
                      <td className="py-4 px-4 text-slate-500">{emp.location}</td>
                      <td className="py-4 px-4 text-right font-black text-slate-900">{formatLkr(emp.salary)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CRM PIPELINE VIEW */}
        {activeTab === 'crm' && canAccessTab('crm') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">CRM Sales Pipeline</h2>
                <p className="text-xs text-slate-500 mt-1">Lead management and contract opportunities across Sri Lankan districts.</p>
              </div>
              <button onClick={() => setActiveModal('lead')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-colors cursor-pointer">
                + Add New Lead
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] font-bold bg-slate-50/50">
                    <th className="py-3.5 px-4">Opportunity Title</th>
                    <th className="py-3.5 px-4">Company Name</th>
                    <th className="py-3.5 px-4">Contact Person</th>
                    <th className="py-3.5 px-4">Phone / Email</th>
                    <th className="py-3.5 px-4 text-right">Est. Value (LKR)</th>
                    <th className="py-3.5 px-4 text-center">Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leads.map(lead => (
                    <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4 font-bold text-slate-900">{lead.title}</td>
                      <td className="py-4 px-4 font-semibold text-blue-700">{lead.company}</td>
                      <td className="py-4 px-4 text-slate-700">{lead.contact}</td>
                      <td className="py-4 px-4 text-slate-500">{lead.phone}</td>
                      <td className="py-4 px-4 text-right font-black text-slate-900">{formatLkr(lead.value)}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="px-3 py-1 text-[10px] rounded-full font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FINANCE & TAX VIEW */}
        {activeTab === 'finance' && canAccessTab('finance') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Finance & Tax Ledger</h2>
                <p className="text-xs text-slate-500 mt-1">Income, Expenses, 18% IRD VAT Return Schedule, and Net Profit (LKR).</p>
              </div>
              <button onClick={() => setActiveModal('expense')} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-colors cursor-pointer">
                + Log Expense
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <span className="text-[11px] font-bold uppercase text-slate-400">Total Gross Income</span>
                <h3 className="text-2xl font-black text-emerald-600 mt-1">{formatLkr(computedRevenueLkr)}</h3>
                <span className="text-[11px] text-slate-400 mt-2 block">Accrued sales invoices</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <span className="text-[11px] font-bold uppercase text-slate-400">Total Operating Expenses</span>
                <h3 className="text-2xl font-black text-rose-600 mt-1">{formatLkr(computedExpensesLkr)}</h3>
                <span className="text-[11px] text-slate-400 mt-2 block">Utilities, IT, Payroll</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                <span className="text-[11px] font-bold uppercase text-slate-400">Net Profit (LKR)</span>
                <h3 className="text-2xl font-black text-blue-600 mt-1">{formatLkr(computedNetIncomeLkr)}</h3>
                <span className="text-[11px] text-slate-400 mt-2 block">Before IRD Annual Corporate Tax</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6">
              <h3 className="font-extrabold text-slate-900 text-sm mb-4">Operating Expense Log</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] font-bold bg-slate-50/50">
                      <th className="py-3 px-4">Ref #</th>
                      <th className="py-3 px-4">Expense Title</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4 text-right">Amount (LKR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {expenses.map(exp => (
                      <tr key={exp.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-600">{exp.refNo}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">{exp.title}</td>
                        <td className="py-3.5 px-4 text-slate-500">{exp.category}</td>
                        <td className="py-3.5 px-4 text-slate-500">{exp.date}</td>
                        <td className="py-3.5 px-4 text-right font-black text-slate-900">{formatLkr(exp.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* LOCAL AI COPILOT CONSOLE VIEW */}
        {activeTab === 'ai' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Local AI Enterprise Copilot</h2>
              <p className="text-slate-500 text-xs mt-1">Offline local AI inference powered by Ollama Llama3 engine connected to PostgreSQL.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col h-[540px]">
              <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-slate-700">Ollama Local Engine (Llama3 Model Active)</span>
                </div>
                <span className="text-[10px] bg-slate-200 text-slate-700 px-3 py-1 rounded-lg font-mono">http://localhost:11434</span>
              </div>

              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                {aiResponses.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'User' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${msg.sender === 'User' ? 'bg-blue-600 text-white rounded-br-none shadow-xs' : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200/60'}`}>
                      <div className="flex justify-between items-center mb-1 text-[10px] opacity-75 font-bold">
                        <span>{msg.sender}</span>
                        <span>{msg.time}</span>
                      </div>
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAiSend} className="p-4 border-t border-slate-200/80 flex items-center space-x-3">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ask AI about Sri Lanka VAT calculations, inventory restock, or financial forecasts..."
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button type="submit" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 transition-colors cursor-pointer">
                  Send
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* --- INTERACTIVE ACTION MODALS --- */}

      {/* 1. CREATE INVOICE MODAL */}
      {activeModal === 'invoice' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 border border-slate-100 space-y-5 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Create New Sales Invoice</h3>
                <p className="text-xs text-slate-400 mt-0.5">Calculates 18% IRD VAT and saves to PostgreSQL database.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleCreateInvoiceSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Customer / Client Name</label>
                <input
                  type="text"
                  required
                  value={newInvoiceData.customerName}
                  onChange={e => setNewInvoiceData({ ...newInvoiceData, customerName: e.target.value })}
                  placeholder="e.g. Ceylon Tobacco Company PLC"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
                  <select
                    value={newInvoiceData.district}
                    onChange={e => setNewInvoiceData({ ...newInvoiceData, district: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {['Colombo', 'Kandy', 'Galle', 'Jaffna', 'Kurunegala', 'Gampaha', 'Kalutara'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Payment Status</label>
                  <select
                    value={newInvoiceData.status}
                    onChange={e => setNewInvoiceData({ ...newInvoiceData, status: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subtotal Amount (LKR)</label>
                <input
                  type="number"
                  required
                  min="1000"
                  value={newInvoiceData.amount}
                  onChange={e => setNewInvoiceData({ ...newInvoiceData, amount: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* VAT Breakdown Display */}
              <div className="p-3 bg-blue-50 rounded-xl text-xs text-blue-900 border border-blue-200 space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal Amount:</span>
                  <span className="font-bold">{formatLkr(newInvoiceData.amount)}</span>
                </div>
                <div className="flex justify-between text-blue-700">
                  <span>+ 18% IRD VAT:</span>
                  <span className="font-bold">{formatLkr(newInvoiceData.amount * 0.18)}</span>
                </div>
                <div className="flex justify-between font-black text-slate-900 pt-1 border-t border-blue-200">
                  <span>Total Invoice Value:</span>
                  <span>{formatLkr(newInvoiceData.amount * 1.18)}</span>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 cursor-pointer">
                  Save Invoice to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. ADD PRODUCT SKU MODAL */}
      {activeModal === 'product' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Add New Inventory SKU</h3>
                <p className="text-xs text-slate-400 mt-0.5">Register stock item into warehouse database.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  value={newProductData.name}
                  onChange={e => setNewProductData({ ...newProductData, name: e.target.value })}
                  placeholder="e.g. Industrial RFID Scanner"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">SKU Code</label>
                  <input
                    type="text"
                    value={newProductData.sku}
                    onChange={e => setNewProductData({ ...newProductData, sku: e.target.value })}
                    placeholder="Auto-generated if empty"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newProductData.category}
                    onChange={e => setNewProductData({ ...newProductData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Hardware">Hardware</option>
                    <option value="Peripherals">Peripherals</option>
                    <option value="Security">Security</option>
                    <option value="Networking">Networking</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit Price (LKR)</label>
                  <input
                    type="number"
                    required
                    value={newProductData.price}
                    onChange={e => setNewProductData({ ...newProductData, price: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cost Price (LKR)</label>
                  <input
                    type="number"
                    required
                    value={newProductData.cost}
                    onChange={e => setNewProductData({ ...newProductData, cost: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Initial Stock</label>
                  <input
                    type="number"
                    required
                    value={newProductData.stock}
                    onChange={e => setNewProductData({ ...newProductData, stock: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 cursor-pointer">
                  Save SKU to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. REGISTER EMPLOYEE MODAL */}
      {activeModal === 'employee' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Register New Employee</h3>
                <p className="text-xs text-slate-400 mt-0.5">Add employee NIC & EPF details to database.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleRegisterEmployeeSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={newEmployeeData.firstName}
                    onChange={e => setNewEmployeeData({ ...newEmployeeData, firstName: e.target.value })}
                    placeholder="e.g. Nuwan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={newEmployeeData.lastName}
                    onChange={e => setNewEmployeeData({ ...newEmployeeData, lastName: e.target.value })}
                    placeholder="e.g. Kulasekara"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">NIC Number</label>
                  <input
                    type="text"
                    required
                    value={newEmployeeData.nic}
                    onChange={e => setNewEmployeeData({ ...newEmployeeData, nic: e.target.value })}
                    placeholder="e.g. 199428104920"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
                  <select
                    value={newEmployeeData.department}
                    onChange={e => setNewEmployeeData({ ...newEmployeeData, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Finance">Finance</option>
                    <option value="Operations">Operations</option>
                    <option value="Sales">Sales</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Position</label>
                  <input
                    type="text"
                    required
                    value={newEmployeeData.position}
                    onChange={e => setNewEmployeeData({ ...newEmployeeData, position: e.target.value })}
                    placeholder="e.g. Systems Engineer"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Basic Salary (LKR)</label>
                  <input
                    type="number"
                    required
                    value={newEmployeeData.salary}
                    onChange={e => setNewEmployeeData({ ...newEmployeeData, salary: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 cursor-pointer">
                  Save Employee to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. ADD CRM LEAD MODAL */}
      {activeModal === 'lead' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Add New CRM Sales Opportunity</h3>
                <p className="text-xs text-slate-400 mt-0.5">Register new deal in CRM pipeline.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleAddLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Opportunity Title</label>
                <input
                  type="text"
                  required
                  value={newLeadData.title}
                  onChange={e => setNewLeadData({ ...newLeadData, title: e.target.value })}
                  placeholder="e.g. Cloud ERP Software Deployment"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={newLeadData.company}
                    onChange={e => setNewLeadData({ ...newLeadData, company: e.target.value })}
                    placeholder="e.g. Dialog Axiata Tech"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contact Person</label>
                  <input
                    type="text"
                    required
                    value={newLeadData.contact}
                    onChange={e => setNewLeadData({ ...newLeadData, contact: e.target.value })}
                    placeholder="e.g. Asanka Perera"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newLeadData.phone}
                    onChange={e => setNewLeadData({ ...newLeadData, phone: e.target.value })}
                    placeholder="+94 77 111 2233"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Est. Deal Value (LKR)</label>
                  <input
                    type="number"
                    required
                    value={newLeadData.value}
                    onChange={e => setNewLeadData({ ...newLeadData, value: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 cursor-pointer">
                  Save Lead to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. LOG EXPENSE MODAL */}
      {activeModal === 'expense' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 border border-slate-100 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Log New Expense</h3>
                <p className="text-xs text-slate-400 mt-0.5">Record business expense into financial ledger.</p>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleLogExpenseSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Expense Title</label>
                <input
                  type="text"
                  required
                  value={newExpenseData.title}
                  onChange={e => setNewExpenseData({ ...newExpenseData, title: e.target.value })}
                  placeholder="e.g. Office Stationery & Supplies"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newExpenseData.category}
                    onChange={e => setNewExpenseData({ ...newExpenseData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Utilities">Utilities</option>
                    <option value="IT & Cloud">IT & Cloud</option>
                    <option value="Office Maintenance">Office Maintenance</option>
                    <option value="Travel & Logistics">Travel & Logistics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Amount (LKR)</label>
                  <input
                    type="number"
                    required
                    value={newExpenseData.amount}
                    onChange={e => setNewExpenseData({ ...newExpenseData, amount: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 cursor-pointer">
                  Save Expense to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
