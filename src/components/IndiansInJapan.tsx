import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { youtubers } from "../data/youtubersData";
import BackToTopButton from "../components/BackToTopButton";

const IndiansInJapan = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: false });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  if (!youtubers?.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-700 flex items-center justify-center select-none">
        <p className="text-white text-xl">No YouTubers found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-700 py-16 px-4 sm:px-6 lg:px-8 select-none">
      {/* Top Home Section */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Home Button */}
        <Link
          to="/"
          className="relative inline-flex items-center gap-2 px-5 py-2 mb-6 rounded-full 
               bg-white/10 backdrop-blur-md border border-white/20 
               shadow-lg hover:shadow-xl 
               text-white font-semibold text-sm transition-all duration-300
               hover:scale-105 group select-none"
        >
          <svg
            className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 select-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7m-9 2v10a2 2 0 002 2h4a2 2 0 002-2V14m-6 0h6"
            />
          </svg>
          <span className="bg-gradient-to-r from-yellow-300 to-orange-200 bg-clip-text text-transparent select-none">
            Nihongo Journey Home
          </span>
        </Link>

        {/* Main Heading */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 
               bg-gradient-to-r from-pink-400 via-yellow-300 to-red-500 
               bg-clip-text text-transparent tracking-wide drop-shadow-lg py-2 select-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Indians in Japan
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="text-sm sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Discover inspiring stories of{" "}
          <motion.span
            className="relative font-semibold bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Indians
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-yellow-400/60 rounded-full select-none"></span>
          </motion.span>{" "}
          thriving in Japan’s{" "}
          <motion.span
            className="relative font-semibold bg-gradient-to-r from-orange-300 to-red-400 bg-clip-text text-transparent select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            unique culture
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange-300/90 rounded-full select-none"></span>
          </motion.span>
          .
        </motion.p>
      </motion.div>

      {/* Content Grid for Indian YouTubers */}
      <motion.div
        ref={ref}
        className="max-w-7xl mx-auto mb-16"
        variants={container}
        initial="hidden"
        animate={controls}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {youtubers
            .filter((y) => [1, 2, 3, 4, 5].includes(y.id))
            .map((youtuber) => (
              <motion.div
                key={youtuber.id}
                variants={item}
                className="group relative bg-gray-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 w-full mx-auto select-none"
              >
                {/* Image Container */}
                <div className="relative w-full h-80 overflow-hidden rounded-t-2xl flex items-center justify-center select-none">
                  {youtuber.images?.[0] ? (
                    <motion.img
                      src={youtuber.images[0]}
                      alt={youtuber.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 rounded-t-2xl select-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center select-none">
                      <p className="text-white text-sm">No Image Available</p>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 select-none">
                    <h2 className="text-xl font-bold text-white select-none">
                      {youtuber.name}
                    </h2>
                    {youtuber.subscribers && (
                      <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm select-none">
                        {youtuber.subscribers.toLocaleString()} Subscribers
                      </span>
                    )}
                  </div>

                  <p className="text-gray-300 text-sm mb-4 line-clamp-4 select-none">
                    {youtuber.extendedDescription || youtuber.shortDescription}
                  </p>

                  <Link
                    to={`/youtubers/${youtuber.slug}`}
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-sm font-medium hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform active:scale-95 z-10 select-none"
                  >
                    Explore Journey
                    <svg
                      className="w-4 h-4 ml-2 transition-transform select-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
        </div>
      </motion.div>

      {/* Heading for Japanese Influencers */}
      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.h2
          className="text-3xl sm:text-3xl md:text-3xl font-extrabold mb-6 
               bg-gradient-to-r from-pink-400 via-yellow-300 to-red-500 
               bg-clip-text text-transparent tracking-wide drop-shadow-lg select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Japanese Influencers Promoting India
        </motion.h2>
        <motion.p
          className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0 select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Discover Japanese influencers who know Hindi and explore India.
        </motion.p>
      </motion.div>

      <br />
      <br />

      {/* Content Grid for Japanese Influencers Promoting India */}
      <motion.div
        className="max-w-7xl mx-auto mb-16 select-none"
        variants={container}
        initial="hidden"
        animate={controls}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 select-none">
          {youtubers
            .filter((y) =>
              [
                "Mayo Hitomi",
                "MaharaJapan",
                "Namaste Kohei",
                "Chai Sakura Tales",
              ].includes(y.name),
            )
            .map((youtuber) => (
              <motion.div
                key={youtuber.id}
                variants={item}
                className="group relative bg-gray-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 w-full mx-auto select-none"
              >
                {/* Image Container */}
                <div className="relative w-full h-80 overflow-hidden rounded-t-2xl flex items-center justify-center select-none">
                  {youtuber.images?.[0] ? (
                    <motion.img
                      src={youtuber.images[0]}
                      alt={youtuber.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 rounded-t-2xl select-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                      <p className="text-white text-sm">No Image Available</p>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 select-none">
                    <h2 className="text-xl font-bold text-white select-none">
                      {youtuber.name}
                    </h2>
                  </div>

                  <p className="text-gray-300 text-sm mb-4 line-clamp-4 select-none">
                    {youtuber.shortDescription}
                  </p>

                  <Link
                    to={`/youtubers/${youtuber.slug}`}
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-sm font-medium hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform active:scale-95 z-10 select-none"
                  >
                    Explore Journey
                    <svg
                      className="w-4 h-4 ml-2 transition-transform select-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
        </div>
      </motion.div>

      {/* Bottom Home Button */}
      <motion.div
        className="p-10 text-center select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <Link
          to="/"
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-5 py-2 rounded-full shadow-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 inline-flex items-center gap-2 select-none"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7m-9 2v10a2 2 0 002 2h4a2 2 0 002-2V14m-6 0h6"
            />
          </svg>
          Back to Home
        </Link>
      </motion.div>

      <BackToTopButton size="small" />
    </div>
  );
};

export default IndiansInJapan;
