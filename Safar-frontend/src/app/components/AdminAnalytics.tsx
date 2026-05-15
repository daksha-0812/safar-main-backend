import AdminLayout from './AdminLayout';
import { motion } from 'motion/react';
import { TrendingUp, MapPin, Users as UsersIcon, Calendar } from 'lucide-react';

export default function AdminAnalytics() {
  const popularDestinations = [
    { name: 'Himalayas', bookings: 145, revenue: 3625000, growth: '+24%' },
    { name: 'Goa Beaches', bookings: 132, revenue: 1980000, growth: '+18%' },
    { name: 'Rajasthan', bookings: 98, revenue: 2940000, growth: '+31%' },
    { name: 'Kerala', bookings: 87, revenue: 1740000, growth: '+12%' },
    { name: 'Ladakh', bookings: 76, revenue: 2660000, growth: '+45%' }
  ];

  const userGrowthData = [
    { month: 'Oct', users: 1250 },
    { month: 'Nov', users: 1580 },
    { month: 'Dec', users: 2100 },
    { month: 'Jan', users: 2890 },
    { month: 'Feb', users: 3620 },
    { month: 'Mar', users: 4480 }
  ];

  const bookingTrends = [
    { category: 'Adventure', percentage: 35, color: 'from-orange-500 to-red-500' },
    { category: 'Beach', percentage: 28, color: 'from-blue-500 to-cyan-500' },
    { category: 'Cultural', percentage: 22, color: 'from-purple-500 to-pink-500' },
    { category: 'Spiritual', percentage: 15, color: 'from-teal-500 to-green-500' }
  ];

  const maxUsers = Math.max(...userGrowthData.map(d => d.users));
  const maxBookings = Math.max(...popularDestinations.map(d => d.bookings));

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Analytics Dashboard</h2>
          <p className="text-gray-600">Insights into bookings, user growth, and destination trends</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Revenue</p>
            <p className="text-3xl font-bold text-gray-800">₹12.9M</p>
            <p className="text-green-600 text-sm font-semibold mt-2">+27.3% this month</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Total Bookings</p>
            <p className="text-3xl font-bold text-gray-800">538</p>
            <p className="text-green-600 text-sm font-semibold mt-2">+18.5% this month</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
              <UsersIcon className="w-6 h-6 text-white" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Active Users</p>
            <p className="text-3xl font-bold text-gray-800">4,480</p>
            <p className="text-green-600 text-sm font-semibold mt-2">+23.7% this month</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <p className="text-gray-600 text-sm mb-1">Avg. Trip Value</p>
            <p className="text-3xl font-bold text-gray-800">₹23,987</p>
            <p className="text-green-600 text-sm font-semibold mt-2">+8.2% this month</p>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Growth Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">User Growth Trend</h3>
            <div className="flex items-end justify-between gap-3 h-64">
              {userGrowthData.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.users / maxUsers) * 100}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-blue-500 to-cyan-500 rounded-t-lg relative group"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {data.users} users
                    </div>
                  </motion.div>
                  <span className="text-sm text-gray-600 font-medium">{data.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Booking Category Trends */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Booking Category Trends</h3>
            <div className="space-y-6">
              {bookingTrends.map((trend, index) => (
                <motion.div
                  key={trend.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 font-medium">{trend.category}</span>
                    <span className="text-gray-800 font-bold">{trend.percentage}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${trend.percentage}%` }}
                      transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                      className={`h-full bg-gradient-to-r ${trend.color}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Popular Destinations Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-800">Most Popular Destinations</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Destination</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Bookings</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Revenue</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Growth</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Popularity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {popularDestinations.map((dest, index) => (
                  <motion.tr
                    key={dest.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-800">{dest.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">{dest.bookings}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700 font-medium">₹{(dest.revenue / 100000).toFixed(1)}L</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-green-600 font-semibold">{dest.growth}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-full max-w-xs">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(dest.bookings / maxBookings) * 100}%` }}
                            transition={{ delay: 0.8 + index * 0.05, duration: 0.5 }}
                            className="h-full bg-gradient-to-r from-teal-500 to-blue-500"
                          />
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
