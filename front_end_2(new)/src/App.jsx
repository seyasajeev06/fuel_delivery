import './App.css'
import Deliveryarea from './components/deliveryarea.jsx'
import Home from './pages/home.jsx'
import Homecomp from './components/homecomp.jsx'
import React, { useState, useEffect, useRef } from 'react';
import fdod from './assets/FDOD.PNG';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation, Outlet } from 'react-router-dom'
import Login from './pages/login.jsx'
import Register from './pages/register.jsx'
import Orders from './components/dagentview.jsx'
import OrderFuel from './pages/OrderFuel.jsx'
import { LanguageProvider, useLanguage } from './LanguageContext';
import Admin from "./pages/Admin.jsx";

function NavigationBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [username, setUsername] = useState('User Account');
  const [role, setRole] = useState("");
  const sidebarRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { currentLanguage, setCurrentLanguage, t } = useLanguage();

  const isLoggedIn = !!localStorage.getItem('token');

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));

        if (payload.firstName) {
          const fullName = `${payload.firstName} ${payload.lastName || ''}`.trim();
          setUsername(fullName);
        } else if (payload.name) {
          setUsername(payload.name);
        } else if (payload.email) {
          setUsername(payload.email);
        } else if (payload.username) {
          setUsername(payload.username);
        } else {
          setUsername('Customer Account');
        }

        setRole(payload.role || "");

      } catch (e) {
        setUsername('Customer Account');
        setRole("");
      }
    } else {
      setRole("");
    }
  }, [isLoggedIn, location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
      }
    }
    if (isSidebarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSidebarOpen]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsSidebarOpen(false);
    setRole("");
    alert("Logged out successfully!");
    navigate('/login');
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-black shadow-sm border-b border-gray-800 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">

            <div className="flex items-center space-x-4">
              {isLoggedIn && (
                <button
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="text-gray-100 hover:text-amber-500 focus:outline-none transition p-1"
                >
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              )}
              <div className="flex items-center space-x-2">
                <img src={fdod} height={60} width={60} alt="Logo" />
                <span className="text-2xl font-black text-amber-500 tracking-wide">FUEL<span className="text-gray-400">DASH</span></span>
              </div>
            </div>

            <div className="hidden md:flex space-x-8">
              <Link to="/home" className="text-gray-100 hover:text-amber-500 font-medium transition duration-150">{t('home')}</Link>
              <Link to="/homecomp" className="text-gray-100 hover:text-amber-500 font-medium transition duration-150">{t('fuelPricing')}</Link>
              <Link to="/deliveryarea" className="text-gray-100 hover:text-amber-500 font-medium transition duration-150">{t('deliveryAreas')}</Link>

              {role === "agent" && (
                <Link to="/agent-dashboard" className={`font-bold pb-1 transition duration-150 ${location.pathname === '/agent-dashboard' ? 'text-amber-500 border-b-2 border-amber-500' : 'text-gray-300 hover:text-amber-500'}`}>Dashboard</Link>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {role === "agent" ? (
                <>
                  {!isLoggedIn && (
                    <div className="hidden md:flex items-center space-x-3">
                      <Link to="/login" className="text-gray-100 hover:text-amber-500 text-sm font-medium transition">Log In</Link>
                      <Link to="/register" className="bg-amber-500 text-black px-4 py-2 rounded-xl text-sm font-bold hover:bg-amber-600 transition">Register</Link>
                    </div>
                  )}
                  <button
                    onClick={() => isLoggedIn ? navigate('/order') : navigate('/login')}
                    className="bg-gray-900 hover:bg-amber-500 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition"
                  >
                    {t('orderFuel')}
                  </button>
                </>
              ) : (
                <>
                  {!isLoggedIn && (
                    <div className="hidden md:flex items-center space-x-3">
                      <Link to="/login" className="text-gray-100 hover:text-amber-500 text-sm font-medium transition">Log In</Link>
                      <Link to="/register" className="bg-amber-500 text-black px-4 py-2 rounded-xl text-sm font-bold hover:bg-amber-600 transition">Register</Link>
                    </div>
                  )}
                  <button
                    onClick={() => isLoggedIn ? navigate('/order') : navigate('/login')}
                    className="bg-gray-900 hover:bg-amber-500 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition"
                  >
                    {t('orderFuel')}
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      </nav>

      {isLoggedIn && (
        <div className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsSidebarOpen(false)} />

          <div className="absolute inset-y-0 left-0 max-w-full flex">
            <div
              ref={sidebarRef}
              className={`w-80 bg-white text-slate-800 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
              <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('welcome')},</p>
                  <h3 className="text-xl font-black text-amber-500">{username}</h3>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-white transition">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6 space-y-7">
                <div className="space-y-1.5">

                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 block">
                    Dashboard
                  </span>

                  {role === "customer" && (
                    <>
                      <Link
                        to="/profile"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>👤</span>
                        <span>Profile</span>
                      </Link>

                      <Link
                        to="/orders-history"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>📦</span>
                        <span>My Orders</span>
                      </Link>
                    </>
                  )}

                  {role === "agent" && (
                    <>
                      <Link
                        to="/agent-dashboard"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>🚚</span>
                        <span>Dashboard</span>
                      </Link>

                      <Link
                        to="/agent-dashboard"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>📦</span>
                        <span>Assigned Orders</span>
                      </Link>
                    </>
                  )}

                  {role === "admin" && (
                    <>
                      <Link
                        to="/admin"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>📊</span>
                        <span>Dashboard</span>
                      </Link>

                      <Link
                        to="/admin"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>👥</span>
                        <span>Customers</span>
                      </Link>

                      <Link
                        to="/admin"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>🚚</span>
                        <span>Delivery Agents</span>
                      </Link>

                      <Link
                        to="/admin"
                        className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold text-sm transition"
                      >
                        <span>📦</span>
                        <span>Orders</span>
                      </Link>
                    </>
                  )}

                </div>

                <div className="space-y-2 px-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{t('language')}</span>
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {['English', 'Malayalam', 'Hindi'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setCurrentLanguage(lang)}
                        className={`text-xs py-2 font-bold rounded-lg border transition ${currentLanguage === lang ? 'bg-amber-500 text-black border-amber-500' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 block">Support & Legal</span>
                  <Link to="/help" className="flex items-center space-x-3 px-3 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-sm font-medium transition">
                    <span>ℹ️</span> <span>{t('helpCentre')}</span>
                  </Link>
                  <Link to="/terms" className="flex items-center space-x-3 px-3 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-sm font-medium transition">
                    <span>📄</span> <span>{t('terms')}</span>
                  </Link>
                  <Link to="/policies" className="flex items-center space-x-3 px-3 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-sm font-medium transition">
                    <span>🛡️</span> <span>{t('policies')}</span>
                  </Link>
                  <Link to="/licenses" className="flex items-center space-x-3 px-3 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-sm font-medium transition">
                    <span>🪪</span> <span>{t('licenses')}</span>
                  </Link>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-bold py-3 px-4 rounded-xl text-sm transition flex items-center justify-center space-x-2"
                >
                  <span>🚪</span> <span>{t('logout')}</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ProfileView() {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [profileData, setProfileData] = useState({
    userId: '',
    name: 'Customer Account',
    email: 'user@example.com',
    phone: 'Not Provided',
    role: 'customer',
    createdAt: 'June 2026',
    lastLogin: 'Just Now'
  });

  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        let baselineName = 'Customer Account';
        if (payload.firstName) {
          baselineName = `${payload.firstName} ${payload.lastName || ''}`.trim();
        } else if (payload.name && !payload.name.includes('@')) {
          baselineName = payload.name;
        } else if (payload.username) {
          baselineName = payload.username;
        }

        const baselineEmail = payload.email || '';

        setProfileData(prev => ({
          ...prev,
          userId: payload.id || payload._id || '',
          name: baselineName,
          email: baselineEmail,
          role: payload.role || 'customer'
        }));

        fetchUserProfile();
      } catch (error) {
        console.error("Error breaking token array context sequence:", error);
      }
    }
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3000/users/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const dbData = await response.json();
        if (dbData) {
          const fullName = `${dbData.firstName || ''} ${dbData.lastName || ''}`.trim() || dbData.username || 'Customer Account';

          setProfileData(prev => ({
            ...prev,
            userId: dbData._id || dbData.id || prev.userId,
            name: fullName,
            email: dbData.email || prev.email,
            phone: dbData.phoneNumber || 'Not Provided',
            createdAt: dbData.createdAt ? new Date(dbData.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'June 26, 2026',
            lastLogin: dbData.updatedAt ? new Date(dbData.updatedAt).toLocaleString() : new Date().toLocaleString()
          }));
        }
      }
    } catch (err) {
      console.warn('Unable to sync profile from server:', err);
    }
  };

  const startEditing = () => {
    setEditForm({
      name: profileData.name,
      email: profileData.email,
      phone: profileData.phone === 'Not Provided' ? '' : profileData.phone
    });
    setIsEditing(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const saveProfileUpdates = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    const [firstName, ...lastNameParts] = editForm.name.trim().split(/\s+/);
    const updatePayload = {
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
      firstName,
      lastName: lastNameParts.join(' ')
    };

    try {
      const response = await fetch('http://localhost:3000/users/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(updatePayload)
      });

      if (response.ok) {
        setProfileData(prev => ({
          ...prev,
          name: editForm.name,
          email: editForm.email,
          phone: editForm.phone || 'Not Provided'
        }));
        setIsEditing(false);
        alert("🎉 Profile fields successfully synchronized with database system!");
      } else {
        alert("Server rejected modification validation.");
      }
    } catch (err) {
      console.error(err);
      setProfileData(prev => ({
        ...prev,
        name: editForm.name,
        email: editForm.email,
        phone: editForm.phone || 'Not Provided'
      }));
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-16 overflow-hidden bg-white border border-slate-100 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-300">

      <div className="relative bg-linear-to-r from-slate-900 to-slate-800 px-8 pt-10 pb-20 text-center">
        <div className="absolute top-4 right-4">
          <span className="bg-amber-500/10 text-amber-400 text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full border border-amber-500/20">
            {profileData.role}
          </span>
        </div>
        <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-500 text-slate-900 text-3xl font-black rounded-full shadow-lg border-4 border-white mb-3 uppercase">
          {profileData.name.charAt(0)}
        </div>
        <h3 className="text-xl font-black text-white tracking-tight">{profileData.name}</h3>
        <p className="text-slate-400 text-xs mt-0.5 font-medium">{profileData.email}</p>
      </div>

      <div className="relative px-8 pb-8 -mt-12">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] p-6">

          {isEditing ? (
            <form onSubmit={saveProfileUpdates} className="space-y-5">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <span>⚙️</span> Modify Account Bounds
              </h4>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Full Profile Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={editForm.name}
                  onChange={handleInputChange}
                  className="w-full text-sm font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:bg-white text-slate-900 transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Email Address Endpoint</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={editForm.email}
                  onChange={handleInputChange}
                  className="w-full text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:bg-white text-slate-800 transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Contact Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  value={editForm.phone}
                  onChange={handleInputChange}
                  className="w-full text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:bg-white text-slate-800 transition-all"
                />
              </div>

              <div className="flex space-x-2 pt-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-xs font-bold rounded-xl text-slate-400 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl tracking-wider uppercase transition shadow-md disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "Commit Changes"}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Phone Identity</span>
                  <p className="text-sm font-bold text-slate-800 mt-1 flex items-center gap-2">
                    <span>📞</span> {profileData.phone}
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">System Tier Role</span>
                  <p className="text-sm font-bold text-amber-600 mt-1 flex items-center gap-2 capitalize">
                    <span>🛡️</span> {profileData.role} Mode
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Registration Timeline</span>
                  <p className="text-xs font-bold text-slate-700 mt-1 flex items-center gap-2">
                    <span>🗓️</span> {profileData.createdAt}
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Session Access Status</span>
                  <p className="text-xs font-bold text-slate-700 mt-1 flex items-center gap-2">
                    <span>⚡</span> {profileData.lastLogin}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  Verified Security Layer: <span className="text-emerald-500 font-bold">Active</span>
                </div>
                <button
                  onClick={startEditing}
                  className="inline-flex items-center gap-1 text-xs bg-slate-900 hover:bg-amber-500 hover:text-black text-white font-black px-5 py-2.5 rounded-xl shadow-md transition duration-150 transform active:scale-95 uppercase tracking-wider"
                >
                  <span>✏️</span> Edit Layout
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function OrdersHistoryView() {
  return (
    <div className="max-w-2xl mx-auto mt-12 p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="text-xl font-black text-slate-900 border-b pb-3 mb-4">Past Ordered History</h3>
      <div className="py-8 text-center text-slate-400 text-sm font-medium">
        <p>No processed order archives found on this device cache.</p>
      </div>
    </div>
  );
}

function HelpCentreView() {
  return (
    <div className="max-w-xl mx-auto mt-12 p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="text-xl font-black text-slate-900 border-b pb-3 mb-3">Help Centre</h3>
      <p className="text-sm text-slate-600 leading-relaxed">For support requests regarding field delivery runs, pricing variants, or order drop placements, contact dispatch operations lines directly.</p>
    </div>
  );
}

function TermsView() { return (<div className="max-w-xl mx-auto mt-12 p-8 bg-white rounded-2xl border border-slate-200 shadow-sm"><h3 className="text-xl font-black text-slate-900 border-b pb-3 mb-3">Terms & Conditions</h3><p className="text-xs text-slate-500 leading-relaxed">All distributions submitted are COD.</p></div>); }
function PoliciesView() { return (<div className="max-w-xl mx-auto mt-12 p-8 bg-white rounded-2xl border border-slate-200 shadow-sm"><h3 className="text-xl font-black text-slate-900 border-b pb-3 mb-3">Privacy Policies</h3><p className="text-xs text-slate-500 leading-relaxed">Data drop metrics are stored securely.</p></div>); }
function LicensesView() { return (<div className="max-w-xl mx-auto mt-12 p-8 bg-white rounded-2xl border border-slate-200 shadow-sm"><h3 className="text-xl font-black text-slate-900 border-b pb-3 mb-3">Licenses</h3><p className="text-xs text-slate-500 leading-relaxed">FuelDash software core dependencies layout.</p></div>); }

function InvoiceCheckout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isPlacing, setIsPlacing] = useState(false);

  const billingData = location.state;

  useEffect(() => {
    if (!billingData) {
      alert("No dynamic order context found. Please submit your setup parameters first.");
      navigate('/order');
    }
  }, [billingData, navigate]);

  if (!billingData) return null;

  const FUEL_RATES = { Petrol: 114.51, Diesel: 93.53, Premium: 121.27 };
  const baseRatePerLiter = FUEL_RATES[billingData.fuelType] || 0;

  const subtotal = baseRatePerLiter * parseFloat(billingData.liters);
  const shippingCharge = 40;
  const gstAmount = Math.round(subtotal * 0.18);
  const grandTotalCalculated = subtotal + shippingCharge + gstAmount;

  const handleConfirmOrder = async () => {
    setIsPlacing(true);

    const finalPayload = {
      customer: billingData.customerName,
      phone: billingData.phone,
      address: billingData.address,
      fuelType: billingData.fuelType,
      pricePerLiter: baseRatePerLiter,
      quantity: parseFloat(billingData.liters),
      shippingCharge: shippingCharge,
      gstAmount: gstAmount,
      amount: grandTotalCalculated,
      status: "Pending"
    };

    try {
      const response = await fetch('http://localhost:3000/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalPayload),
      });

      if (response.ok) {
        alert("🎉 Order successfully posted to dispatch dashboard under COD terms!");
        navigate('/home');
      } else {
        alert("Server validation error rejecting payload compilation.");
      }
    } catch (err) {
      console.error(err);
      alert("Connection failure interacting with centralized database service.");
    } finally {
      setIsPlacing(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-slate-100 p-6 print:bg-white print:p-0">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none">

        <div className="bg-slate-900 px-6 py-5 text-white text-center print:bg-black">
          <h2 className="text-xl font-black tracking-tight uppercase">Order Summary Invoice</h2>
          <p className="text-slate-400 text-xs mt-0.5 print:text-slate-600">Mode: Cash On Delivery (COD)</p>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-700">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Customer Details</span>
            <p className="font-bold text-slate-900">{billingData.customerName}</p>
            <p className="text-slate-500 text-xs">{billingData.phone}</p>
            <p className="text-slate-500 text-xs mt-0.5 leading-snug">{billingData.address}</p>
          </div>

          <div className="border-t border-dashed border-slate-200 my-2"></div>

          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Fuel Breakdown</span>

            <div className="flex justify-between">
              <span className="text-slate-500">Fuel Variant:</span>
              <span className="font-bold text-slate-900">{billingData.fuelType}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Rate per Liter:</span>
              <span className="font-semibold text-slate-800">₹{baseRatePerLiter.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Quantity Ordered:</span>
              <span className="font-semibold text-slate-800">{billingData.liters} Ltrs</span>
            </div>

            <div className="flex justify-between text-xs pt-1">
              <span className="text-slate-500">Subtotal:</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Shipping / Delivery Fee:</span>
              <span>₹{shippingCharge.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xs text-amber-700 print:text-slate-700">
              <span>GST (18% Standard):</span>
              <span>+ ₹{gstAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t border-slate-200 my-2"></div>

          <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100 print:bg-slate-100">
            <span className="font-bold text-slate-900">Grand Total (Payable):</span>
            <span className="text-xl font-black text-slate-900">₹{grandTotalCalculated}</span>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col space-y-2 print:hidden">
          <button
            onClick={handleConfirmOrder}
            disabled={isPlacing}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-colors text-sm uppercase tracking-wider disabled:opacity-50"
          >
            {isPlacing ? "Processing Order..." : "Confirm & Place COD Order"}
          </button>

          <button
            onClick={() => window.print()}
            className="w-full bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-2.5 px-4 rounded-xl transition-colors text-xs uppercase tracking-wide flex items-center justify-center gap-1"
          >
            📥 Download Invoice PDF
          </button>
        </div>

      </div>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50">
        <BrowserRouter>
          <Routes>
            <Route element={<><NavigationBar /><Outlet /></>}>
              <Route path='/home' element={<Home />} />
              <Route path='/' element={<Home />} />
              <Route path='/homecomp' element={<Homecomp />} />
              <Route path='/deliveryarea' element={<Deliveryarea />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/dview' element={<Orders />} />
              <Route path='/order' element={<OrderFuel />} />
              <Route path='/payment' element={<InvoiceCheckout />} />
              <Route path='/profile' element={<ProfileView />} />
              <Route path='/orders-history' element={<OrdersHistoryView />} />
              <Route path='/help' element={<HelpCentreView />} />
              <Route path='/terms' element={<TermsView />} />
              <Route path='/policies' element={<PoliciesView />} />
              <Route path='/licenses' element={<LicensesView />} />
            </Route>

            <Route path="/admin" element={<Admin />} />
            <Route path="/agent-dashboard" element={<Orders />} />
          </Routes>
        </BrowserRouter>
      </div>
    </LanguageProvider>
  )
}

export default App;