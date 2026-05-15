import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  MapPin, Calendar, Users, DollarSign, Sparkles,
  Heart, Plane, Mountain, Palmtree, Camera
} from 'lucide-react';
import BackButton from './BackButton';
import LoadingScreen from './LoadingScreen';
import { generateTrip } from '../../api/ai';

export default function PlannerFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedDestination = location.state?.destination;

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    destination: preselectedDestination?.name || '',
    startDate: '',
    endDate: '',
    travelers: '2',
    budget: 'moderate',
    interests: [] as string[],
    travelStyle: 'relaxed',
    accommodation: 'hotel'
  });

  const interests = [
    { id: 'adventure', label: 'Adventure', icon: <Mountain className="w-5 h-5" /> },
    { id: 'culture', label: 'Culture', icon: <Camera className="w-5 h-5" /> },
    { id: 'relaxation', label: 'Relaxation', icon: <Palmtree className="w-5 h-5" /> },
    { id: 'food', label: 'Food & Dining', icon: <Heart className="w-5 h-5" /> },
    { id: 'spiritual', label: 'Spiritual', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'shopping', label: 'Shopping', icon: <DollarSign className="w-5 h-5" /> }
  ];

  const toggleInterest = (interestId: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(i => i !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const duration =
      formData.startDate && formData.endDate
        ? Math.max(
            1,
            Math.round(
              (new Date(formData.endDate).getTime() -
                new Date(formData.startDate).getTime()) /
                (1000 * 60 * 60 * 24)
            )
          )
        : 5;

    const res = await generateTrip({
      destination: formData.destination,
      days: duration,
      budget: formData.budget,
      travelStyle: formData.travelStyle,
      interests: formData.interests,
      isSpiritual: formData.interests.includes('spiritual'),
    });

    // ✅ IMPORTANT FIX
    const itinerary = res.data.data;

    navigate('/itinerary', {
      state: {
        itinerary,     // ✅ THIS is what ItineraryPage expects
        formData,
      },
    });

  } catch (error: any) {
    console.error('AI generation failed:', error);
    alert(error.response?.data?.message || 'Failed to generate itinerary.');
  } finally {
    setIsLoading(false);
  }
};

  if (isLoading) {
    return <LoadingScreen message="AI is crafting your perfect journey..." />;
  }

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-100 to-blue-100 text-teal-700 mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">AI-Powered Planning</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">Plan Your Perfect Trip</h1>
          <p className="text-xl text-gray-600">
            Tell us about your dream vacation and let AI create a personalized itinerary
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100"
        >
          {/* Destination */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-lg mb-3">
              <MapPin className="w-5 h-5 text-teal-600" />
              <span>Where do you want to go?</span>
            </label>
            <input
              type="text"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              placeholder="e.g., Shimla, Goa, Ladakh"
              className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors text-lg"
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="flex items-center gap-2 text-lg mb-3">
                <Calendar className="w-5 h-5 text-teal-600" />
                <span>Start Date</span>
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors text-lg"
                required
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-lg mb-3">
                <Calendar className="w-5 h-5 text-teal-600" />
                <span>End Date</span>
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors text-lg"
                required
              />
            </div>
          </div>

          {/* Travelers */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-lg mb-3">
              <Users className="w-5 h-5 text-teal-600" />
              <span>Number of Travelers</span>
            </label>
            <select
              value={formData.travelers}
              onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
              className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none transition-colors text-lg"
            >
              <option value="1">Solo Traveler</option>
              <option value="2">2 People</option>
              <option value="3-4">3-4 People</option>
              <option value="5+">5+ People</option>
            </select>
          </div>

          {/* Budget */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-lg mb-3">
              <DollarSign className="w-5 h-5 text-teal-600" />
              <span>Budget Range</span>
            </label>
            <div className="grid grid-cols-3 gap-4">
              {['budget', 'moderate', 'luxury'].map((option) => (
                <motion.button
                  key={option}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFormData({ ...formData, budget: option })}
                  className={`px-6 py-4 rounded-2xl border-2 transition-all duration-300 capitalize ${
                    formData.budget === option
                      ? 'border-teal-500 bg-gradient-to-r from-teal-50 to-blue-50 text-teal-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-lg mb-3">
              <Heart className="w-5 h-5 text-teal-600" />
              <span>What interests you?</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {interests.map((interest) => (
                <motion.button
                  key={interest.id}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleInterest(interest.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all duration-300 ${
                    formData.interests.includes(interest.id)
                      ? 'border-teal-500 bg-gradient-to-r from-teal-50 to-blue-50 text-teal-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {interest.icon}
                  <span>{interest.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Travel Style */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-lg mb-3">
              <Plane className="w-5 h-5 text-teal-600" />
              <span>Travel Style</span>
            </label>
            <div className="grid grid-cols-3 gap-4">
              {['relaxed', 'moderate', 'packed'].map((style) => (
                <motion.button
                  key={style}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFormData({ ...formData, travelStyle: style })}
                  className={`px-6 py-4 rounded-2xl border-2 transition-all duration-300 capitalize ${
                    formData.travelStyle === style
                      ? 'border-teal-500 bg-gradient-to-r from-teal-50 to-blue-50 text-teal-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {style}
                </motion.button>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Choose how much you want to pack into each day
            </p>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-teal-500 to-blue-500 text-white text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <Sparkles className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
            Generate My Perfect Itinerary
            <Sparkles className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
          </motion.button>

          <p className="text-center text-gray-500 text-sm mt-4">
            AI will analyze your preferences and create a personalized travel plan
          </p>
        </motion.form>
      </div>
    </div>
  );
}