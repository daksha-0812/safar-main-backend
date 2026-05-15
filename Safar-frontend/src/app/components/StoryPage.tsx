import { motion } from 'motion/react';
import {
  BookOpen,
  Share2,
  Copy,
  Check,
  Sparkles,
  MapPin,
  Loader2
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BackButton from './BackButton';
import { generateStory } from '../../api/ai';

export default function StoryPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const formData = state?.formData;
  const tripData = state?.tripData;

  const itinerary =
    tripData?.itinerary ||
    tripData?.data?.itinerary ||
    tripData;

  const [story, setStory] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // ── Fetch Story ─────────────────────────────
  useEffect(() => {
    if (formData?.destination && itinerary) {
      fetchStory();
    }
  }, []);

  const fetchStory = async () => {
    setLoading(true);
    setError('');
    setStory(null);

    try {
      const duration =
        formData?.startDate && formData?.endDate
          ? Math.max(
              1,
              Math.round(
                (new Date(formData.endDate).getTime() -
                  new Date(formData.startDate).getTime()) /
                  86400000
              )
            )
          : itinerary?.days?.length || 5;

      const res = await generateStory({
        destination: formData.destination,
        duration,
        travelStyle: formData.travelStyle || 'moderate',
        interests: formData.interests || [],
        itinerary
      });

      const data = res.data?.data;

      if (!data) throw new Error('No story returned');

      setStory(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        'Failed to generate story'
      );
    } finally {
      setLoading(false);
    }
  };

  // ── Copy ─────────────────────────────
  const handleCopy = () => {
    if (!story) return;

    const text = `
${story.title}

${story.subtitle}

${story.story}
    `;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Share ─────────────────────────────
  const handleShare = () => {
    if (navigator.share && story) {
      navigator.share({
        title: story.title,
        text: story.subtitle,
        url: window.location.href
      });
    }
  };

  // ── UI ─────────────────────────────
  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton to="/itinerary" />

      <div className="max-w-4xl mx-auto px-4 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 mb-6">
            <Sparkles className="w-4 h-4" />
            AI Travel Story
          </div>

          {story ? (
            <>
              <h1 className="text-4xl font-bold mb-4">{story.title}</h1>
              <p className="text-xl text-gray-600 mb-4">{story.subtitle}</p>
            </>
          ) : (
            <h1 className="text-3xl font-bold">
              {formData?.destination
                ? `Your ${formData.destination} Story`
                : 'Your Travel Story'}
            </h1>
          )}
        </motion.div>

        {/* Buttons */}
        {story && (
          <div className="flex justify-center gap-4 mb-10 flex-wrap">
            <button
              onClick={handleShare}
              className="px-5 py-2 bg-purple-500 text-white rounded-full"
            >
              <Share2 className="inline w-4 h-4 mr-2" />
              Share
            </button>

            <button
              onClick={handleCopy}
              className="px-5 py-2 border rounded-full"
            >
              {copied ? (
                <>
                  <Check className="inline w-4 h-4 mr-2 text-green-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="inline w-4 h-4 mr-2" />
                  Copy
                </>
              )}
            </button>

            <button
              onClick={fetchStory}
              className="px-5 py-2 border rounded-full text-purple-600"
            >
              <Sparkles className="inline w-4 h-4 mr-2" />
              Regenerate
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <Loader2 className="w-10 h-10 animate-spin mx-auto text-purple-500" />
            <p className="mt-4 text-gray-500">Generating your story...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center text-red-500 mb-6">
            {error}
          </div>
        )}

        {/* Story */}
        {!loading && story && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl p-8 shadow"
          >
            {/* Hero */}
            <div className="mb-6">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1080"
                className="rounded-xl w-full h-80 object-cover"
              />
              <div className="flex items-center gap-2 mt-3 text-gray-500">
                <MapPin className="w-4 h-4" />
                {formData?.destination}
              </div>
            </div>

            {/* Content */}
            <p className="text-lg leading-relaxed whitespace-pre-line text-gray-700">
              {story.story}
            </p>
          </motion.div>
        )}

        {/* No Data */}
        {!loading && !story && !error && (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">
              No trip found. Plan one first.
            </p>
            <button
              onClick={() => navigate('/planner')}
              className="px-6 py-3 bg-purple-500 text-white rounded-full"
            >
              Plan Trip
            </button>
          </div>
        )}
      </div>
    </div>
  );
}