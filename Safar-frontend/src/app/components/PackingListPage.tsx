import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Backpack, Check, Sparkles, ShoppingBag,
  Shirt, Smartphone, Loader2, FileText, Pill, Package
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import BackButton from './BackButton';
import { getPackingList } from '../../api/ai';

const CATEGORY_META: Record<string, { icon: React.ReactNode; color: string }> = {
  clothing:      { icon: <Shirt       className="w-6 h-6" />, color: 'from-purple-500 to-pink-500'  },
  toiletries:    { icon: <Backpack    className="w-6 h-6" />, color: 'from-green-500 to-teal-500'   },
  electronics:   { icon: <Smartphone  className="w-6 h-6" />, color: 'from-orange-500 to-red-500'   },
  documents:     { icon: <FileText    className="w-6 h-6" />, color: 'from-blue-500 to-indigo-500'  },
  medications:   { icon: <Pill        className="w-6 h-6" />, color: 'from-red-500 to-pink-500'     },
  accessories:   { icon: <Package     className="w-6 h-6" />, color: 'from-yellow-500 to-orange-500'},
  footwear:      { icon: <ShoppingBag className="w-6 h-6" />, color: 'from-teal-500 to-blue-500'   },
  miscellaneous: { icon: <ShoppingBag className="w-6 h-6" />, color: 'from-gray-500 to-gray-700'   },
};

export default function PackingListPage() {
  const { state } = useLocation();
  const formData = state?.formData;

  const [checkedItems, setCheckedItems]           = useState<Set<string>>(new Set());
  const [packingCategories, setPackingCategories] = useState<any[]>([]);
  const [tips, setTips]                           = useState<string[]>([]);
  const [doNotForget, setDoNotForget]             = useState<string[]>([]);
  const [loading, setLoading]                     = useState(false);
  const [error, setError]                         = useState('');
  const [destination, setDestination]             = useState<string>(formData?.destination || '');

  useEffect(() => {
    if (formData?.destination) fetchPackingList();
  }, []);

  const fetchPackingList = async () => {
    const dest = formData?.destination || destination;
    if (!dest.trim()) return;

    setLoading(true);
    setError('');
    setPackingCategories([]);
    setTips([]);
    setDoNotForget([]);

    try {
      const days =
        formData?.startDate && formData?.endDate
          ? Math.round(
              (new Date(formData.endDate).getTime() -
                new Date(formData.startDate).getTime()) /
                86400000
            )
          : 5;

      const res = await getPackingList({
        destination: dest,
        days,
        activities: formData?.interests || [],
        climate:    formData?.budget    || 'moderate',
      });

      const data = res.data?.data || res.data;
      parsePackingData(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to generate packing list. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const parsePackingData = (data: any) => {
    // Structured JSON from backend
    if (data?.categories && typeof data.categories === 'object' && !Array.isArray(data.categories)) {
      const cats = Object.entries(data.categories).map(([key, items]: [string, any]) => {
        const meta = CATEGORY_META[key.toLowerCase()] || {
          icon:  <ShoppingBag className="w-6 h-6" />,
          color: 'from-teal-500 to-blue-500',
        };
        return {
          title: key.charAt(0).toUpperCase() + key.slice(1),
          icon:  meta.icon,
          color: meta.color,
          items: Array.isArray(items) ? items : [],
        };
      }).filter(c => c.items.length > 0);

      setPackingCategories(cats);
      setTips(data.tips || []);
      setDoNotForget(data.doNotForget || []);
      return;
    }

    // Array format fallback
    if (data?.categories && Array.isArray(data.categories)) {
      setPackingCategories(data.categories);
      setTips(data.tips || []);
      return;
    }
  };

  const toggleItem = (itemId: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      next.has(itemId) ? next.delete(itemId) : next.add(itemId);
      return next;
    });
  };

  const totalItems   = packingCategories.reduce((acc, cat) => acc + cat.items.length, 0);
  const checkedCount = checkedItems.size;
  const progress     = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton to="/itinerary" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-100 to-blue-100 text-teal-700 mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">AI Recommended</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">AI Packing List</h1>
          <p className="text-xl text-gray-600">
            {formData?.destination
              ? `Smart recommendations for your ${formData.destination} trip`
              : 'Smart packing recommendations for your trip'}
          </p>
        </motion.div>

        {/* Manual destination input */}
        {!formData?.destination && !loading && packingCategories.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col sm:flex-row gap-4 items-center"
          >
            <input
              type="text"
              value={destination}
              onChange={e => setDestination(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && fetchPackingList()}
              placeholder="Enter your destination (e.g. Shimla, Goa)"
              className="flex-1 px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors text-lg"
            />
            <button
              onClick={fetchPackingList}
              disabled={!destination.trim()}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-blue-500 text-white flex items-center gap-2 hover:shadow-lg transition-all duration-300 disabled:opacity-50 font-medium"
            >
              <Sparkles className="w-5 h-5" />
              Generate List
            </button>
          </motion.div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-8 p-6 bg-red-50 border-2 border-red-200 rounded-2xl text-red-700 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={fetchPackingList} className="text-sm font-medium underline text-red-500 hover:text-red-700 ml-4">
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-gray-400">
            <Loader2 className="w-12 h-12 text-teal-500 animate-spin" />
            <p className="text-lg text-gray-600">AI is generating your packing list…</p>
          </div>
        )}

        {/* Results */}
        {!loading && packingCategories.length > 0 && (
          <>
            {/* Regenerate */}
            <div className="flex justify-end mb-6">
              <button
                onClick={fetchPackingList}
                className="flex items-center gap-2 px-5 py-2 rounded-xl border border-teal-200 text-teal-600 hover:bg-teal-50 transition-colors text-sm font-medium"
              >
                <Sparkles className="w-4 h-4" /> Regenerate
              </button>
            </div>

            {/* Progress Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-3xl p-8 mb-12 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-1">Packing Progress</h2>
                  <p className="text-white/80">{checkedCount} of {totalItems} items packed</p>
                </div>
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Backpack className="w-10 h-10" />
                </div>
              </div>
              <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="h-full bg-white rounded-full"
                />
              </div>
              <p className="text-white/80 mt-2 text-sm">{Math.round(progress)}% complete</p>
            </motion.div>

            {/* Don't Forget Banner */}
            {doNotForget.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 bg-red-50 border-2 border-red-200 rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-red-700 mb-3">⚠️ Don't Forget!</h3>
                <div className="flex flex-wrap gap-2">
                  {doNotForget.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {packingCategories.map((category, catIndex) => (
                <motion.div
                  key={catIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: catIndex * 0.1 + 0.2, duration: 0.5 }}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                >
                  <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold">{category.title}</h3>
                        <p className="text-white/80 text-sm">
                          {category.items.filter((_: any, i: number) => checkedItems.has(`${catIndex}-${i}`)).length}
                          {' '}/ {category.items.length} items
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    {category.items.map((item: string, itemIndex: number) => {
                      const itemId    = `${catIndex}-${itemIndex}`;
                      const isChecked = checkedItems.has(itemId);
                      return (
                        <motion.label
                          key={itemIndex}
                          whileHover={{ x: 4 }}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <div className="relative flex-shrink-0">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleItem(itemId)}
                              className="sr-only"
                            />
                            <div className={`w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${
                              isChecked
                                ? `bg-gradient-to-br ${category.color} border-transparent`
                                : 'border-gray-300 group-hover:border-gray-400'
                            }`}>
                              {isChecked && <Check className="w-4 h-4 text-white" />}
                            </div>
                          </div>
                          <span className={`transition-all duration-300 ${
                            isChecked ? 'text-gray-400 line-through' : 'text-gray-700 group-hover:text-gray-900'
                          }`}>
                            {item}
                          </span>
                        </motion.label>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tips */}
            {tips.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mt-12 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 border border-blue-100"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white flex-shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">AI Smart Tips</h3>
                    <ul className="space-y-2 text-gray-700">
                      {tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-2 flex-shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}