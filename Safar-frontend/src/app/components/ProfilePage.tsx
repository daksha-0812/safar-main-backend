import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  User, MapPin, Heart, Calendar, LogOut,
  Edit, Plane, Star, X, Check, Loader2, Trash2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { updateProfile } from '../../api/auth';
import { getSavedTrips, removeSavedTrip } from '../../api/savedTrips';
import BackButton from './BackButton';

interface SavedTrip {
  _id: string;
  title: string;
  destination: string;
  image?: string;
  startDate?: string;
  endDate?: string;
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [savedTrips, setSavedTrips]     = useState<SavedTrip[]>([]);
  const [loadingTrips, setLoadingTrips] = useState(true);

  const [editMode, setEditMode]         = useState(false);
  const [editName, setEditName]         = useState(user?.name || '');
  const [editLoading, setEditLoading]   = useState(false);
  const [editError, setEditError]       = useState('');
  const [editSuccess, setEditSuccess]   = useState('');

  const [removingId, setRemovingId]     = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res   = await getSavedTrips();
        const trips = res.data?.savedTrips ?? res.data ?? [];
        setSavedTrips(Array.isArray(trips) ? trips : []);
      } catch {
        setSavedTrips([]);
      } finally {
        setLoadingTrips(false);
      }
    })();
  }, []);

  const handleUpdateProfile = async () => {
    if (!editName.trim()) { setEditError('Name cannot be empty.'); return; }
    setEditLoading(true);
    setEditError('');
    setEditSuccess('');
    try {
      await updateProfile({ name: editName });
      setEditSuccess('Profile updated!');
      setEditMode(false);
    } catch (err: any) {
      setEditError(err?.response?.data?.message || 'Update failed.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleRemoveTrip = async (tripId: string) => {
    setRemovingId(tripId);
    try {
      await removeSavedTrip(tripId);
      setSavedTrips(prev => prev.filter(t => t._id !== tripId));
    } catch {
      // silently fail
    } finally {
      setRemovingId(null);
    }
  };

  const formatDateRange = (start?: string, end?: string) => {
    if (!start) return '—';
    const s = new Date(start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (!end) return s;
    const e = new Date(end).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return `${s} – ${e}`;
  };

  const getTripStatus = (start?: string, end?: string) => {
    if (!start) return 'Saved';
    const now = new Date(), s = new Date(start), e = end ? new Date(end) : s;
    if (now < s) return 'Upcoming';
    if (now > e) return 'Completed';
    return 'Ongoing';
  };

  const handleLogout = () => { logout(); navigate('/'); };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p className="text-lg mb-4">Please log in to view your profile.</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton to="/" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl mb-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')]" />

          <div className="relative flex flex-col md:flex-row items-center gap-8">

            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center shadow-xl">
                <span className="text-5xl font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <button
                onClick={() => {
                  setEditMode(true);
                  setEditError('');
                  setEditSuccess('');
                  setEditName(user.name);
                }}
                className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-white text-teal-600 flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
              >
                <Edit className="w-5 h-5" />
              </button>
            </div>

            {/* Name / Edit */}
            <div className="flex-1 text-center md:text-left">
              {editMode ? (
                <div className="space-y-3">
                  <input
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    className="w-full max-w-xs px-4 py-2 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white"
                    placeholder="Your name"
                  />
                  {editError   && <p className="text-red-200 text-sm">{editError}</p>}
                  {editSuccess && <p className="text-green-200 text-sm">{editSuccess}</p>}
                  <div className="flex gap-3">
                    <button
                      onClick={handleUpdateProfile}
                      disabled={editLoading}
                      className="px-4 py-2 rounded-xl bg-white text-teal-600 font-medium flex items-center gap-2 hover:bg-white/90 transition-colors disabled:opacity-60"
                    >
                      {editLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                      Save
                    </button>
                    <button
                      onClick={() => { setEditMode(false); setEditName(user.name); }}
                      className="px-4 py-2 rounded-xl bg-white/20 text-white flex items-center gap-2 hover:bg-white/30 transition-colors"
                    >
                      <X className="w-4 h-4" /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-4xl mb-2">{user.name}</h1>
                  <p className="text-white/90 mb-1">{user.email}</p>
                  <p className="text-white/70 text-sm mb-6">
                    {user.role === 'admin' ? '👑 Admin Account' : '🌍 Traveller Account'}
                  </p>
                  <span className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm">
                    🏆 Explorer
                  </span>
                </>
              )}
            </div>

            {/* Logout */}
            <div className="flex md:flex-col gap-4">
              <button
                onClick={handleLogout}
                className="px-6 py-3 rounded-2xl bg-white/20 backdrop-blur-sm hover:bg-red-400/40 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {[
            {
              icon: <Plane className="w-7 h-7" />,
              value: savedTrips.filter(t => getTripStatus(t.startDate, t.endDate) === 'Completed').length,
              label: 'Trips Completed',
              gradient: 'from-blue-500 to-teal-500',
            },
            {
              icon: <Star className="w-7 h-7" />,
              value: savedTrips.filter(t => getTripStatus(t.startDate, t.endDate) === 'Upcoming').length,
              label: 'Upcoming Trips',
              gradient: 'from-purple-500 to-pink-500',
            },
            {
              icon: <Heart className="w-7 h-7" />,
              value: savedTrips.length,
              label: 'Saved Trips',
              gradient: 'from-orange-500 to-red-500',
            },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-3xl font-semibold">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Saved Trips List */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h2 className="text-3xl mb-6">My Saved Trips</h2>

              {loadingTrips ? (
                <div className="flex items-center justify-center py-16 text-gray-400">
                  <Loader2 className="w-8 h-8 animate-spin mr-3" /> Loading trips…
                </div>
              ) : savedTrips.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center shadow-lg border border-gray-100">
                  <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">No saved trips yet.</p>
                  <button
                    onClick={() => navigate('/destinations')}
                    className="px-6 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors"
                  >
                    Explore Destinations
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedTrips.map((trip, index) => {
                    const status = getTripStatus(trip.startDate, trip.endDate);
                    return (
                      <motion.div
                        key={trip._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                        whileHover={{ x: 4 }}
                        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
                      >
                        <div className="flex">
                          <div className="w-32 h-32 flex-shrink-0">
                            {trip.image ? (
                              <img
                                src={trip.image}
                                alt={trip.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-teal-100 to-blue-100 flex items-center justify-center">
                                <Plane className="w-8 h-8 text-teal-400" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 p-4 flex items-center justify-between">
                            <div>
                              <h3 className="text-xl font-semibold mb-1">{trip.title}</h3>
                              <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                                <MapPin className="w-4 h-4" /><span>{trip.destination}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-500 text-sm">
                                <Calendar className="w-4 h-4" /><span>{formatDateRange(trip.startDate, trip.endDate)}</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-3">
                              <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                                status === 'Upcoming' ? 'bg-green-100 text-green-700' :
                                status === 'Ongoing'  ? 'bg-blue-100 text-blue-700'   :
                                                        'bg-gray-100 text-gray-600'
                              }`}>
                                {status}
                              </span>
                              <button
                                onClick={() => handleRemoveTrip(trip._id)}
                                disabled={removingId === trip._id}
                                className="text-red-400 hover:text-red-600 transition-colors flex items-center gap-1 text-sm disabled:opacity-50"
                              >
                                {removingId === trip._id
                                  ? <Loader2 className="w-4 h-4 animate-spin" />
                                  : <Trash2 className="w-4 h-4" />}
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h2 className="text-2xl mb-6">Quick Actions</h2>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 space-y-3 mb-6">
                {[
                  { label: '✈️  Plan a New Trip',      path: '/planner'      },
                  { label: '🌍  Explore Destinations', path: '/destinations' },
                  { label: '🌤️  Check Weather',         path: '/weather'      },
                  { label: '🎒  Packing List',          path: '/packing-list' },
                  { label: '📖  Travel Story',          path: '/story'        },
                ].map(item => (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-teal-50 hover:text-teal-700 transition-colors text-sm font-medium border border-transparent hover:border-teal-200"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <User className="w-4 h-4" /> Account Info
                </h3>
                <div className="space-y-3 text-sm">
                  {[
                    { label: 'Name',  value: user.name  },
                    { label: 'Email', value: user.email },
                    { label: 'Role',  value: user.role === 'admin' ? '👑 Admin' : '🌍 Traveller' },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between">
                      <span className="text-gray-400">{row.label}</span>
                      <span className="font-medium text-gray-800 truncate max-w-[150px]">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}