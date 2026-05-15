import { motion } from 'motion/react';
import {
  MapPin,
  Clock,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import BackButton from './BackButton';

export default function ItineraryPage() {
  const location = useLocation();

  // ✅ Get correct data
  const itinerary = location.state?.itinerary;

  const [expandedDay, setExpandedDay] = useState<number | null>(0);

  // ❌ No data fallback
  if (!itinerary || !itinerary.days) {
    return (
      <div className="pt-20 text-center">
        <BackButton to="/" />
        <h2 className="text-2xl mt-10">No itinerary found</h2>
        <p className="text-gray-500">Please generate a trip first.</p>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-16">
      <BackButton to="/" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-100 to-blue-100 text-teal-700 mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">AI Generated</span>
          </div>

          <h1 className="text-4xl md:text-5xl mb-2">
            {itinerary.destination}
          </h1>

          <p className="text-lg text-gray-600">
            {itinerary.days.length} Day Trip
          </p>

          {itinerary.summary && (
            <p className="text-gray-500 mt-3 max-w-2xl">
              {itinerary.summary}
            </p>
          )}
        </motion.div>

        {/* Days */}
        <div className="space-y-6 mb-16">
          {itinerary.days.map((day: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
            >
              <div className="p-6">

                {/* Day Header */}
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() =>
                    setExpandedDay(expandedDay === index ? null : index)
                  }
                >
                  <h3 className="text-xl font-semibold">
                    Day {day.day}: {day.title}
                  </h3>

                  <ArrowRight
                    className={`transition-transform ${
                      expandedDay === index ? 'rotate-90' : ''
                    }`}
                  />
                </div>

                {/* Activities */}
                {expandedDay === index && (
                  <div className="mt-6 space-y-4">
                    {day.activities?.map((activity: any, i: number) => (
                      <div key={i} className="flex items-start gap-3">
                        <Clock className="w-4 h-4 mt-1 text-teal-600" />

                        <div>
                          <p className="font-medium text-gray-800">
                            {activity.time} — {activity.activity}
                          </p>

                          {activity.location && (
                            <div className="flex items-center gap-1 text-sm text-gray-500">
                              <MapPin className="w-3 h-3" />
                              {activity.location}
                            </div>
                          )}

                          {activity.description && (
                            <p className="text-sm text-gray-400">
                              {activity.description}
                            </p>
                          )}

                          {activity.tips && (
                            <p className="text-xs text-teal-600 mt-1">
                              💡 {activity.tips}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tips */}
        {itinerary.tips?.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl mb-4">Travel Tips</h2>

            <div className="grid gap-3">
              {itinerary.tips.map((tip: string, i: number) => (
                <div key={i} className="bg-gray-50 p-4 rounded-xl text-gray-700">
                  • {tip}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Link to="/packing-list" state={{ itinerary }}>
            <div className="bg-gradient-to-br from-teal-500 to-blue-500 p-6 rounded-2xl text-white">
              <h3 className="text-xl mb-2">📦 Packing List</h3>
              <p className="text-sm">Generate checklist</p>
            </div>
          </Link>

          <Link to="/weather">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-6 rounded-2xl text-white">
              <h3 className="text-xl mb-2">🌦 Weather</h3>
              <p className="text-sm">Check forecast</p>
            </div>
          </Link>

          <Link to="/story" state={{ itinerary }}>
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-2xl text-white">
              <h3 className="text-xl mb-2">📖 Travel Story</h3>
              <p className="text-sm">Generate AI story</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}