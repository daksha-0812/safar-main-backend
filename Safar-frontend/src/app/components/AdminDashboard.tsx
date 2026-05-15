import AdminLayout from './AdminLayout';
import { motion } from 'motion/react';
import { Users, Package, Calendar, TrendingUp, Activity, Loader2, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getAdminStats } from '../../api/admin';

interface Stats {
  totalUsers: number;
  activeTrips: number;
  upcomingTrips: number;
  totalBookings: number;
  userGrowth?: string;
  tripGrowth?: string;
  upcomingGrowth?: string;
  bookingGrowth?: string;
}

interface ActivityItem {
  user: string;
  action: string;
  time: string;
}

interface BookingTrend {
  month: string;
  bookings: number;
}

export default function AdminDashboard() {
  const [stats, setStats]               = useState<Stats | null>(null);
  const [activity, setActivity]         = useState<ActivityItem[]>([]);
  const [bookingData, setBookingData]   = useState<BookingTrend[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState('');

  // ── Fetch stats ──────────────────────────────────────────────
  const fetchStats = async () => {
    setLoading(true);
    setError('');
    try {
      const res  = await getAdminStats();
      const data = res.data?.data || res.data;

      // ── Normalise stats ──
      setStats({
        totalUsers:    data.totalUsers    ?? data.users    ?? 0,
        activeTrips:   data.activeTrips   ?? data.trips    ?? 0,
        upcomingTrips: data.upcomingTrips ?? data.upcoming ?? 0,
        totalBookings: data.totalBookings ?? data.bookings ?? 0,
        userGrowth:     data.userGrowth     ?? '+0%',
        tripGrowth:     data.tripGrowth     ?? '+0%',
        upcomingGrowth: data.upcomingGrowth ?? '+0%',
        bookingGrowth:  data.bookingGrowth  ?? '+0%',
      });

      // ── Recent activity ──
      const acts: ActivityItem[] = data.recentActivity ?? data.activity ?? [];
      setActivity(acts.slice(0, 6));

      // ── Booking trends ──
      const trends: BookingTrend[] = data.bookingTrends ?? data.trends ?? data.monthlyBookings ?? [];
      setBookingData(trends.slice(0, 6));
    } catch {
      setError('Failed to load dashboard stats.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStats(); }, []);

  // ── Stat card config ─────────────────────────────────────────
  const statCards = stats
    ? [
        { title: 'Total Users',     value: stats.totalUsers.toLocaleString(),    change: stats.userGrowth!,     icon: Users,       color: 'from-blue-500 to-cyan-500'     },
        { title: 'Active Trips',    value: stats.activeTrips.toLocaleString(),   change: stats.tripGrowth!,     icon: Package,     color: 'from-teal-500 to-green-500'    },
        { title: 'Upcoming Trips',  value: stats.upcomingTrips.toLocaleString(), change: stats.upcomingGrowth!, icon: Calendar,    color: 'from-purple-500 to-pink-500'   },
        { title: 'Total Bookings',  value: stats.totalBookings.toLocaleString(), change: stats.bookingGrowth!,  icon: TrendingUp,  color: 'from-orange-500 to-red-500'    },
      ]
    : [];

  const maxBookings = bookingData.length
    ? Math.max(...bookingData.map(d => d.bookings))
    : 1;

  // ── Fallback activity (if backend doesn't send any) ──────────
  const displayActivity: ActivityItem[] = activity.length
    ? activity
    : [];

  // ── Loading ──────────────────────────────────────────────────
  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh] gap-4 text-gray-400">
          <Loader2 className="w-10 h-10 animate-spin text-teal-500" />
          <p className="text-lg">Loading dashboard…</p>
        </div>
      </AdminLayout>
    );
  }

  // ── Error ────────────────────────────────────────────────────
  if (error) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-gray-500">
          <p className="text-red-500 text-lg">{error}</p>
          <button
            onClick={fetchStats}
            className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> Retry
          </button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">

        {/* ── Page Title ── */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-1">Dashboard Overview</h2>
            <p className="text-gray-500">Welcome back! Here's what's happening on your platform.</p>
          </div>
          <button
            onClick={fetchStats}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>

        {/* ── Stats Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-sm font-semibold ${
                    stat.change.startsWith('-') ? 'text-red-500' : 'text-green-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-gray-500 text-sm mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              </motion.div>
            );
          })}
        </div>

        {/* ── Charts + Activity ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Booking Trends Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Booking Trends</h3>
                <p className="text-gray-500 text-sm">Monthly performance</p>
              </div>
            </div>

            {bookingData.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-gray-400">
                <p>No booking trend data available yet.</p>
              </div>
            ) : (
              <div className="flex items-end justify-between gap-4 h-64">
                {bookingData.map((data, index) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.bookings / maxBookings) * 100}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                      className="w-full bg-gradient-to-t from-teal-500 to-blue-500 rounded-t-lg relative group cursor-default"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {data.bookings.toLocaleString()} bookings
                      </div>
                    </motion.div>
                    <span className="text-sm text-gray-600 font-medium">{data.month}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>

            {displayActivity.length === 0 ? (
              <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
                No recent activity yet.
              </div>
            ) : (
              <div className="space-y-4">
                {displayActivity.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                  >
                    <div className="w-2 h-2 rounded-full bg-teal-500 mt-2 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 font-medium truncate">{item.user}</p>
                      <p className="text-xs text-gray-500">{item.action}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </AdminLayout>
  );
}