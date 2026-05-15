import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface BackButtonProps {
  to?: string;
  className?: string;
}

export default function BackButton({ to, className = '' }: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={`fixed top-24 left-4 z-40 w-12 h-12 rounded-full bg-white/90 backdrop-blur-lg shadow-lg flex items-center justify-center hover:bg-white transition-all duration-300 border border-gray-200 group ${className}`}
    >
      <ArrowLeft className="w-6 h-6 text-gray-700 group-hover:text-teal-600 transition-colors" />
    </motion.button>
  );
}
