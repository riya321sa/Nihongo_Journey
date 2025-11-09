import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface BackToTopButtonProps {
  size?: "small" | "medium" | "large";
  alwaysVisible?: boolean;
}

const BackToTopButton = ({
  size = "medium",
  alwaysVisible = false,
}: BackToTopButtonProps) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showButton, setShowButton] = useState(alwaysVisible);

  useEffect(() => {
    if (alwaysVisible) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;

      setScrollProgress(progress);
      setShowButton(progress >= 1);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [alwaysVisible]);

  const buttonSizeClasses = {
    small: "w-10 h-10",
    medium: "w-16 h-16",
    large: "w-20 h-20",
  };

  const iconSizeClasses = {
    small: "w-4 h-4",
    medium: "w-7 h-7",
    large: "w-8 h-8",
  };

  const circleRadius = {
    small: "18",
    medium: "30",
    large: "38",
  };

  const circleCxCy = {
    small: "20",
    medium: "32",
    large: "40",
  };

  return (
    (showButton || alwaysVisible) && (
      <motion.div
        className="fixed bottom-10 left-8 z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`relative flex items-center justify-center rounded-full bg-white shadow-lg hover:shadow-2xl transition-all duration-300 ${buttonSizeClasses[size]}`}
          aria-label="Back to top"
        >
          {/* Circular progress border */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <defs>
              <linearGradient
                id="progressGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#EC4899" /> {/* Pink-500 */}
                <stop offset="100%" stopColor="#8B5CF6" /> {/* Purple-500 */}
              </linearGradient>
            </defs>
            <circle
              cx={circleCxCy[size]}
              cy={circleCxCy[size]}
              r={circleRadius[size]}
              stroke="#E5E7EB"
              strokeWidth="3"
              className="opacity-20"
              fill="none"
            />
            <circle
              cx={circleCxCy[size]}
              cy={circleCxCy[size]}
              r={circleRadius[size]}
              stroke="url(#progressGradient)"
              strokeWidth="3"
              strokeDasharray={2 * Math.PI * parseInt(circleRadius[size])}
              strokeDashoffset={
                2 *
                Math.PI *
                parseInt(circleRadius[size]) *
                (1 - scrollProgress / 100)
              }
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-200"
            />
          </svg>

          {/* Arrow Icon */}
          <svg
            className={`text-gray-800 relative z-10 ${iconSizeClasses[size]}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </motion.div>
    )
  );
};

export default BackToTopButton;
