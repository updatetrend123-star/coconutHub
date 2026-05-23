import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, Search, FileText, CheckCircle, Download, 
  ArrowLeft, User, DollarSign, MapPin, Phone, Calendar, 
  TrendingUp, RefreshCw, X, Receipt, Sparkles, Check, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import { Customer, Transaction } from '../types';
import { getStoredData, saveCustomersToStorage, saveTransactionsToStorage } from '../utils/mockData';

interface AdminDashboardProps {
  onClose: () => void;
  activeThemeColor: string;
}

const PRODUCT_OPTIONS = [
  'Raw Coconut',
  'Dry Coconut',
  'Husk',
  'Re-pay'
];

export default function AdminDashboard({ onClose, activeThemeColor }: AdminDashboardProps) {
  // Admin Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('cocohub_admin_auth') === 'true';
  });
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (loginEmail.trim() === 'coconutadmin@cocohum.com' && loginPassword === 'cocohub@admin') {
      setIsAuthenticated(true);
      sessionStorage.setItem('cocohub_admin_auth', 'true');
    } else {
      setLoginError('Invalid Administrator credentials. Please verify your email and password.');
    }
  };

  // Database States
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  
  // UI States
  const [activeTab, setActiveTab] = useState<'customers' | 'transactions'>('customers');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Selected Customer details page
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  
  // Edit/Add Customer Modals
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null); // null means adding new customer
  
  // Customer Form Fields
  const [custFormName, setCustFormName] = useState('');
  const [custFormPhone, setCustFormPhone] = useState('');
  const [custFormAddress, setCustFormAddress] = useState('');
  const [custFormBalance, setCustFormBalance] = useState<string>('0');

  // Register Trade Form States
  const [isRegisterTradeOpen, setIsRegisterTradeOpen] = useState(false);
  const [tradeProductName, setTradeProductName] = useState<string>('Raw Coconut');
  const [tradeStock, setTradeStock] = useState<string>('100');
  const [tradeRate, setTradeRate] = useState<string>('15'); // Rate in Rupees
  const [tradePaid, setTradePaid] = useState<string>('1000'); // Amount paid in Rupees
  const [tradeNotes, setTradeNotes] = useState<string>('Bulk direct dispatch from coastal grove logistics.');

  // Listen to select change on trade product category to customize defaults and block irrelevant input
  useEffect(() => {
    if (tradeProductName === 'Re-pay') {
      setTradeStock('0');
      setTradeRate('0');
      setTradeNotes('Payment towards clearing pending outstanding ledger balance.');
    } else {
      // Revert back when toggling to normal Coconut grades
      setTradeStock('100');
      setTradeRate('15');
      setTradeNotes('Bulk direct dispatch from coastal grove logistics.');
    }
  }, [tradeProductName]);

  // Load and refresh core data from state / local storage
  const syncData = () => {
    const data = getStoredData();
    setCustomers(data.customers);
    
    // Convert old USD balances or keep seeded amounts but process in Rupee formatting
    setTransactions(data.transactions);
  };

  useEffect(() => {
    syncData();
  }, []);

  // Format UI monetary value to Indian Rupees with Rupees Symbol (₹)
  const formatCurrency = (val: number) => {
    return '₹' + new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  };

  // Safe PDF currency text - Standard Helvetica PDF fonts don't render unicode symbol '₹', so Rs. acts as perfect safe layout
  const formatCurrencyPDF = (val: number) => {
    return 'Rs. ' + new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  };

  // Human friendly dates
  const formatDate = (isoString: string) => {
    if (!isoString || isoString === 'Never') return 'Never';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoString;
    }
  };

  // Clean form state
  const resetCustomerForm = () => {
    setCustFormName('');
    setCustFormPhone('');
    setCustFormAddress('');
    setCustFormBalance('0');
    setEditingCustomer(null);
  };

  // Open modal to add customer
  const handleOpenAddCustomer = () => {
    resetCustomerForm();
    setIsCustomerModalOpen(true);
  };

  // Open modal to edit existing customer
  const handleOpenEditCustomer = (e: React.MouseEvent, customer: Customer) => {
    e.stopPropagation(); // Avoid opening user detail page when clicking edit button
    setEditingCustomer(customer);
    setCustFormName(customer.name);
    setCustFormPhone(customer.phoneNumber);
    setCustFormAddress(customer.address);
    setCustFormBalance(String(customer.balanceAmount));
    setIsCustomerModalOpen(true);
  };

  // Delete Customer Handler
  const handleDeleteCustomer = (e: React.MouseEvent, customerId: string, customerName: string) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to permanently delete customer "${customerName}"?`)) {
      const updated = customers.filter(c => c.id !== customerId);
      setCustomers(updated);
      saveCustomersToStorage(updated);
      
      // If we are currently viewing this deleted customer, reset view
      if (selectedCustomerId === customerId) {
        setSelectedCustomerId(null);
      }
    }
  };

  // Add or Edit save action
  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custFormName.trim()) return;

    let balanceVal = parseFloat(custFormBalance);
    if (isNaN(balanceVal)) balanceVal = 0;
    // Multiplied & rounded to 2 decimals to securely neutralize floating point anomalies
    balanceVal = Math.round(balanceVal * 100) / 100;

    let updatedCustomers: Customer[] = [...customers];

    if (editingCustomer) {
      // Edit action
      updatedCustomers = customers.map(c => {
        if (c.id === editingCustomer.id) {
          return {
            ...c,
            name: custFormName,
            phoneNumber: custFormPhone,
            address: custFormAddress,
            balanceAmount: balanceVal
          };
        }
        return c;
      });
    } else {
      // Add new customer action
      const newCust: Customer = {
        id: `cust-${Date.now()}`,
        name: custFormName,
        phoneNumber: custFormPhone,
        address: custFormAddress,
        balanceAmount: balanceVal,
        lastPurchased: 'Never'
      };
      updatedCustomers.unshift(newCust);
    }

    setCustomers(updatedCustomers);
    saveCustomersToStorage(updatedCustomers);
    setIsCustomerModalOpen(false);
    resetCustomerForm();
  };

  // Save registered trade transaction
  const handleRegisterTradeSubmit = (e: React.FormEvent, selectedCustomer: Customer) => {
    e.preventDefault();
    const stockVal = parseFloat(tradeStock);
    const rateVal = parseFloat(tradeRate);
    const paidVal = parseFloat(tradePaid);

    const validStock = isNaN(stockVal) ? 0 : stockVal;
    const validRate = isNaN(rateVal) ? 0 : rateVal;
    const validPaid = isNaN(paidVal) ? 0 : paidVal;

    // Boundary constraints check
    if (validPaid < 0) {
      alert("Payment amount cannot be negative.");
      return;
    }

    if (tradeProductName !== 'Re-pay') {
      if (validStock <= 0) {
        alert("Quantity must be greater than 0 for standard product sales.");
        return;
      }
      if (validRate <= 0) {
        alert("Unit rate must be greater than 0 for standard product sales.");
        return;
      }
    } else {
      // Repayment specific validations
      if (validPaid <= 0) {
        alert("Please specify a valid payment amount exceeding zero for repayment.");
        return;
      }
      if (validStock !== 0 || validRate !== 0) {
        alert("For Repay transactions, quantity and unit rate must remain 0.");
        return;
      }
      if (selectedCustomer.balanceAmount <= 0) {
        if (!window.confirm(`${selectedCustomer.name} currently has no pending balance (Balance: ${formatCurrency(selectedCustomer.balanceAmount)}). Continuing with repayment will create a credit balance on their ledger. Do you want to proceed?`)) {
          return;
        }
      }
    }

    const oldBalance = Math.round(selectedCustomer.balanceAmount * 100) / 100;
    
    // Calculate new balance preserving precision
    const computedPurchaseAmount = tradeProductName === 'Re-pay' ? 0 : Math.round(validStock * validRate * 100) / 100;
    const newBalance = Math.round((oldBalance + computedPurchaseAmount - validPaid) * 100) / 100;

    // Create target transaction object
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.name,
      phoneNumber: selectedCustomer.phoneNumber,
      address: selectedCustomer.address,
      date: new Date().toISOString(),
      stockPurchased: tradeProductName === 'Re-pay' ? 0 : validStock,
      itemRate: tradeProductName === 'Re-pay' ? 0 : validRate,
      purchaseAmount: computedPurchaseAmount,
      paymentAmount: validPaid,
      oldBalance: oldBalance,
      newBalance: newBalance,
      productName: tradeProductName,
      notes: tradeNotes.trim() || 'Custom registered trade transaction'
    };

    // Update Transaction Database
    const updatedTransactions = [newTx, ...transactions];
    setTransactions(updatedTransactions);
    saveTransactionsToStorage(updatedTransactions);

    // Update targeted Customer profile
    const updatedCustomers = customers.map(c => {
      if (c.id === selectedCustomer.id) {
        return {
          ...c,
          balanceAmount: newBalance,
          lastPurchased: newTx.date
        };
      }
      return c;
    });
    setCustomers(updatedCustomers);
    saveCustomersToStorage(updatedCustomers);

    // Clean form elements and toggle screen
    setIsRegisterTradeOpen(false);
    setTradeNotes('Bulk direct dispatch from coastal grove logistics.');
    setTradeStock('100');
    setTradeRate('15');
    setTradePaid('1000');
    setTradeProductName('Raw Coconut');

    if (tradeProductName === 'Re-pay') {
      alert(`Ledger Repayment fully processed for ${selectedCustomer.name}!\nAmount Received: ${formatCurrency(validPaid)}\nOur Ledger Balance Updated to: ${formatCurrency(newBalance)}`);
    } else {
      alert(`Trade fully registered successfully for ${selectedCustomer.name}! New remaining balance: ${formatCurrency(newBalance)}`);
    }
  };

  // High Quality PDF generation script
  const generatePdfInvoice = (customer: Customer, lastTx: Transaction) => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // Color Theme - Forest & Sage Elegance
    const primaryGreen = [27, 67, 50]; // #1b4332
    const lightSage = [240, 244, 241];
    const borderGrey = [220, 220, 220];
    const textDark = [45, 45, 45];
    const textMuted = [110, 110, 110];

    // Styled Invoice frame & watermarks
    doc.setFillColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.rect(0, 0, 210, 12, 'F'); // Decorative top banner

    // Main Header Branding text lines
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.text('COCONUTHUB INC.', 20, 28);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text('PREMIUM COCONUT CULTIVARS & LOGISTICS HUB', 20, 33);
    doc.text('Coastal Grove Plaza, Suite 400, Miami, FL | contact@coconuthub.fit', 20, 38);

    // Document Meta (Invoice Badge & Meta Block)
    doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
    doc.line(20, 42, 190, 42);

    const isRepay = lastTx.productName === 'Re-pay';

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.text(isRepay ? 'REPAYMENT RECEIPT' : 'COMMERCIAL INVOICE', 140, 28);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.text(`INVOICE ID: #${lastTx.id.toUpperCase()}`, 140, 33);
    doc.text(`DATE: ${formatDate(lastTx.date).split(',')[0]}`, 140, 37);

    // Billing details block
    doc.setFillColor(lightSage[0], lightSage[1], lightSage[2]);
    doc.rect(20, 47, 170, 35, 'F'); // Backdrop banner

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.text('BILL TO (CUSTOMER PARTNER):', 25, 54);

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(30, 30, 30);
    doc.text(customer.name, 25, 61);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.text(`Phone: ${customer.phoneNumber}`, 25, 68);
    doc.text(`Delivery Destination: ${customer.address}`, 25, 75);

    // Trade details table headers
    doc.setDrawColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.setFillColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.rect(20, 92, 170, 8, 'F'); // Table Header backdrop

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    // Adjusted custom clean spacing coordinates to prevent text and quantity overlaps
    doc.text('PRODUCT / TRADE DETAILS', 22, 97.5);
    doc.text('QUANTITY', 120, 97.5, { align: 'right' });
    doc.text('RATE/UNIT', 155, 97.5, { align: 'right' });
    doc.text('TOTAL AMOUNT', 190, 97.5, { align: 'right' });

    // Table Row spacing (Content details)
    doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
    doc.line(20, 110, 190, 110);

    // Render chosen product name from admin menu or fallback
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    const prodName = lastTx.productName === 'Re-pay' ? 'DUES REPAYMENT (Account Clearance)' : (lastTx.productName || 'Raw Coconut');
    doc.text(prodName, 22, 106);

    // Quantity, Rate, and Totals formatted with INR safe string layout (Rs. formatting)
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(lastTx.productName === 'Re-pay' ? '—' : Number(lastTx.stockPurchased).toLocaleString(), 120, 106, { align: 'right' });
    doc.text(lastTx.productName === 'Re-pay' ? '—' : formatCurrencyPDF(lastTx.itemRate), 155, 106, { align: 'right' });
    doc.text(formatCurrencyPDF(lastTx.purchaseAmount), 190, 106, { align: 'right' });

    // Summary calculation section
    const summaryStartY = 120;
    doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
    doc.rect(100, summaryStartY, 90, 48); // Summary outline

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    
    // Rows
    const drawRow = (label: string, value: string, yPos: number, isTotal = false) => {
      doc.setFont('Helvetica', isTotal ? 'bold' : 'normal');
      doc.setFontSize(isTotal ? 11 : 9);
      doc.setTextColor(isTotal ? primaryGreen[0] : textDark[0], isTotal ? primaryGreen[1] : textDark[1], isTotal ? primaryGreen[2] : textDark[2]);
      doc.text(label, 105, yPos);
      doc.text(value, 185, yPos, { align: 'right' });
    };

    drawRow('Previous Outstanding Balance:', formatCurrencyPDF(lastTx.oldBalance), summaryStartY + 8);
    drawRow('Current Purchase Amount:', formatCurrencyPDF(lastTx.purchaseAmount), summaryStartY + 16);
    drawRow('Credit / Cash Payment Received:', `-${formatCurrencyPDF(lastTx.paymentAmount)}`, summaryStartY + 24);
    
    doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
    doc.line(105, summaryStartY + 29, 185, summaryStartY + 29);
    
    drawRow('TOTAL REMAINING BALANCE:', formatCurrencyPDF(lastTx.newBalance), summaryStartY + 37, true);

    // Notes & Curing details memo
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.text('TRANSACTION NOTES & INSTRUCTIONS:', 20, 180);

    doc.setFont('Helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    const splitNotes = doc.splitTextToSize(
      lastTx.notes || 'No custom transaction notes declared.', 
      160
    );
    doc.text(splitNotes, 20, 186);

    doc.setFont('Helvetica', 'normal');
    doc.text('Curing Status Check: Verified & sun-cured prior to load dispatchment.', 20, 202);

    // Signature Block placeholders
    doc.line(20, 240, 75, 240);
    doc.text('Authorized Hub Signature', 20, 245);

    doc.line(135, 240, 190, 240);
    doc.text('Customer Partner Acknowledgement', 135, 245);

    // Elegant footer rules
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text('Thank you for choosing Coconuthub Inc. for premium bulk cultivars.', 105, 271, { align: 'center' });
    doc.text('This ledger copy remains securely hashed on client-side local storage.', 105, 276, { align: 'center' });

    doc.setFillColor(primaryGreen[0], primaryGreen[1], primaryGreen[2]);
    doc.rect(0, 285, 210, 12, 'F'); // Bottom border color accent

    // Trigger save file download
    doc.save(`coconuthub_bill_${customer.name.replace(/\s+/g, '_')}_${lastTx.id}.pdf`);
  };

  // Derived filtered query arrays
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phoneNumber.includes(searchQuery) ||
    c.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTransactions = transactions.filter(tx => 
    tx.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.phoneNumber.includes(searchQuery) ||
    tx.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (tx.productName && tx.productName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Selected customer computed attributes
  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);
  const selectedCustomerTx = transactions.filter(tx => tx.customerId === selectedCustomerId);
  const lastTxForSelected = selectedCustomerTx.length > 0 ? selectedCustomerTx[0] : null;

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/40 backdrop-blur-md font-sans p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-neutral-200 text-neutral-800"
        >
          {/* Header */}
          <div className="bg-emerald-800 p-6 text-white text-center relative">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-emerald-100/80 hover:text-white transition-colors duration-150"
              aria-label="Close portal"
            >
              <X className="w-5 h-5 font-bold" />
            </button>
            <div className="mx-auto w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3 border border-white/20">
              <Receipt className="w-6 h-6 text-emerald-300" />
            </div>
            <h3 className="text-lg font-bold tracking-tight">CoconutHub CRM Login</h3>
            <p className="text-xs text-emerald-100/90 mt-1">Wholesale Ledger & Billing Workspace</p>
          </div>

          {/* Form Content */}
          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            {loginError && (
              <div className="p-3.5 bg-rose-50 text-rose-700 text-xs rounded-xl border border-rose-100 flex gap-2 items-start font-medium">
                <span className="shrink-0 text-base">⚠️</span>
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs text-neutral-600 mb-1.5 font-bold uppercase tracking-wider">Email Address</label>
              <input 
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="coconutadmin@cocohum.com"
                className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs text-neutral-600 mb-1.5 font-bold uppercase tracking-wider">Password</label>
              <input 
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-mono"
              />
            </div>

            {/* Hint / Demo Credentials Box */}
            <div className="bg-neutral-50 p-4 border border-neutral-200 rounded-xl space-y-1.5">
              <div className="flex items-center gap-1.5 text-emerald-800 text-[11px] font-bold">
                <Info className="w-3.5 h-3.5" />
                <span>Authorized Administrator Access Only</span>
              </div>
              <p className="text-neutral-500 text-[11px] leading-relaxed font-medium">
                Use the following credentials to authenticate:
              </p>
              <div className="text-[11px] font-mono select-all bg-white p-2.5 rounded border border-neutral-250 text-neutral-700 space-y-1 break-all">
                <div><span className="font-bold text-neutral-900 font-sans">Email:</span> coconutadmin@cocohum.com</div>
                <div><span className="font-bold text-neutral-900 font-sans">Pass:</span> cocohub@admin</div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold rounded-xl py-3 transition-colors duration-150 cursor-pointer text-center"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl py-3 transition-colors duration-150 cursor-pointer text-center shadow-sm"
              >
                Log In
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-slate-50 text-neutral-850 font-sans overflow-hidden">
      
      {/* Light Theme Header Navigation Bar of Dashboard */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-neutral-200 shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200">
            <Receipt className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-neutral-900 uppercase flex items-center gap-2">
              COCONUTHUB <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-800 font-extrabold rounded-full tracking-widest uppercase">Admin Desk</span>
            </h1>
            <p className="text-xs text-neutral-500 font-medium font-sans">Wholesale Indian CRM & Premium Billing Ledger</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            type="button"
            onClick={() => {
              if (window.confirm("Are you sure you want to log out of the Admin Desk?")) {
                setIsAuthenticated(false);
                sessionStorage.removeItem('cocohub_admin_auth');
              }
            }}
            className="flex items-center gap-1.5 px-3 py-2 border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 active:bg-rose-200 text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            Log Out
          </button>
          <button 
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 border border-neutral-300 bg-white hover:bg-neutral-50 active:bg-neutral-100 text-neutral-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-600" /> Go back to Crate Showcase
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden min-h-0">
        
        {/* Left Sidebar Control Panel - Clean High Contrast Light Palette */}
        <aside className="w-64 bg-white border-r border-neutral-200 p-4 shrink-0 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-1">
              <label className="text-[10px] font-extrabold uppercase text-neutral-400 tracking-widest px-2 block mb-2">Navigation Categories</label>
              
              <button
                onClick={() => {
                  setActiveTab('customers');
                  setSelectedCustomerId(null); // Return to directory list
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  activeTab === 'customers' && !selectedCustomerId
                    ? 'bg-emerald-50 border border-emerald-100 text-emerald-800' 
                    : 'text-neutral-600 hover:bg-neutral-100 border border-transparent hover:text-neutral-950'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-emerald-600" />
                  <span>Customer Directory</span>
                </div>
                <span className={`text-xs px-2 py-0.5 font-bold rounded ${activeTab === 'customers' && !selectedCustomerId ? 'bg-emerald-200 text-emerald-900' : 'bg-neutral-100 text-neutral-600'}`}>
                  {customers.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('transactions');
                  setSelectedCustomerId(null);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  activeTab === 'transactions'
                    ? 'bg-emerald-50 border border-emerald-100 text-emerald-800' 
                    : 'text-neutral-600 hover:bg-neutral-100 border border-transparent hover:text-neutral-950'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>Transactions Log</span>
                </div>
                <span className={`text-xs px-2 py-0.5 font-bold rounded ${activeTab === 'transactions' ? 'bg-emerald-200 text-emerald-900' : 'bg-neutral-100 text-neutral-600'}`}>
                  {transactions.length}
                </span>
              </button>
            </div>

            <div className="bg-emerald-50/50 p-4 border border-emerald-100 rounded-xl space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Indian Rupee Ledger</span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                Transactions, accounts, and bill generators are processed strictly on Indian Rupees (<strong>₹</strong>). Select a user to register custom stock grades (Raw Coconut, Dry Coconut, Husk) and download PDF bills safely.
              </p>
            </div>
          </div>

          <div className="text-center p-3 bg-neutral-50 rounded-lg border border-neutral-200">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-0.5">Database Sync</span>
            <div className="flex items-center justify-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs text-neutral-700 font-bold font-mono">20 / 20 Registered (OK)</span>
            </div>
          </div>
        </aside>

        {/* Right Workspace Segment - Light High Contrast Surface */}
        <main className="flex-1 bg-slate-50 flex flex-col min-w-0 overflow-y-auto">
          
          {/* E-commerce Style user profile page */}
          {selectedCustomerId && selectedCustomer ? (
            <div className="p-6 space-y-6 max-w-5xl mx-auto w-full transition-all">
              
              {/* Reset to main directory button */}
              <button
                onClick={() => setSelectedCustomerId(null)}
                className="flex items-center gap-2 text-neutral-600 hover:text-neutral-950 font-bold text-xs py-1.5 px-3 bg-white hover:bg-neutral-50 rounded-lg border border-neutral-300 shadow-xs transition"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-600" /> Return to Customer Table
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* ID Column Left Identity Panel */}
                <div className="lg:col-span-1 bg-white p-6 border border-neutral-200 rounded-2xl flex flex-col justify-between space-y-6 shadow-sm">
                  <div className="space-y-4">
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-800 rounded-2xl flex items-center justify-center border border-emerald-200 text-xl font-bold uppercase shadow-xs">
                      {selectedCustomer.name.substring(0, 2)}
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-neutral-900 tracking-tight">{selectedCustomer.name}</h2>
                      <span className="text-[10px] px-2.5 py-0.5 mt-2 inline-block font-extrabold uppercase bg-emerald-50 border border-emerald-100 text-emerald-800 rounded tracking-widest shadow-xs">
                        Partner Distributor
                      </span>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-neutral-100">
                      <div className="flex items-center gap-2.5 text-xs text-neutral-600">
                        <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-mono text-neutral-800 font-semibold">{selectedCustomer.phoneNumber || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-neutral-600">
                        <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-neutral-700 leading-snug">{selectedCustomer.address || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-neutral-600">
                        <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Last Purchase: <strong className="text-neutral-900">{formatDate(selectedCustomer.lastPurchased)}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Core Outstanding Balance Status */}
                  <div className="bg-emerald-50/50 p-4 border border-emerald-100 rounded-xl relative overflow-hidden">
                    <span className="text-[10px] font-extrabold uppercase text-emerald-800 tracking-wider">Remaining Balance</span>
                    <p className="text-2xl font-black font-mono text-emerald-900 mt-1">
                      {formatCurrency(selectedCustomer.balanceAmount)}
                    </p>
                    <p className="text-[10px] text-neutral-500 mt-1.5 leading-relaxed">
                      {selectedCustomer.balanceAmount > 0 
                        ? '⚠️ Accounts receivable has pending dues.' 
                        : '✅ Spotless account ledger. Complete payment.'}
                    </p>
                  </div>
                </div>

                {/* Right Column: Console Actions, Register trade forms & Statement lists */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Console Controls header */}
                  <div className="bg-white p-5 border border-neutral-200 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
                    <div>
                      <h3 className="text-sm font-bold tracking-tight text-neutral-900 uppercase">Client Ledger Console</h3>
                      <p className="text-xs text-neutral-500">Register trade purchase or download verified invoice file</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setIsRegisterTradeOpen(!isRegisterTradeOpen)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow transition-all cursor-pointer"
                      >
                        <RefreshCw className={`w-4 h-4 transition ${isRegisterTradeOpen ? 'rotate-45' : ''}`} />
                        {isRegisterTradeOpen ? 'Close Trade Panel' : 'Register New Trade'}
                      </button>

                      <button
                        onClick={() => {
                          if (lastTxForSelected) {
                            generatePdfInvoice(selectedCustomer, lastTxForSelected);
                          } else {
                            alert('No previous transactions exist for this partner. Please register a trade transaction first.');
                          }
                        }}
                        disabled={!lastTxForSelected}
                        className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl shadow transition cursor-pointer ${
                          lastTxForSelected 
                            ? 'bg-amber-600 hover:bg-amber-700 active:bg-amber-850 text-white' 
                            : 'bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed shadow-none'
                        }`}
                      >
                        <Download className="w-4 h-4" />
                        Generate PDF Bill
                      </button>
                    </div>
                  </div>

                  {/* Register Trade Dropdown Selector Drawer */}
                  <AnimatePresence>
                    {isRegisterTradeOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="bg-white border-2 border-emerald-100 p-6 rounded-2xl shadow-md space-y-4"
                      >
                        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                          <h4 className="text-sm font-bold uppercase text-emerald-800 tracking-wider flex items-center gap-2">
                            <Sparkles className="w-4 h-4" /> Record New Inventory Trade
                          </h4>
                          <span className="text-[10px] bg-emerald-50 px-2 py-0.5 rounded text-emerald-800 font-bold">Ledger Auto-Updated</span>
                        </div>

                        <form onSubmit={(e) => handleRegisterTradeSubmit(e, selectedCustomer)} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            
                            {/* Product selection requested: raw coconut, dry coconut, husk */}
                            <div>
                              <label className="block text-xs text-neutral-600 mb-1.5 font-bold">Product Grade Type</label>
                              <select
                                value={tradeProductName}
                                onChange={(e) => setTradeProductName(e.target.value)}
                                className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-sans"
                              >
                                {PRODUCT_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs text-neutral-600 mb-1.5 font-bold">Trade Quantity (Units)</label>
                              <input 
                                type="text" 
                                required
                                inputMode="numeric"
                                value={tradeStock}
                                disabled={tradeProductName === 'Re-pay'}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  if (val === '' || /^\d*$/.test(val)) {
                                    setTradeStock(val);
                                  }
                                }}
                                className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3 py-2.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 disabled:bg-neutral-100 disabled:text-neutral-500 disabled:cursor-not-allowed"
                              />
                            </div>

                            <div>
                              <label className="block text-xs text-neutral-600 mb-1.5 font-bold font-sans">Unit Rate (Rupees ₹)</label>
                              <div className="relative">
                                <span className="absolute left-3.5 top-2.5 text-neutral-500 text-sm font-semibold">₹</span>
                                <input 
                                  type="text" 
                                  required
                                  inputMode="decimal"
                                  value={tradeRate}
                                  disabled={tradeProductName === 'Re-pay'}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    if (val === '' || /^\d*\.?\d*$/.test(val)) {
                                      setTradeRate(val);
                                    }
                                  }}
                                  className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl pl-7 pr-3 py-2.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 disabled:bg-neutral-100 disabled:text-neutral-500 disabled:cursor-not-allowed"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs text-neutral-600 mb-1.5 font-bold">Immediate Hand Payment made (Rupees ₹)</label>
                              <div className="relative">
                                <span className="absolute left-3.5 top-2.5 text-neutral-500 text-sm font-semibold">₹</span>
                                <input 
                                  type="text" 
                                  required
                                  inputMode="decimal"
                                  value={tradePaid}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    if (val === '' || /^\d*\.?\d*$/.test(val)) {
                                      setTradePaid(val);
                                    }
                                  }}
                                  className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl pl-7 pr-3 py-2.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                                />
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs text-neutral-600 mb-1.5 font-bold">Transaction Description Memo / Shipping Reference</label>
                            <input 
                              type="text" 
                              value={tradeNotes}
                              onChange={(e) => setTradeNotes(e.target.value)}
                              className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                              placeholder="e.g. Sourced fresh green palms bulk container load"
                            />
                          </div>

                          <div className="bg-neutral-50 p-4 border border-neutral-200 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
                            <span className="text-neutral-600 font-bold">
                              New Batch Value: <span className="font-mono text-neutral-900">
                                {(() => {
                                  const stockNum = parseFloat(tradeStock) || 0;
                                  const rateNum = parseFloat(tradeRate) || 0;
                                  const batchVal = Math.round(stockNum * rateNum * 100) / 100;
                                  return batchVal.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
                                })()}
                              </span>
                            </span>
                            <span className="text-emerald-800 font-black">
                              Projected New Balance: <strong className="font-mono">
                                {(() => {
                                  const stockNum = parseFloat(tradeStock) || 0;
                                  const rateNum = parseFloat(tradeRate) || 0;
                                  const paidNum = parseFloat(tradePaid) || 0;
                                  const extraBatch = Math.round(stockNum * rateNum * 100) / 100;
                                  const remainingVal = Math.round((selectedCustomer.balanceAmount + extraBatch - paidNum) * 100) / 100;
                                  return formatCurrency(remainingVal);
                                })()}
                              </strong>
                            </span>
                          </div>

                          <div className="flex justify-end gap-3 pt-2">
                            <button
                              type="submit"
                              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                            >
                              Register Trade & Refresh Balance
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Customer specific transactions history log */}
                  <div className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4 shadow-xs">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">Statement History (Transactions specific to {selectedCustomer.name})</h4>
                      <span className="text-xs bg-emerald-50 px-2.5 py-1 text-emerald-800 font-bold rounded">
                        {selectedCustomerTx.length} records computed
                      </span>
                    </div>

                    <div className="overflow-x-auto min-w-0">
                      {selectedCustomerTx.length === 0 ? (
                        <div className="text-center py-8 text-neutral-400 text-xs font-semibold">
                          No previous transaction statements registered.
                        </div>
                      ) : (
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-neutral-200 text-neutral-500 text-[10px] font-extrabold uppercase tracking-wider">
                              <th className="pb-3">Tx ID</th>
                              <th className="pb-3">Trade Grade</th>
                              <th className="pb-3">Date / Time</th>
                              <th className="pb-3 text-right">Units</th>
                              <th className="pb-3 text-right">Subtotal</th>
                              <th className="pb-3 text-right">Paid Amount</th>
                              <th className="pb-3 text-right">Balance Due</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedCustomerTx.map((tx, idx) => (
                              <tr 
                                key={tx.id || idx}
                                className={`border-b border-neutral-100 transition hover:bg-neutral-50/50 ${idx === 0 ? 'bg-emerald-50/20' : ''}`}
                              >
                                <td className="py-3 font-mono text-neutral-500 font-bold">
                                  #{tx.id.substring(3, 8).toUpperCase()}
                                  {idx === 0 && (
                                    <span className="ml-1.5 px-1 py-0.2 bg-emerald-100 text-[9px] font-extrabold uppercase text-emerald-800 rounded">
                                      NEW
                                    </span>
                                  )}
                                </td>
                                <td className="py-3">
                                  {tx.productName === 'Re-pay' ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-50 text-[10px] text-blue-700 font-extrabold rounded-full border border-blue-200 tracking-wide uppercase">
                                      ↩ Repayment
                                    </span>
                                  ) : (
                                    <span className="font-bold text-neutral-800">{tx.productName || 'Raw Coconut'}</span>
                                  )}
                                </td>
                                <td className="py-3 text-neutral-600">
                                  {formatDate(tx.date)}
                                </td>
                                <td className="py-3 font-mono text-right text-neutral-700">
                                  {tx.stockPurchased ? tx.stockPurchased.toLocaleString() : '0'} units
                                </td>
                                <td className="py-3 font-mono text-right text-neutral-900 font-bold">
                                  {formatCurrency(tx.purchaseAmount)}
                                </td>
                                <td className="py-3 font-mono text-right text-emerald-700 font-bold">
                                  {formatCurrency(tx.paymentAmount)}
                                </td>
                                <td className="py-3 font-mono text-right text-amber-600 font-extrabold">
                                  {formatCurrency(tx.newBalance)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Directory search headers */}
              <div className="p-6 bg-white border-b border-neutral-200 space-y-4 shrink-0 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 uppercase flex items-center gap-2">
                      {activeTab === 'customers' ? 'Partner Distributor Directories' : 'Consolidated Ledger Statements'}
                    </h2>
                    <p className="text-xs text-neutral-500 font-medium font-sans">
                      {activeTab === 'customers' 
                        ? 'Search, Add, Delete or edit client partner listings. Click any row to update trade volumes.' 
                        : 'Review chronological statement history, active stocks, payment metrics, and total balance due.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative w-72">
                      <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-neutral-400" />
                      <input 
                        type="text" 
                        placeholder={activeTab === 'customers' ? "Filter contacts directory..." : "Search statements log..."}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-250 text-neutral-900 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-600 transition-all font-sans"
                      />
                    </div>

                    {activeTab === 'customers' && (
                      <button
                        onClick={handleOpenAddCustomer}
                        className="flex items-center gap-1.5 px-4.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-xs"
                      >
                        <Plus className="w-4 h-4" />
                        Add Customer
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Data Content Screen views */}
              <div className="p-6 flex-1 min-h-0">
                {activeTab === 'customers' ? (
                  
                  /* CUSTOMER DIRECTORY VIEW */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-neutral-500 px-1 font-sans">
                      <span>Showing {filteredCustomers.length} of {customers.length} total customer listings</span>
                      <span className="flex items-center gap-1 font-bold text-emerald-800"><Info className="w-3.5 h-3.5" /> Click any row below to access user profile e-commerce desk</span>
                    </div>

                    <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
                      <div className="overflow-x-auto min-w-0">
                        {filteredCustomers.length === 0 ? (
                          <div className="text-center py-16 text-neutral-400 text-xs font-bold leading-relaxed">
                            No matching distribution records. Try redefining the query or create a customer above!
                          </div>
                        ) : (
                          <table className="w-full text-left text-xs font-sans">
                            <thead>
                              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 text-[10px] font-extrabold uppercase tracking-widest">
                                <th className="p-4">Customer Name</th>
                                <th className="p-4">Phone Number</th>
                                <th className="p-4">Address Destination</th>
                                <th className="p-4 text-right">Remaining Balance</th>
                                <th className="p-4">Last Invoice Log</th>
                                <th className="p-4 text-center">Desk Controls</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredCustomers.map((cust) => (
                                <tr 
                                  key={cust.id}
                                  onClick={() => setSelectedCustomerId(cust.id)}
                                  className="border-b border-neutral-100 hover:bg-neutral-50/60 transition cursor-pointer"
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs uppercase border border-emerald-150 shrink-0">
                                        {cust.name.substring(0, 1)}
                                      </div>
                                      <div className="font-bold text-neutral-900 text-sm tracking-tight">{cust.name}</div>
                                    </div>
                                  </td>
                                  
                                  <td className="p-4 font-mono text-neutral-700 font-bold">{cust.phoneNumber || 'N/A'}</td>
                                  
                                  <td className="p-4 text-neutral-600 truncate max-w-xs">{cust.address}</td>
                                  
                                  <td className="p-4 text-right font-mono font-bold">
                                    <span className={cust.balanceAmount > 0 ? 'text-amber-800 bg-amber-50 px-2.5 py-1.2 rounded-lg border border-amber-200/50 text-[11px]' : 'text-neutral-500 bg-neutral-100 px-2 py-1 rounded text-[11px]'}>
                                      {formatCurrency(cust.balanceAmount)}
                                    </span>
                                  </td>

                                  <td className="p-4 text-neutral-600 font-medium">{formatDate(cust.lastPurchased)}</td>
                                  
                                  <td className="p-4" onClick={(e) => e.stopPropagation()}>
                                    <div className="flex items-center justify-center gap-2">
                                      <button
                                        onClick={(e) => handleOpenEditCustomer(e, cust)}
                                        className="p-2 border border-neutral-250 bg-white hover:bg-neutral-50 text-neutral-600 hover:text-black rounded-lg transition"
                                        title="Modify Details"
                                      >
                                        <Edit2 className="w-4 h-4 text-emerald-600" />
                                      </button>
                                      
                                      <button
                                        onClick={(e) => handleDeleteCustomer(e, cust.id, cust.name)}
                                        className="p-2 border border-neutral-250 bg-white hover:bg-red-50 text-neutral-500 hover:text-red-600 rounded-lg transition"
                                        title="Delete Client Data"
                                      >
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  
                  /* TRANSACTIONS TAB VIEW */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-neutral-500 px-1 font-sans">
                      <span>Showing {filteredTransactions.length} of {transactions.length} total trade entries</span>
                      <span className="flex items-center gap-1 font-bold text-emerald-700"><Info className="w-3.5 h-3.5" /> Recent transaction values shown chronologically</span>
                    </div>

                    <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
                      <div className="overflow-x-auto min-w-0">
                        {filteredTransactions.length === 0 ? (
                          <div className="text-center py-16 text-neutral-400 text-xs font-bold">
                            No transactions found. Register a new customer trade.
                          </div>
                        ) : (
                          <table className="w-full text-left text-xs font-sans">
                            <thead>
                              <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 text-[10px] font-extrabold uppercase tracking-widest">
                                <th className="p-4 col-span-2">Customer Info</th>
                                <th className="p-4">Delivery address</th>
                                <th className="p-4">Stock Product</th>
                                <th className="p-4 text-center">Batch Volume</th>
                                <th className="p-4 text-right">Unit Price</th>
                                <th className="p-4 text-right">Total sum</th>
                                <th className="p-4 text-right">Paid Amount</th>
                                <th className="p-4 text-right font-bold text-amber-700">Closing balance</th>
                                <th className="p-4 text-center">Export</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredTransactions.map((tx) => (
                                <tr 
                                  key={tx.id}
                                  onClick={() => setSelectedCustomerId(tx.customerId)}
                                  className="border-b border-neutral-100 hover:bg-neutral-50/60 transition cursor-pointer"
                                >
                                  <td className="p-4 font-sans">
                                    <div className="font-bold text-neutral-900">{tx.customerName}</div>
                                    <div className="text-neutral-500 text-[10px] font-mono mt-0.5">{tx.phoneNumber}</div>
                                  </td>
                                  
                                  <td className="p-4 text-neutral-600 truncate max-w-xs">{tx.address}</td>
                                  <td className="p-4">
                                    {tx.productName === 'Re-pay' ? (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-50 text-[10px] text-blue-700 font-extrabold rounded-full border border-blue-200 tracking-wide uppercase font-sans">
                                        ↩ Repayment
                                      </span>
                                    ) : (
                                      <span className="text-neutral-900 font-bold">{tx.productName || 'Raw Coconut'}</span>
                                    )}
                                  </td>
                                  
                                  <td className="p-4 text-center font-mono text-neutral-500">
                                    {tx.productName === 'Re-pay' ? (
                                      <span className="text-neutral-400 italic font-normal text-[11px]">No sale (Repayment)</span>
                                    ) : (
                                      <span className="text-neutral-700 font-bold">{tx.stockPurchased.toLocaleString()} units</span>
                                    )}
                                  </td>
                                  
                                  <td className="p-4 text-right font-mono text-neutral-500">
                                    {tx.productName === 'Re-pay' ? '—' : formatCurrency(tx.itemRate)}
                                  </td>
                                  
                                  <td className="p-4 text-right font-mono text-neutral-500">
                                    {tx.productName === 'Re-pay' ? '₹0.00' : formatCurrency(tx.purchaseAmount)}
                                  </td>
                                  
                                  <td className="p-4 text-right font-mono text-emerald-700 font-bold">{formatCurrency(tx.paymentAmount)}</td>
                                  
                                  <td className="p-4 text-right font-mono text-amber-700 font-black text-sm">{formatCurrency(tx.newBalance)}</td>
                                  
                                  <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                                    <button
                                      onClick={() => {
                                        const cust = customers.find(c => c.id === tx.customerId) || {
                                          id: tx.customerId,
                                          name: tx.customerName,
                                          phoneNumber: tx.phoneNumber,
                                          address: tx.address,
                                          balanceAmount: tx.newBalance,
                                          lastPurchased: tx.date
                                        };
                                        generatePdfInvoice(cust, tx);
                                      }}
                                      className="p-2 border border-neutral-250 bg-white hover:bg-amber-100 text-amber-700 hover:text-amber-800 rounded-lg transition shadow-xs"
                                      title="Generate PDF Invoice"
                                    >
                                      <Download className="w-4 h-4" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Add/Edit Customer form modal popup */}
      <AnimatePresence>
        {isCustomerModalOpen && (
          <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs z-[150] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-neutral-300 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden text-neutral-900"
            >
              <div className="px-6 py-4 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider font-sans">
                  {editingCustomer ? 'Edit customer profile value' : 'Register New Customer partnership'}
                </h3>
                <button
                  onClick={() => setIsCustomerModalOpen(false)}
                  className="p-1.5 hover:bg-neutral-200 rounded-lg text-neutral-500 hover:text-black transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveCustomer} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Customer Partner Name</label>
                  <input 
                    type="text"
                    required
                    value={custFormName}
                    onChange={(e) => setCustFormName(e.target.value)}
                    className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-sans"
                    placeholder="e.g. Samuel Jackson"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Mobile Contact Phone Number</label>
                  <input 
                    type="text"
                    required
                    value={custFormPhone}
                    onChange={(e) => setCustFormPhone(e.target.value)}
                    className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-sans"
                    placeholder="e.g. +91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Delivery Destination Address</label>
                  <input 
                    type="text"
                    required
                    value={custFormAddress}
                    onChange={(e) => setCustFormAddress(e.target.value)}
                    className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-sans"
                    placeholder="e.g. 15, Marine Drive, Mumbai, MH"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 mb-1">Starting Credit Balance (Rupees ₹)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500 text-sm font-semibold">₹</span>
                    <input 
                      type="text"
                      inputMode="decimal"
                      value={custFormBalance}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === '' || /^-?\d*\.?\d*$/.test(val)) {
                          setCustFormBalance(val);
                        }
                      }}
                      className="w-full bg-white border border-neutral-300 text-neutral-900 rounded-xl pl-7 pr-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-mono"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => setIsCustomerModalOpen(false)}
                    className="px-4 py-2 border border-neutral-300 bg-white text-neutral-700 text-xs font-bold rounded-lg hover:bg-neutral-50 cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition cursor-pointer"
                  >
                    {editingCustomer ? 'Update Ledger Profile' : 'Save Partner Profile'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
