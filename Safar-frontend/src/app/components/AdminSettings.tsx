import AdminLayout from './AdminLayout';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Save, DollarSign, Tag, ToggleLeft, ToggleRight } from 'lucide-react';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    defaultCurrency: 'INR',
    minTripPrice: 10000,
    maxTripPrice: 100000,
    bookingFee: 5,
    enableAI: true,
    enableNotifications: true,
    enableReviews: true,
    enableGroupBooking: true,
    platformName: 'Safar',
    supportEmail: 'support@safar.com'
  });

  const [saved, setSaved] = useState(false);

  const categories = [
    { id: 'adventure', name: 'Adventure', enabled: true },
    { id: 'beach', name: 'Beach', enabled: true },
    { id: 'cultural', name: 'Cultural', enabled: true },
    { id: 'spiritual', name: 'Spiritual', enabled: true },
    { id: 'mountain', name: 'Mountain', enabled: true },
    { id: 'wildlife', name: 'Wildlife', enabled: false }
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings({
      ...settings,
      [key]: !settings[key]
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Platform Settings</h2>
          <p className="text-gray-600">Configure pricing, categories, and platform features</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* General Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center">
                <Tag className="w-4 h-4 text-white" />
              </div>
              General Settings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Platform Name</label>
                <input
                  type="text"
                  value={settings.platformName}
                  onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Support Email</label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Default Currency</label>
                <select
                  value={settings.defaultCurrency}
                  onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Booking Fee (%)</label>
                <input
                  type="number"
                  value={settings.bookingFee}
                  onChange={(e) => setSettings({ ...settings, bookingFee: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                />
              </div>
            </div>
          </motion.div>

          {/* Pricing Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-white" />
              </div>
              Pricing Configuration
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Minimum Trip Price (₹)</label>
                <input
                  type="number"
                  value={settings.minTripPrice}
                  onChange={(e) => setSettings({ ...settings, minTripPrice: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Maximum Trip Price (₹)</label>
                <input
                  type="number"
                  value={settings.maxTripPrice}
                  onChange={(e) => setSettings({ ...settings, maxTripPrice: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                />
              </div>
            </div>
          </motion.div>

          {/* Feature Toggles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <ToggleRight className="w-4 h-4 text-white" />
              </div>
              Enable/Disable Features
            </h3>

            <div className="space-y-4">
              {[
                { key: 'enableAI', label: 'AI-Powered Features', description: 'Enable AI itinerary planning and recommendations' },
                { key: 'enableNotifications', label: 'Push Notifications', description: 'Send notifications to users' },
                { key: 'enableReviews', label: 'User Reviews', description: 'Allow users to rate and review trips' },
                { key: 'enableGroupBooking', label: 'Group Booking', description: 'Enable group trip bookings' }
              ].map((feature, index) => (
                <motion.div
                  key={feature.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-200"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{feature.label}</p>
                    <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleSetting(feature.key as keyof typeof settings)}
                    className={`p-2 rounded-xl transition-all ${
                      settings[feature.key as keyof typeof settings]
                        ? 'bg-gradient-to-r from-teal-500 to-blue-500'
                        : 'bg-gray-300'
                    }`}
                  >
                    {settings[feature.key as keyof typeof settings] ? (
                      <ToggleRight className="w-6 h-6 text-white" />
                    ) : (
                      <ToggleLeft className="w-6 h-6 text-gray-600" />
                    )}
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Categories Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 border border-gray-200"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Manage Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    category.enabled
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-gray-300 bg-gray-50 opacity-60'
                  }`}
                >
                  <p className="font-medium text-gray-800">{category.name}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {category.enabled ? 'Active' : 'Disabled'}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Save className="w-5 h-5" />
            Save Changes
          </motion.button>
        </form>

        {/* Success Message */}
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-24 right-8 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-50"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Save className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Settings saved successfully!</p>
              <p className="text-sm text-white/90">Your changes have been applied</p>
            </div>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}
