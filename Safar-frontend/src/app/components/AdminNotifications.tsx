import AdminLayout from './AdminLayout';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Send, Users, User, Check, Loader2, RefreshCw, Trash2 } from 'lucide-react';
import { sendNotification, getAdminNotifications, deleteNotification } from '../../api/notifications';
import { getAdminUsers } from '../../api/admin';

interface RealUser {
  _id: string;
  name: string;
  email: string;
}

interface RealNotification {
  _id: string;
  title: string;
  message: string;
  sentTo: string;
  createdAt: string;
  status?: string;
}

export default function AdminNotifications() {
  const [notificationType, setNotificationType] = useState<'all' | 'specific'>('all');
  const [selectedUsers, setSelectedUsers]       = useState<string[]>([]);
  const [title, setTitle]                       = useState('');
  const [message, setMessage]                   = useState('');
  const [sending, setSending]                   = useState(false);
  const [sendSuccess, setSendSuccess]           = useState(false);
  const [sendError, setSendError]               = useState('');

  const [users, setUsers]                       = useState<RealUser[]>([]);
  const [loadingUsers, setLoadingUsers]         = useState(false);

  const [notifications, setNotifications]       = useState<RealNotification[]>([]);
  const [loadingNotifs, setLoadingNotifs]       = useState(true);
  const [deletingId, setDeletingId]             = useState<string | null>(null);

  // ── Fetch users for specific targeting ──────────────────────
  useEffect(() => {
    if (notificationType === 'specific') fetchUsers();
  }, [notificationType]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await getAdminUsers();
      const data = res.data?.users ?? res.data ?? [];
      setUsers(Array.isArray(data) ? data : []);
    } catch {
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  };

  // ── Fetch recent notifications ───────────────────────────────
  useEffect(() => { fetchNotifications(); }, []);

  const fetchNotifications = async () => {
    setLoadingNotifs(true);
    try {
      const res = await getAdminNotifications();
      const data = res.data?.notifications ?? res.data ?? [];
      setNotifications(Array.isArray(data) ? data : []);
    } catch {
      setNotifications([]);
    } finally {
      setLoadingNotifs(false);
    }
  };

  // ── Toggle user selection ────────────────────────────────────
  const toggleUser = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  // ── Send notification ────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !title.trim()) return;
    setSending(true);
    setSendError('');
    try {
      await sendNotification({
        title,
        message,
        sendToAll: notificationType === 'all',
        targetUsers: notificationType === 'specific' ? selectedUsers : undefined,
      });
      setSendSuccess(true);
      setTitle('');
      setMessage('');
      setSelectedUsers([]);
      fetchNotifications();
      setTimeout(() => setSendSuccess(false), 3000);
    } catch (err: any) {
      setSendError(err?.response?.data?.message || 'Failed to send notification.');
    } finally {
      setSending(false);
    }
  };

  // ── Delete notification ──────────────────────────────────────
  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteNotification(id);
      setNotifications(prev => prev.filter(n => n._id !== id));
    } catch {
      // fail silently
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const diff = Date.now() - d.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-6xl">

        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Send Notifications</h2>
          <p className="text-gray-600">Notify users about new trips, offers, and updates</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Send Notification Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Create Notification</h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Recipient Type */}
              <div>
                <label className="block text-gray-700 font-medium mb-3">Send To</label>
                <div className="flex gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setNotificationType('all')}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 transition-all ${
                      notificationType === 'all'
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    <span className="font-medium">All Users</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setNotificationType('specific')}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 transition-all ${
                      notificationType === 'specific'
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <User className="w-5 h-5" />
                    <span className="font-medium">Specific Users</span>
                  </motion.button>
                </div>
              </div>

              {/* User Selection */}
              {notificationType === 'specific' && (
                <div>
                  <label className="block text-gray-700 font-medium mb-3">Select Users</label>
                  {loadingUsers ? (
                    <div className="flex items-center justify-center py-8 text-gray-400">
                      <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading users…
                    </div>
                  ) : users.length === 0 ? (
                    <p className="text-gray-500 text-sm py-4 text-center">No users found.</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {users.map(user => (
                        <motion.div
                          key={user._id}
                          whileHover={{ scale: 1.01 }}
                          onClick={() => toggleUser(user._id)}
                          className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            selectedUsers.includes(user._id)
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <div>
                            <p className="font-medium text-gray-800">{user.name}</p>
                            <p className="text-sm text-gray-600">{user.email}</p>
                          </div>
                          {selectedUsers.includes(user._id) && (
                            <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Title */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                  placeholder="Notification title…"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="Write your notification message here..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                />
              </div>

              {/* Error */}
              {sendError && (
                <p className="text-red-500 text-sm">{sendError}</p>
              )}

              {/* Send Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={sending || !message.trim() || !title.trim() || (notificationType === 'specific' && selectedUsers.length === 0)}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending
                  ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending…</>
                  : <><Send className="w-5 h-5" /> Send Notification</>
                }
              </motion.button>
            </form>
          </motion.div>

          {/* Recent Notifications */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Recent</h3>
              <button
                onClick={fetchNotifications}
                className="text-gray-400 hover:text-teal-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {loadingNotifs ? (
              <div className="flex items-center justify-center py-8 text-gray-400">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : notifications.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-8">No notifications sent yet.</p>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {notifications.map((notif, index) => (
                  <motion.div
                    key={notif._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 rounded-xl bg-gray-50 border border-gray-200"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-gray-800 font-medium mb-1">{notif.title}</p>
                      <button
                        onClick={() => handleDelete(notif._id)}
                        disabled={deletingId === notif._id}
                        className="text-red-300 hover:text-red-500 transition-colors flex-shrink-0"
                      >
                        {deletingId === notif._id
                          ? <Loader2 className="w-4 h-4 animate-spin" />
                          : <Trash2 className="w-4 h-4" />
                        }
                      </button>
                    </div>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">{notif.message}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{notif.sentTo || 'All Users'}</span>
                      <span>{formatDate(notif.createdAt)}</span>
                    </div>
                    <div className="mt-2">
                      <span className="inline-block px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                        sent
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Success Toast */}
        {sendSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-24 right-8 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-50"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Notification sent!</p>
              <p className="text-sm text-white/90">
                {notificationType === 'all' ? 'Sent to all users' : `Sent to ${selectedUsers.length} users`}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}