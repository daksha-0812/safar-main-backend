import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import DestinationsPage from './components/DestinationsPage';
import PlannerFormPage from './components/PlannerFormPage';
import ItineraryPage from './components/ItineraryPage';
import PackingListPage from './components/PackingListPage';
import WeatherPage from './components/WeatherPage';
import StoryPage from './components/StoryPage';
import GroupTripsPage from './components/GroupTripsPage';
import ProfilePage from './components/ProfilePage';
import SpiritualModePage from './components/SpiritualModePage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import AdminLoginPage from './components/AdminLoginPage';
import AdminDashboard from './components/AdminDashboard';
import AdminManageTrips from './components/AdminManageTrips';
import AdminUploadMedia from './components/AdminUploadMedia';
import AdminUsers from './components/AdminUsers';
import AdminNotifications from './components/AdminNotifications';
import AdminAnalytics from './components/AdminAnalytics';
import AdminSettings from './components/AdminSettings';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Protected User Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
                <Navbar />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/destinations" element={<DestinationsPage />} />
                  <Route path="/planner" element={<PlannerFormPage />} />
                  <Route path="/itinerary" element={<ItineraryPage />} />
                  <Route path="/packing-list" element={<PackingListPage />} />
                  <Route path="/weather" element={<WeatherPage />} />
                  <Route path="/story" element={<StoryPage />} />
                  <Route path="/group-trips" element={<GroupTripsPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/spiritual" element={<SpiritualModePage />} />
                </Routes>
              </div>
            </ProtectedRoute>
          }
        />

        {/* Protected Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute requireAdmin>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/trips"
          element={
            <ProtectedRoute requireAdmin>
              <AdminManageTrips />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/upload-media"
          element={
            <ProtectedRoute requireAdmin>
              <AdminUploadMedia />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requireAdmin>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/notifications"
          element={
            <ProtectedRoute requireAdmin>
              <AdminNotifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute requireAdmin>
              <AdminAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute requireAdmin>
              <AdminSettings />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
