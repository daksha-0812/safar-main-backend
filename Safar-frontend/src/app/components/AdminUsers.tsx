import AdminLayout from './AdminLayout';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Search, Shield, Ban, Mail, MapPin, Calendar, Loader2, RefreshCw, Check } from 'lucide-react';
import { getAdminUsers, updateUserRole, deleteUser } from '../../api/admin';

// ── Types ──────────────────────────────────────────────────────
interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  tripsBooked?: number;
  savedTrips?: any[];
  createdAt?: string;
  isVerified?: boolean;
  isActive?: boolean;
  avatar?: string;
}

export default function AdminUsers() {
  const [searchTerm, setSearchTerm]     = useState('');
  const [users, setUsers]               = useState<User[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState('');
  const [togglingId, setTogglingId]     = useState<string | null>(null);

  // ── Fetch users ──────────────────────────────────────────────
  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const res  = await getAdminUsers();
      const data = res.data?.users ?? res.data ?? [];
      setUsers(Array.isArray(data) ? data : []);
    } catch {
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // ── Toggle active/disabled ───────────────────────────────────
  const toggleUserStatus = async (user: User) => {
    const newRole = user.role === 'disabled' ? 'user' : 'disabled';
    setTogglingId(user._id);
    try {
      await updateUserRole(user._id, newRole);
      setUsers(prev =>
        prev.map(u => u._id === user._id ? { ...u, role: newRole } : u)
      );
    } catch {
      alert('Failed to update user status.');
    } finally {
      setTogglingId(null);
    }
  };

  // ── Filter ───────────────────────────────────────────────────
  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ── Derived stats ────────────────────────────────────────────
  const activeCount  = users.filter(u => u.role !== 'disabled').length;
  const totalBookings = users.reduce((sum, u) =>
    sum + (u.tripsBooked ?? u.savedTrips?.length ?? 0), 0
  );

  // ── Helpers ──────────────────────────────────────────────────
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  const isDisabled = (u: User) => u.role === 'disabled';

  const getInitial = (name: string) => name.charAt(0).toUpperCase();

  return (
    <AdminLayout>
      <div className="space-y-6">

        {/* ── Header ── */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-1">User Management</h2>
            <p className="text-gray-500">View and manage all registered users</p>
          </div>
          <button
            onClick={fetchUsers}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>

        {/* ── Error ── */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 flex justify-between items-center">
            {error}
            <button onClick={fetchUsers} className="text-sm underline">Retry</button>
          </div>
        )}

        {/* ── Stats ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Users',    value: users.length,   icon: Shield, gradient: 'from-blue-500 to-cyan-500'    },
            { label: 'Active Users',   value: activeCount,    icon: Check,  gradient: 'from-green-500 to-emerald-500' },
            { label: 'Total Bookings', value: totalBookings,  icon: MapPin, gradient: 'from-purple-500 to-pink-500'  },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-800">
                      {loading ? '—' : stat.value.toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Search ── */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search by name or email…"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
            />
          </div>
        </div>

        {/* ── Loading ── */}
        {loading ? (
          <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
            <span>Loading users…</span>
          </div>
        ) : (
          <>
            {/* ── Table ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      {['User', 'Email', 'Role', 'Trips', 'Joined', 'Status', 'Action'].map(h => (
                        <th key={h} className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filtered.map((user, index) => (
                      <motion.tr
                        key={user._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.04 }}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* Avatar + Name */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {user.avatar ? (
                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                                {getInitial(user.name)}
                              </div>
                            )}
                            <span className="font-medium text-gray-800">{user.name}</span>
                          </div>
                        </td>

                        {/* Email */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Mail className="w-4 h-4 flex-shrink-0" />
                            <span className="text-sm truncate max-w-[180px]">{user.email}</span>
                          </div>
                        </td>

                        {/* Role */}
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-lg text-xs font-semibold capitalize ${
                            user.role === 'admin'
                              ? 'bg-purple-100 text-purple-700'
                              : user.role === 'disabled'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {user.role}
                          </span>
                        </td>

                        {/* Trips */}
                        <td className="px-6 py-4">
                          <span className="text-gray-700 font-medium">
                            {(user.tripsBooked ?? user.savedTrips?.length ?? 0)} trips
                          </span>
                        </td>

                        {/* Joined */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-gray-500">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{formatDate(user.createdAt)}</span>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            isDisabled(user)
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {isDisabled(user) ? 'Disabled' : 'Active'}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="px-6 py-4">
                          {user.role === 'admin' ? (
                            <span className="text-xs text-gray-400 italic">Protected</span>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => toggleUserStatus(user)}
                              disabled={togglingId === user._id}
                              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-60 ${
                                isDisabled(user)
                                  ? 'bg-green-500 text-white hover:bg-green-600'
                                  : 'bg-red-500 text-white hover:bg-red-600'
                              }`}
                            >
                              {togglingId === user._id
                                ? <Loader2 className="w-4 h-4 animate-spin" />
                                : <Ban className="w-4 h-4" />}
                              {isDisabled(user) ? 'Enable' : 'Disable'}
                            </motion.button>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* ── Empty State ── */}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Shield className="w-12 h-12 mx-auto mb-3 text-gray-200" />
                <p className="text-lg">
                  {users.length === 0 ? 'No users registered yet.' : 'No users match your search.'}
                </p>
              </div>
            )}

            {/* ── Result count ── */}
            {filtered.length > 0 && (
              <p className="text-sm text-gray-400 text-right">
                Showing <span className="font-semibold text-gray-600">{filtered.length}</span> of{' '}
                <span className="font-semibold text-gray-600">{users.length}</span> users
              </p>
            )}
          </>
        )}
      </div>
    </AdminLayout>
  );
}