import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building, Plus, User, Menu, X, LogOut, Heart, UserCircle, Shield, Briefcase, Users, BarChart3, MapPin, ListChecks, MessageSquare, Wallet, Calendar, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { webSocketService } from '../services/websocketService';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, token } = useAuth();

  // Notifications state
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [recentNotifs, setRecentNotifs] = useState<any[]>([]);

  const RAW_BASE = (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:8889';
  const base = (RAW_BASE as string).replace(/\/+$/, '');
  const apiBase = base.endsWith('/api') ? base : `${base}/api`;
  const headers = useMemo(() => ({
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  }), [token]);

  const fetchUnread = async () => {
    if (!isAuthenticated || !token) return;
    try {
      const res = await fetch(`${apiBase}/notifications/unread-count`, { headers });
      if (!res.ok) return;
      const data = await res.json();
      setUnreadCount(data.unread || 0);
    } catch (_) { }
  };

  const fetchRecent = async () => {
    if (!isAuthenticated || !token) return;
    try {
      const res = await fetch(`${apiBase}/notifications/recent`, { headers });
      if (!res.ok) return;
      const list = await res.json();
      setRecentNotifs(Array.isArray(list) ? list.slice(0, 8) : []);
    } catch (_) { }
  };

  const markRead = async (id: string) => {
    try {
      if (!isAuthenticated || !token) return;
      await fetch(`${apiBase}/notifications/${id}/read`, { method: 'PATCH', headers });
      await fetchUnread();
      await fetchRecent();
    } catch (_) { }
  };

  useEffect(() => {
    if (!isAuthenticated || !token) return;
    fetchUnread();
    fetchRecent();
    const unsubscribeNotification = webSocketService.onNotification(() => {
      setUnreadCount(prev => prev + 1);
      fetchRecent();
    });
    const iv = setInterval(fetchUnread, 30000);
    return () => {
      clearInterval(iv);
      unsubscribeNotification();
    };
  }, [isAuthenticated, token]);

  const getNavItems = () => {
    const baseItems = [
      { path: '/', label: 'Home', icon: Home },
      { path: '/properties', label: 'Properties', icon: Building },
      { path: '/about', label: 'About Us', icon: Users },
      { path: '/contact', label: 'Contact', icon: MessageSquare },
    ];

    if (!isAuthenticated || !user) return baseItems;

    switch (user.role) {
      case 'ADMIN':
        return [
          { path: '/', label: 'Home', icon: Home },
          { path: '/dashboard/admin', label: 'Admin Dashboard', icon: Shield },
          { path: '/about', label: 'About Us', icon: Users },
          { path: '/contact', label: 'Contact', icon: MessageSquare },
        ];
      case 'AGENT':
        return [
          { path: '/', label: 'Home', icon: Home },
          { path: '/properties', label: 'Properties', icon: Building },
          { path: '/dashboard/agent', label: 'Agent Dashboard', icon: Briefcase },
          { path: '/add-property', label: 'Add Property', icon: Plus },
        ];
      case 'USER':
      default:
        return [
          { path: '/', label: 'Home', icon: Home },
          { path: '/properties', label: 'Properties', icon: Building },
          { path: '/dashboard/client', label: 'My Dashboard', icon: User },
        ];
    }
  };

  const getUserNavItems = () => {
    if (!isAuthenticated || !user) return [];
    const baseUserItems = [{ path: '/profile', label: 'Profile', icon: UserCircle }];
    switch (user.role) {
      case 'ADMIN':
        return [
          ...baseUserItems,
          { path: '/admin/users', label: 'Manage Users', icon: Users },
          { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
          { path: '/admin/properties', label: 'Approvals', icon: ListChecks },
          { path: '/admin/locations', label: 'Locations', icon: MapPin },
          { path: '/admin/inquiries', label: 'All Inquiries', icon: MessageSquare },
          { path: '/inquiries/owner', label: 'Property Inquiries', icon: MessageSquare },
        ];
      case 'AGENT':
        return [
          ...baseUserItems,
          { path: '/favorites', label: 'Favorites', icon: Heart },
          { path: '/inquiries/owner', label: 'Property Inquiries', icon: MessageSquare },
        ];
      case 'USER':
      default:
        return [
          ...baseUserItems,
          { path: '/favorites', label: 'Favorites', icon: Heart },
          { path: '/inquiries', label: 'My Inquiries', icon: MessageSquare },
          { path: '/wallet', label: 'My Wallet', icon: Wallet },
          { path: '/bookings', label: 'My Bookings', icon: Calendar },
        ];
    }
  };

  const navItems = getNavItems();
  const userNavItems = getUserNavItems();
  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black text-gray-900 tracking-tighter italic">RE HUB</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isActive(item.path)
                    ? 'bg-primary-50 text-primary-700 shadow-sm'
                    : 'text-gray-500 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated && (
              <div className="relative">
                <button
                  onClick={async () => { setNotifOpen(v => !v); if (!notifOpen) { await fetchRecent(); } }}
                  className="relative p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-50 rounded-xl transition-all"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 z-50 overflow-hidden">
                    <div className="px-5 py-2 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b">Notifications</div>
                    <ul className="max-h-96 overflow-auto">
                      {recentNotifs.length === 0 ? (
                        <div className="px-5 py-8 text-center text-xs font-bold text-gray-400">All caught up!</div>
                      ) : (
                        recentNotifs.map((n: any) => (
                          <li key={n.id} className={`px-5 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer transition-colors ${n.read ? 'opacity-60' : ''}`}
                            onClick={async () => { await markRead(n.id); setNotifOpen(false); if (n.link) navigate(n.link); }}>
                            <div className="text-xs font-black text-gray-900">{n.title}</div>
                            {n.body && <div className="text-[11px] text-gray-500 mt-1 font-medium">{n.body}</div>}
                          </li>
                        ))
                      )}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {isAuthenticated ? (
              <div className="relative group">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-3 bg-gray-50 hover:bg-gray-100 p-1.5 pr-4 rounded-2xl transition-all border border-gray-100"
                >
                  <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                    {user?.role === 'ADMIN' ? <Shield className="w-4 h-4" /> : user?.role === 'AGENT' ? <Briefcase className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-xs font-black text-gray-900 tracking-tight">{user?.firstName}</span>
                    <span className="text-[9px] font-black text-primary-600 uppercase tracking-widest">{user?.role === 'USER' ? 'CLIENT' : user?.role}</span>
                  </div>
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 z-50">
                    {userNavItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center space-x-3 px-5 py-2.5 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-primary-600 hover:bg-gray-50 transition-colors"
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                    <div className="mt-2 pt-2 border-t border-gray-100 px-3">
                      <button
                        onClick={() => { setIsUserMenuOpen(false); logout(); navigate('/login'); }}
                        className="w-full flex items-center space-x-3 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="px-5 py-2 text-[10px] font-black uppercase tracking-widest text-primary-900 border-2 border-primary-900 rounded-xl hover:bg-primary-900 hover:text-white transition-all active:scale-95">
                  Login
                </Link>
                <Link to="/register" className="px-5 py-2 text-[10px] font-black uppercase tracking-widest bg-primary-900 text-white border-2 border-primary-900 rounded-xl hover:bg-white hover:text-primary-900 transition-all active:scale-95 shadow-lg shadow-primary-200">
                  Register
                </Link>
              </div>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-50 rounded-xl"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 bg-white overflow-hidden shadow-2xl"
          >
            <div className="p-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-4 p-4 rounded-2xl text-sm font-black uppercase tracking-widest text-gray-600 hover:bg-primary-50 hover:text-primary-700 transition-all"
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
              {!isAuthenticated && (
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center p-4 rounded-2xl border-2 border-primary-900 text-xs font-black uppercase tracking-widest">Login</Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center p-4 rounded-2xl bg-primary-900 text-white text-xs font-black uppercase tracking-widest">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
