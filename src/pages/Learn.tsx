import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, BookOpen, Star, Zap, Film } from "lucide-react";
import BackToTopButton from "../components/BackToTopButton";
import SectionHeading from "../components/SectionHeading";
import Language from "../components/Language";
import CardComponent from "../components/CardComponent";
import { ExternalLink as ExternalIcon } from "lucide-react";

// A reusable component for section animations
const AnimatedSection = ({ children, delay = 0 }) => (
  <motion.section
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut", delay }}
    className="py-8 sm:py-12 px-2"
  >
    {children}
  </motion.section>
);

const SectionCard = ({ children, className = "" }) => (
  <div
    className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-3 sm:p-6 md:p-8 ${className}`}
  >
    {children}
  </div>
);

const LearnPage = () => {
  const [activeTab, setActiveTab] = useState("jlpt");
  const [selectedJlptLink, setSelectedJlptLink] = useState<string | null>(null);
  const [selectedJlptTitle, setSelectedJlptTitle] = useState<string | null>(
    null,
  ); // New state for title

  const handleOpenJlptLinkInModal = (url: string, title: string) => {
    // Add title parameter
    setSelectedJlptLink(url);
    setSelectedJlptTitle(title); // Set the title
  };

  const handleCloseJlptLinkModal = () => {
    setSelectedJlptLink(null);
    setSelectedJlptTitle(null); // Clear the title
  };

  // Monetization Card component with enhanced hover effects
  const MonetizationCardComponent = ({ image, title, description }) => {
    const isVideo =
      typeof image === "string" &&
      (image.endsWith(".mp4") || image.endsWith(".webm"));

    return (
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg h-full flex flex-col group">
        <div className="relative overflow-hidden">
          {isVideo ? (
            <video controls className="w-full aspect-video" preload="metadata">
              <source src={image} type="video/mp4" />
            </video>
          ) : (
            <img
              src={image}
              alt={title}
              className="w-full aspect-video object-contain bg-black transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
          )}
        </div>

        <div className="max-w-4xl mx-auto text-center text-gray-800 w-full">
          <div className="p-4 flex-grow flex flex-col">
            <h3 className="text-lg font-bold mb-3 text-gray-800">{title}</h3>
            <div className="text-gray-600 text-sm">{description}</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with enhanced animations */}
      <section className="relative py-16 px-2 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Japanese Study Books"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-2xl md:text-4xl font-bold mb-4"
          >
            Japanese Language Learning
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="text-sm md:text-lg max-w-2xl mx-auto"
          >
            Comprehensive resources for all Japanese language learners, from
            absolute beginners to advanced speakers preparing for the JLPT.
          </motion.p>
        </div>
      </section>

      {/* Navigation Tabs with button animations */}
      <section className="py-2 px-2 bg-white/85 border-b sticky top-14 z-30 backdrop-blur-md w-full">
        <div className="max-w-7xl mx-auto">
          {/* Make it horizontal scrollable on mobile */}
          <div className="flex justify-center gap-0.5">
            {["jlpt", "beginners", "resources", "language"].map((tab) => (
              <div key={tab} className="relative">
                <Button
                  onClick={() => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`relative z-10 px-2 py-0 sm:px-3 sm:py-1 text-[9px] sm:text-xs rounded-full transition-colors duration-300 border whitespace-nowrap text-white
            ${
              activeTab === tab
                ? "bg-red-500 border-transparent"
                : "text-white border-gray-600 hover:bg-black/90"
            }`}
                >
                  {tab === "jlpt"
                    ? "JLPT Levels"
                    : tab === "beginners"
                      ? "For Beginners"
                      : tab === "resources"
                        ? "Additional Resources"
                        : "Language Course"}
                </Button>
                {activeTab === tab && (
                  <motion.div
                    className="absolute bottom-[-5px] left-0 right-0 mx-auto w-8 h-1 bg-red-500 rounded-full"
                    layoutId="underline"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JLPT Levels Content with 3D Effect and Staggered Animations */}
      {activeTab === "jlpt" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="py-8 sm:py-16 px-2 bg-gradient-to-b from-white to-gray-50"
        >
          <div className="max-w-7xl mx-auto">
            <div className="space-y-16">
              {/* Natsuko Sensei Courses Promotion Section */}
              <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-rose-50 via-white to-pink-50"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-6">
                  {/* Section Header - Mobile Optimized */}
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8 mb-10 md:mb-12 md:min-h-[88px]">
                    <div className="w-full md:flex-1 min-w-0 text-center md:text-left">
                      <h2 className="text-lg sm:text-[18px] md:text-[22px] lg:text-[26px] xl:text-[32px] 2xl:text-[36px] font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-pink-600 whitespace-normal break-words max-w-full leading-tight md:leading-snug">
                        Learn Japanese with Natsuko Sensei
                      </h2>
                      <div className="mt-3 md:mt-3 space-y-3">
                        <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed break-words md:max-w-xl">
                          Master Japanese from a native Tokyo teacher. JLPT
                          preparation, conversation, and cultural insights.
                        </p>
                        {/* Stats as badges */}
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                          <span className="font-semibold text-rose-600 text-xs sm:text-xs bg-rose-50 px-3 py-1 rounded-full shadow-sm">
                            📚 2 Courses
                          </span>
                          <span className="font-semibold text-rose-600 text-xs sm:text-xs bg-rose-50 px-3 py-1 rounded-full shadow-sm">
                            🌏 1000+ Students
                          </span>
                          <span className="font-semibold text-rose-600 text-xs sm:text-xs bg-rose-50 px-3 py-1 rounded-full shadow-sm">
                            ⭐ 4.8 Rating
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Button */}
                    <motion.div className="w-full md:w-auto mt-2 md:mt-28 flex items-center gap-3 self-start">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block"
                      >
                        <Button
                          asChild
                          className="w-full md:w-auto from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-4 py-2 rounded-xl shadow-sm text-sm sm:text-base font-semibold"
                        >
                          <a
                            href="https://preply.com/en/tutor/29726"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            <span>Book Private Lesson</span>
                            <ExternalIcon className="w-4 h-4" />
                          </a>
                        </Button>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block"
                      >
                        <Button
                          asChild
                          className="w-full md:w-auto bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-5 sm:px-6 md:px-8 py-3 sm:py-3 rounded-xl shadow-lg text-sm sm:text-base font-semibold"
                        >
                          <Link
                            to="/learn/sensei"
                            className="flex items-center justify-center gap-2"
                          >
                            <span>Meet Natsuko Sensei</span>
                            <span className="text-base sm:text-lg">→</span>
                          </Link>
                        </Button>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Courses Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-5 md:gap-6 lg:gap-8 px-0">
                    {/* Course 1 - Japanese For Beginners */}
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      whileHover={{ y: -6, scale: 1.01 }}
                      className="h-full w-full"
                    >
                      <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden h-full flex flex-col border border-rose-100 hover:border-rose-200 transition-all mx-0 w-full">
                        {/* Image Section */}
                        <div className="relative w-full aspect-[16/9] sm:h-48 md:h-52 lg:h-56 overflow-hidden">
                          <img
                            src="/Course_1_Pic.jpg"
                            alt="Japanese For Beginners"
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                          />
                          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-xs font-semibold shadow-lg">
                            📚 Beginner Focus
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="p-4 sm:p-4 md:p-5 lg:p-6 flex-1 flex flex-col w-full">
                          {/* Rating */}
                          <div className="flex items-center gap-1.5 mb-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5 text-yellow-400 fill-current"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-xs sm:text-xs text-gray-500 font-medium">
                              (4.8)
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-base sm:text-base md:text-lg font-bold text-gray-800 mb-1.5 leading-tight">
                            Japanese For Absolute Beginners
                          </h3>

                          {/* Description */}
                          <p className="text-gray-600 text-xs sm:text-xs md:text-sm mb-3 sm:mb-3 flex-1 leading-relaxed line-clamp-3 sm:line-clamp-3">
                            Learn Hiragana, Katakana, basic grammar, and
                            everyday conversations. Perfect for starting your
                            Japanese journey.
                          </p>

                          {/* Features - 2 columns on mobile */}
                          <ul className="grid grid-cols-2 gap-2 mb-3 sm:mb-4">
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                70+ Lessons
                              </span>
                            </li>
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                PDF Materials
                              </span>
                            </li>
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                Native Pronunciation
                              </span>
                            </li>
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                Beginner Friendly
                              </span>
                            </li>
                          </ul>

                          {/* Button */}
                          <a
                            href="https://www.udemy.com/course/learn-japanese-for-beginners-with-natsuko/?referralCode=1C6859C3FC76FC6BB1AC"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 sm:px-4 py-3 sm:py-2.5 rounded-xl font-semibold hover:from-rose-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg text-sm sm:text-sm"
                          >
                            <span>View on Udemy</span>
                            <span className="flex items-center gap-1.5">
                              <span className="text-xs sm:text-xs opacity-90 font-medium">
                                Enroll Now
                              </span>
                              <ExternalIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </motion.div>

                    {/* Course 2 - Practical Travel Japanese 1 */}
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      whileHover={{ y: -6, scale: 1.01 }}
                      className="h-full w-full"
                    >
                      <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden h-full flex flex-col border border-rose-100 hover:border-rose-200 transition-all mx-0 w-full">
                        {/* Image Section */}
                        <div className="relative w-full aspect-[16/9] sm:h-48 md:h-52 lg:h-56 overflow-hidden">
                          <img
                            src="/Course_2_Pic.jpg"
                            alt="Practical Travel Japanese 1"
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                          />
                          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-xs font-semibold shadow-lg">
                            🚆 Travel Focus
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="p-4 sm:p-4 md:p-5 lg:p-6 flex-1 flex flex-col w-full">
                          {/* Rating */}
                          <div className="flex items-center gap-1.5 mb-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5 text-yellow-400 fill-current"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-xs sm:text-xs text-gray-500 font-medium">
                              (4.7)
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="text-base sm:text-base md:text-lg font-bold text-gray-800 mb-1.5 leading-tight">
                            Practical Travel Japanese 1
                          </h3>

                          {/* Description */}
                          <p className="text-gray-600 text-xs sm:text-xs md:text-sm mb-3 sm:mb-3 flex-1 leading-relaxed line-clamp-3 sm:line-clamp-3">
                            Essential phrases for taxis, trains, buses, and
                            everyday travel situations. Speak confidently during
                            your Japan trip.
                          </p>

                          {/* Features - 2 columns on mobile */}
                          <ul className="grid grid-cols-2 gap-2 mb-3 sm:mb-4">
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                Real-life Practice
                              </span>
                            </li>
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                Transport Vocabulary
                              </span>
                            </li>
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                Ask Questions
                              </span>
                            </li>
                            <li className="flex items-start text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="leading-tight font-medium">
                                Travel Ready
                              </span>
                            </li>
                          </ul>

                          {/* Button */}
                          <a
                            href="https://www.udemy.com/course/practical-japanese-conversation-for-travelling-japan-1/?referralCode=E8788C98E4DE8FDFEFBC"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 sm:px-4 py-3 sm:py-2.5 rounded-xl font-semibold hover:from-rose-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg text-sm sm:text-sm"
                          >
                            <span>View on Udemy</span>
                            <span className="flex items-center gap-1.5">
                              <span className="text-xs sm:text-xs opacity-90 font-medium">
                                Enroll Now
                              </span>
                              <ExternalIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </motion.div>

                    {/* Course 3 - Complete Learning Package */}
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      whileHover={{ y: -6, scale: 1.01 }}
                      className="h-full w-full"
                    >
                      <div className="bg-gradient-to-br from-rose-500 to-pink-400 rounded-xl sm:rounded-2xl shadow-xl overflow-hidden h-full flex flex-col text-white mx-0 w-full">
                        <div className="p-5 sm:p-5 md:p-6 lg:p-8 flex-1 flex flex-col">
                          {/* Flag - Desktop only */}
                          <div className="hidden md:flex w-12 h-12 lg:w-14 lg:h-14 bg-white/20 rounded-xl items-center justify-center mb-3 lg:mb-4">
                            <span className="text-xl lg:text-2xl">🎌</span>
                          </div>

                          {/* Title */}
                          <h3 className="text-lg sm:text-lg md:text-xl lg:text-2xl font-bold mb-2 leading-tight">
                            Complete Learning Package
                          </h3>

                          {/* Description */}
                          <p className="text-white/90 text-xs sm:text-xs md:text-sm mb-3 sm:mb-4 flex-1 leading-relaxed">
                            Get access to all current and future courses, plus
                            exclusive learning materials and community support.
                          </p>

                          {/* Features - 2 columns on mobile */}
                          <ul className="grid grid-cols-2 gap-2 sm:gap-2 mb-4 sm:mb-5 md:mb-6">
                            <li className="flex items-center text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-white flex-shrink-0" />
                              <span className="leading-tight font-medium">
                                Both Travel Courses + Bonus
                              </span>
                            </li>
                            <li className="flex items-center text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-white flex-shrink-0" />
                              <span className="leading-tight font-medium">
                                Monthly Live Q&A
                              </span>
                            </li>
                            <li className="flex items-center text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-white flex-shrink-0" />
                              <span className="leading-tight font-medium">
                                Private Community
                              </span>
                            </li>
                            <li className="flex items-center text-xs sm:text-xs">
                              <CheckCircle className="w-3.5 h-3.5 sm:w-3 sm:h-3 mr-1.5 text-white flex-shrink-0" />
                              <span className="leading-tight font-medium">
                                Practice Worksheets
                              </span>
                            </li>
                          </ul>

                          {/* Button */}
                          <Button
                            asChild
                            className="w-full bg-white text-white-100 hover:bg-gray-100 px-4 sm:px-4 py-3 sm:py-2.5 rounded-xl font-semibold shadow-lg text-sm sm:text-sm"
                          >
                            <Link
                              to="/learn/sensei#contact"
                              className="flex items-center justify-center"
                            >
                              Contact Natsuko Sensei
                            </Link>
                          </Button>

                          {/* Footer note */}
                          <p className="text-center text-xs sm:text-xs text-white/100 mt-2 sm:mt-3 font-medium">
                            *Practical Travel Japanese 2 launching soon
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Instagram & Social Proof Footer */}
                  <div className="mt-12 sm:mt-12 md:mt-16 text-center">
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-xl shadow-md max-w-full md:max-w-xl mx-auto">
                      <span className="text-sm sm:text-sm text-gray-700 font-medium">
                        Follow for daily tips:
                      </span>
                      <a
                        href="https://www.instagram.com/automatic_japanese"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-rose-600 hover:text-rose-700 transition-colors font-semibold text-sm sm:text-sm"
                      >
                        <span className="text-base sm:text-lg">📱</span>
                        <span>@automatic_japanese</span>
                        <ExternalIcon className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5" />
                      </a>
                    </div>
                    <div className="text-xs sm:text-xs text-gray-700 mt-3 max-w-2xl mx-auto leading-relaxed">
                      <div className="w-full flex justify-center">
                        <div className="bg-white/60 backdrop-blur-sm px-3 py-1 rounded-md text-gray-800 font-medium text-center">
                          🇯🇵 こんにちは! Start your Japanese journey today with
                          Natsuko Sensei
                        </div>
                      </div>

                      <div className="mt-3 w-full flex flex-col sm:flex-row items-center justify-center gap-3">
                        <a
                          href="https://www.youtube.com/@learnjapanesewithnatsuko1511"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-rose-600 hover:underline font-semibold"
                        >
                          <span className="text-base">📺</span>
                          <span>Watch free lessons on YouTube</span>
                        </a>

                        <a
                          href="https://preply.com/en/tutor/29726"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-rose-600 hover:underline font-semibold"
                        >
                          <span className="text-base">👩‍🏫</span>
                          <span>Book on Preply</span>
                          <ExternalIcon className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Natsuko Sensei Private Tutoring Section - Mobile Optimized */}
              <AnimatedSection>
                <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
                  <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl">
                    {/* Decorative backgrounds */}
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-pink-50 opacity-70"></div>
                    <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                    {/* Main content card */}
                    <div className="relative bg-white/80 backdrop-blur-sm shadow-2xl border border-rose-100 overflow-hidden rounded-2xl sm:rounded-3xl">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        {/* Left side - Content */}
                        <div className="p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12 flex flex-col justify-center">
                          {/* Available badge */}
                          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-100 to-pink-100 px-3 py-1.5 rounded-full text-rose-700 font-medium text-[10px] sm:text-xs mb-4 sm:mb-5 w-fit">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500"></span>
                            </span>
                            Available for 1-on-1 Tutoring
                          </div>

                          {/* Title */}
                          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 sm:mb-4 leading-tight">
                            Master Japanese with{" "}
                            <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                              Personalized Lessons
                            </span>
                          </h2>

                          {/* Description */}
                          <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-5 sm:mb-6 leading-relaxed">
                            Get undivided attention with private one-on-one
                            sessions tailored to your goals, pace, and learning
                            style. Whether you're preparing for JLPT or want to
                            speak naturally, Natsuko Sensei is here to guide
                            you.
                          </p>

                          {/* Features grid - 2 columns on mobile */}
                          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                            <div className="flex items-start gap-2 sm:gap-3">
                              <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                                <span className="text-rose-600 text-[10px] sm:text-xs">
                                  🎯
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 text-[10px] sm:text-xs">
                                  JLPT Prep
                                </p>
                                <p className="text-[8px] sm:text-[10px] text-gray-500">
                                  N5 to N1 levels
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-2 sm:gap-3">
                              <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                                <span className="text-pink-600 text-[10px] sm:text-xs">
                                  💬
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 text-[10px] sm:text-xs">
                                  Conversation
                                </p>
                                <p className="text-[8px] sm:text-[10px] text-gray-500">
                                  Natural speaking
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-2 sm:gap-3">
                              <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                                <span className="text-rose-600 text-[10px] sm:text-xs">
                                  📚
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 text-[10px] sm:text-xs">
                                  Custom Materials
                                </p>
                                <p className="text-[8px] sm:text-[10px] text-gray-500">
                                  Tailored to you
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-2 sm:gap-3">
                              <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                                <span className="text-pink-600 text-[10px] sm:text-xs">
                                  ⏰
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 text-[10px] sm:text-xs">
                                  Flexible Hours
                                </p>
                                <p className="text-[8px] sm:text-[10px] text-gray-500">
                                  Your schedule
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* CTA Buttons - Stack on mobile */}
                          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                            <Button
                              asChild
                              className="w-full sm:w-auto bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white border-0 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm"
                            >
                              <Link
                                to="/learn/sensei"
                                className="flex items-center justify-center gap-1"
                              >
                                <span>Meet Natsuko Sensei</span>
                                <svg
                                  className="w-3 h-3 sm:w-4 sm:h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </Link>
                            </Button>

                            <Button
                              asChild
                              variant="outline"
                              className="w-full sm:w-auto border-2 border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300 transition-all px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm"
                            >
                              <Link to="/learn/sensei#testimonials">
                                Read Student Reviews
                              </Link>
                            </Button>
                          </div>

                          {/* Social proof */}
                          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-gray-500">
                            <div className="flex items-center gap-2">
                              <div className="flex -space-x-2">
                                {[1, 2, 3].map((i) => (
                                  <div
                                    key={i}
                                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-rose-200 to-pink-200 border-2 border-white flex items-center justify-center text-[8px] sm:text-xs"
                                  >
                                    {["🇺🇸", "🇧🇷", "🇫🇷"][i - 1]}
                                  </div>
                                ))}
                              </div>
                              <span>50+ happy students</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                              <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                              <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                              <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                              <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                              <span className="ml-1">4.9</span>
                            </div>
                          </div>
                        </div>

                        {/* Right side - Content */}
                        <div className="relative h-full min-h-[250px] sm:min-h-[300px] lg:min-h-full bg-gradient-to-br from-rose-500 to-pink-400 p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12 flex items-center">
                          <div className="absolute inset-0 opacity-10">
                            <svg
                              className="w-full h-full"
                              viewBox="0 0 100 100"
                              preserveAspectRatio="none"
                            >
                              <pattern
                                id="pattern-circles"
                                x="0"
                                y="0"
                                width="20"
                                height="20"
                                patternUnits="userSpaceOnUse"
                              >
                                <circle cx="10" cy="10" r="2" fill="white" />
                              </pattern>
                              <rect
                                x="0"
                                y="0"
                                width="100%"
                                height="100%"
                                fill="url(#pattern-circles)"
                              />
                            </svg>
                          </div>

                          <div className="relative z-10 text-white">
                            <div className="mb-5 sm:mb-6">
                              <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-3 sm:mb-4">
                                Why learn with Natsuko? 🇯🇵
                              </h3>

                              <ul className="space-y-2 sm:space-y-3">
                                <li className="flex items-start gap-2 sm:gap-3">
                                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white flex-shrink-0" />
                                  <span className="text-[10px] sm:text-xs md:text-sm">
                                    Native Japanese speaker from Tokyo
                                  </span>
                                </li>

                                <li className="flex items-start gap-2 sm:gap-3">
                                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white flex-shrink-0" />
                                  <span className="text-[10px] sm:text-xs md:text-sm">
                                    9+ years teaching experience
                                  </span>
                                </li>

                                <li className="flex items-start gap-2 sm:gap-3">
                                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white flex-shrink-0" />
                                  <span className="text-[10px] sm:text-xs md:text-sm">
                                    Specialized in JLPT preparation
                                  </span>
                                </li>

                                <li className="flex items-start gap-2 sm:gap-3">
                                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white flex-shrink-0" />
                                  <span className="text-[10px] sm:text-xs md:text-sm">
                                    Customized lesson plans
                                  </span>
                                </li>

                                <li className="hidden md:flex items-start gap-3">
                                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                                  <span className="text-sm">
                                    Helped students pass JLPT N5–N1 successfully
                                  </span>
                                </li>

                                <li className="hidden md:flex items-start gap-3">
                                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                                  <span className="text-sm">
                                    Practical conversation-focused learning
                                    approach
                                  </span>
                                </li>

                                <li className="hidden lg:flex items-start gap-3">
                                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                                  <span className="text-sm">
                                    Guidance for Japanese job interviews and CV
                                    preparation
                                  </span>
                                </li>

                                <li className="hidden lg:flex items-start gap-3">
                                  <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                                  <span className="text-sm">
                                    Supportive and patient teaching style for
                                    long-term learning
                                  </span>
                                </li>
                              </ul>
                            </div>

                            {/* Quote card */}
                            <div className="bg-white/10 backdrop-blur rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/20">
                              <p className="text-[10px] sm:text-xs italic mb-2">
                                "I believe everyone can learn Japanese with the
                                right guidance and encouragement."
                              </p>
                              <p className="text-[8px] sm:text-[10px] font-semibold">
                                — Natsuko Sensei
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* 1. Start From Zero */}
              <AnimatedSection>
                <SectionHeading
                  title="Start From Zero: What is Japanese Language?"
                  center
                  className="mb-8"
                />
                <SectionCard>
                  <p className="text-sm sm:text-lg text-gray-700 mb-6">
                    Japanese uses <strong>3 writing systems</strong>:
                  </p>
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div className="bg-rose-50 p-3 rounded-lg">
                      <h3 className="text-base sm:text-xl font-bold text-rose-600 mb-2">
                        ✅ Hiragana (ひらがな)
                      </h3>
                      <p className="text-sm">
                        Used for native Japanese words and grammar.
                      </p>
                      <p className="mt-2 text-gray-500 text-sm">
                        Example: こんにちは (Hello)
                      </p>
                    </div>
                    <div className="bg-sky-50 p-3 rounded-lg">
                      <h3 className="text-base sm:text-xl font-bold text-sky-600 mb-2">
                        ✅ Katakana (カタカナ)
                      </h3>
                      <p className="text-sm">
                        Used for foreign words and names.
                      </p>
                      <p className="mt-2 text-gray-500 text-sm">
                        Example: コンピュータ (Computer)
                      </p>
                    </div>
                    <div className="bg-amber-50 p-3 rounded-lg">
                      <h3 className="text-base sm:text-xl font-bold text-amber-600 mb-2">
                        ✅ Kanji (漢字)
                      </h3>
                      <p className="text-sm">
                        Chinese characters used in Japanese.
                      </p>
                      <p className="mt-2 text-gray-500 text-sm">
                        Example: 学 (study), 人 (person)
                      </p>
                    </div>
                  </div>
                  <div
                    className="mt-6 text-center bg-indigo-100 text-indigo-800 
                p-3 sm:p-4 rounded-lg"
                  >
                    <p className="font-semibold text-xs sm:text-sm md:text-base">
                      👉 Beginner Goal: Learn Hiragana & Katakana first, then
                      start basic Kanji slowly.
                    </p>
                  </div>
                </SectionCard>
              </AnimatedSection>

              {/* Hiragana & Katakana Chart Cards (inserted) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <CardComponent
                    image="/hiragana-chart-pic.jpg"
                    title="Hiragana Chart"
                    description="Hiragana chart for beginners."
                    externalLink="https://drive.google.com/file/d/1dfBKzG3YPln-C3tTdnT7D1PdGRcIOZTS/preview"
                    imageFit="contain"
                    imageOnly
                    imageTitleAlign="left"
                    imageOnlyTitleClass="text-xs sm:text-sm px-2 py-0.5 sm:px-3 sm:py-1"
                    onCardClick={handleOpenJlptLinkInModal}
                    className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <CardComponent
                    image="/katakana-chart-pic.jpg"
                    title="Katakana Chart"
                    description="Katakana chart for beginners."
                    externalLink="https://drive.google.com/file/d/1YOlH_NKOHRMJsjQxl6WRKHBO-D-o-bYW/preview"
                    imageFit="contain"
                    imageOnly
                    imageTitleAlign="left"
                    imageOnlyTitleClass="text-xs sm:text-sm px-2 py-0.5 sm:px-3 sm:py-1"
                    onCardClick={handleOpenJlptLinkInModal}
                    className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                  />
                </motion.div>
              </div>

              {/* 2. Step 1: Alphabets - Compact Modern Design */}
              <AnimatedSection>
                <SectionHeading
                  title="Master the Japanese Writing System"
                  subtitle="Your journey begins with Hiragana and Katakana"
                  center
                  className="mb-4 sm:mb-6"
                />

                <div className="relative">
                  {/* Decorative background - subtle */}
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-50/20 via-white to-pink-50/20 rounded-2xl"></div>

                  <SectionCard className="relative overflow-hidden border-0 bg-white/90 backdrop-blur-sm shadow-lg p-4 sm:p-5 lg:p-6">
                    <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
                      {/* Left Column - What to learn */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-3 sm:space-y-4"
                      >
                        {/* Badge - Smaller */}
                        <div className="inline-flex items-center gap-1.5 bg-rose-100 px-3 py-1 rounded-full">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500"></span>
                          </span>
                          <span className="text-[10px] sm:text-xs font-semibold text-rose-700">
                            FIRST THINGS FIRST
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg lg:text-2xl font-bold text-gray-800">
                          Japanese Alphabets{" "}
                          <span className="text-rose-500">(Kana)</span>
                        </h3>

                        {/* Kana Cards - Compact grid */}
                        <div className="text-base sm:text-lg grid grid-cols-2 gap-2 sm:gap-3">
                          {[
                            {
                              char: "あ",
                              romaji: "a",
                              name: "Hiragana",
                              count: 46,
                            },
                            {
                              char: "ア",
                              romaji: "a",
                              name: "Katakana",
                              count: 46,
                            },
                          ].map((item) => (
                            <motion.div
                              key={item.name}
                              whileHover={{ scale: 1.02, y: -1 }}
                              className="bg-gradient-to-br from-rose-50 to-pink-50 p-2 sm:p-3 rounded-lg text-center border border-rose-100"
                            >
                              <span className="text-2xl sm:text-3xl lg:text-4xl font-japanese block">
                                {item.char}
                              </span>
                              <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">
                                {item.romaji}
                              </p>
                              <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                                {item.name}
                              </p>
                              <p className="text-[8px] sm:text-xs text-rose-600 mt-0.5">
                                {item.count} chars
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        {/* Learning Objectives - Compact grid */}
                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-700 flex items-center gap-1.5 text-xs sm:text-sm">
                            <CheckCircle className="text-green-500" size={14} />
                            Key Learning Objectives
                          </h4>
                          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                            {[
                              "46 Hiragana",
                              "46 Katakana",
                              "Pronunciation",
                              "Basic sounds",
                              "Stroke order",
                              "Reading",
                            ].map((item, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + idx * 0.03 }}
                                className="flex items-center gap-1.5 text-[10px] sm:text-xs text-gray-700 bg-white p-1.5 rounded-md shadow-sm"
                              >
                                <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                                {item}
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Progress indicator - Compact */}
                        <div className="bg-gradient-to-r from-rose-100 to-pink-100 p-3 rounded-lg">
                          <div className="flex justify-between text-[10px] sm:text-xs mb-1">
                            <span className="font-semibold text-gray-700">
                              Progress
                            </span>
                            <span className="text-rose-600 font-bold">
                              2-3 weeks
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className="h-full bg-gradient-to-r from-rose-500 to-pink-500 rounded-full"
                            />
                          </div>
                        </div>
                      </motion.div>

                      {/* Right Column - Resources - Two columns on mobile with larger text */}
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-3 sm:space-y-4"
                      >
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-4 rounded-xl border border-blue-100">
                          <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-3 flex items-center gap-1.5">
                            <BookOpen className="text-blue-500" size={18} />
                            Recommended Resources
                          </h3>

                          {/* Two columns on mobile, single column on larger screens */}
                          <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
                            {[
                              {
                                icon: "📘",
                                title: "Books",
                                items: ["Genki I", "Minna no Nihongo I"],
                                bgColor: "from-amber-50 to-orange-50",
                                borderColor: "border-amber-100",
                              },
                              {
                                icon: "🌐",
                                title: "Websites",
                                items: ["Tofugu", "Nihongo Journey"],
                                bgColor: "from-green-50 to-emerald-50",
                                borderColor: "border-green-100",
                              },
                              {
                                icon: "📱",
                                title: "Apps",
                                items: ["Duolingo", "Busuu"],
                                bgColor: "from-purple-50 to-violet-50",
                                borderColor: "border-purple-100",
                              },
                              {
                                icon: "✍️",
                                title: "Practice",
                                items: ["Daily writing", "Reading practice"],
                                bgColor: "from-rose-50 to-pink-50",
                                borderColor: "border-rose-100",
                              },
                            ].map((section, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + idx * 0.05 }}
                                className={`bg-gradient-to-br ${section.bgColor} backdrop-blur-sm rounded-xl p-3 shadow-sm border ${section.borderColor}`}
                              >
                                <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-1.5 text-sm">
                                  <span className="text-lg">
                                    {section.icon}
                                  </span>
                                  <span>{section.title}</span>
                                </h4>
                                <div className="flex flex-col gap-1.5">
                                  {section.items.map((item, i) => (
                                    <div
                                      key={i}
                                      className="flex items-center gap-1.5 text-gray-700"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                                      <span className="text-sm font-medium">
                                        {item}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Quick tip - Compact with larger text */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="bg-amber-50 border border-amber-200 rounded-xl p-3"
                        >
                          <p className="text-sm text-amber-800 flex items-start gap-2">
                            <span className="text-amber-500 text-base">💡</span>
                            <span>
                              <strong className="font-semibold">
                                Pro Tip:
                              </strong>{" "}
                              Practice writing each character 10x daily + use
                              mnemonics
                            </span>
                          </p>
                        </motion.div>
                      </motion.div>
                    </div>
                  </SectionCard>
                </div>
              </AnimatedSection>

              {/* Books for Beginners - Modern Card Grid */}
              <div className="mt-16">
                <SectionHeading
                  title="Essential Textbooks for Beginners"
                  subtitle="Curated learning materials in recommended order"
                  center
                  className="mb-8"
                />

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="max-w-3xl mx-auto text-center text-gray-600 mb-8 sm:mb-12 px-4 text-sm sm:text-base"
                >
                  These books are arranged to guide a new learner step-by-step.
                  Read slowly, do the exercises, and review the scripts before
                  moving to grammar sections.
                </motion.p>

                {/* Centered container with max-width to control card width */}
                <div className="max-w-6xl mx-auto px-2 sm:px-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                    {[
                      {
                        id: "japanese-from-zero",
                        image: "/Japanese_from_zero_pic.jpg",
                        title: "Japanese From Zero 1",
                        description:
                          "Perfect for absolute beginners. Introduces Japanese step by step with hiragana, essential grammar, and 800+ core vocabulary words.",
                        badge: "Best for Self-Study",
                        badgeColor: "bg-rose-500",
                        level: "Beginner",
                        jlptLevel: "N5",
                        pages: "333 pages",
                        features: [
                          "Step-by-step",
                          "Writing practice",
                          "Audio included",
                        ],
                        link: "1gWjBFesA0qZPa37tZq6oxvdeEVzhQLQ3",
                        author: "George Trombley",
                        published: "2015",
                      },
                      {
                        id: "minna-no-nihongo",
                        image: "/Minna_no_Nihongo_Pic.jpg",
                        title: "Minna no Nihongo I",
                        description:
                          "Comprehensive textbook series ideal for structured learning. Widely used in classrooms worldwide for disciplined study.",
                        badge: "Classroom Standard",
                        badgeColor: "bg-blue-500",
                        level: "Beginner",
                        jlptLevel: "N5-N4",
                        pages: "212 pages",
                        features: [
                          "Grammar focus",
                          "Translation available",
                          "Workbook sold separately",
                        ],
                        link: "1SeFsHhRUl78hp1GzV2_hRtDTHJGjseCm",
                        author: "3A Corporation",
                        published: "2012",
                      },
                      {
                        id: "genki",
                        image: "/Genki_1_Pic.jpg",
                        title: "Genki I",
                        description:
                          "The most popular beginner textbook. Combines multiple learning tools to quickly build a strong foundation in Japanese.",
                        badge: "Most Popular",
                        badgeColor: "bg-green-500",
                        level: "Beginner",
                        jlptLevel: "N5",
                        pages: "380 pages",
                        features: [
                          "Dialogues",
                          "Grammar notes",
                          "Culture notes",
                        ],
                        link: "1F3ZgEou6nG44Q8hRRKh1M_N40k_NRbKa",
                        author: "Eri Banno",
                        published: "2011",
                      },
                    ].map((book, index) => (
                      <motion.div
                        key={book.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 * index }}
                        whileHover={{ y: -4, scale: 1.01 }}
                        className="group h-full cursor-pointer"
                        onClick={() =>
                          handleOpenJlptLinkInModal(
                            `https://drive.google.com/file/d/${book.link}/preview`,
                            book.title,
                          )
                        }
                      >
                        <div className="bg-white rounded-lg sm:rounded-xl shadow-md hover:shadow-xl overflow-hidden h-full flex flex-col border border-gray-100 hover:border-rose-200 transition-all duration-300">
                          {/* Image Section */}
                          <div className="relative bg-gradient-to-br from-gray-50 to-gray-100">
                            {/* Smaller image container on mobile */}
                            <div className="aspect-[4/3] sm:aspect-[3/4] lg:aspect-square relative overflow-hidden">
                              <img
                                src={book.image}
                                alt={book.title}
                                className="w-full h-full object-contain p-3 sm:p-4 transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>

                            {/* Badge */}
                            <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                              <span
                                className={`${book.badgeColor} text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-xs font-semibold shadow-lg`}
                              >
                                {book.badge}
                              </span>
                            </div>

                            {/* Quick Stats */}
                            <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1 justify-start">
                              <span className="bg-black/60 backdrop-blur-sm text-white text-xs sm:text-xs px-2 py-1 rounded-full">
                                {book.level}
                              </span>
                              <span className="bg-black/60 backdrop-blur-sm text-white text-xs sm:text-xs px-2 py-1 rounded-full">
                                {book.jlptLevel}
                              </span>
                              <span className="bg-black/60 backdrop-blur-sm text-white text-xs sm:text-xs px-2 py-1 rounded-full">
                                {book.pages}
                              </span>
                            </div>
                          </div>

                          {/* Content Section - Larger text on mobile */}
                          <div className="p-4 sm:p-5 flex-1 flex flex-col">
                            {/* Title and Author */}
                            <div className="mb-2">
                              <h3 className="text-base sm:text-base lg:text-lg font-bold text-gray-800 line-clamp-1">
                                {book.title}
                              </h3>
                              <p className="text-xs sm:text-xs text-gray-500">
                                by {book.author} • {book.published}
                              </p>
                            </div>

                            {/* Description - Larger on mobile */}
                            <p className="text-gray-600 text-sm sm:text-xs lg:text-sm leading-relaxed mb-3 line-clamp-3">
                              {book.description}
                            </p>

                            {/* Features Grid */}
                            <div className="grid grid-cols-2 gap-1.5 mb-3">
                              {book.features.map((feature, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-1 text-xs sm:text-xs text-gray-600"
                                >
                                  <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                                  <span className="truncate">{feature}</span>
                                </div>
                              ))}
                            </div>

                            {/* View Book Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenJlptLinkInModal(
                                  `https://drive.google.com/file/d/${book.link}/preview`,
                                  book.title,
                                );
                              }}
                              className="mt-auto w-full bg-gradient-to-r from-rose-50 to-pink-50 hover:from-rose-100 hover:to-pink-100 text-rose-600 text-sm sm:text-xs lg:text-sm font-medium py-2 sm:py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1 border border-rose-200"
                            >
                              <span>Open Book</span>
                              <svg
                                className="w-3 h-3"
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
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Step 2: Grammar & Words - Modern Design */}
              <AnimatedSection>
                <div className="mt-16">
                  <SectionHeading
                    title="Step 1: Basic Grammar & Vocabulary"
                    subtitle="Build your foundation with essential patterns and words"
                    center
                    className="mb-8"
                  />

                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Grammar Essentials */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="lg:col-span-2"
                    >
                      <SectionCard className="h-full bg-gradient-to-br from-gray-50 to-white border-0 shadow-xl">
                        <div className="grid md:grid-cols-2 gap-8">
                          {/* Greetings Section */}
                          <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                              <span className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600">
                                🗣️
                              </span>
                              Essential Greetings
                            </h3>
                            <div className="space-y-3">
                              {[
                                {
                                  jp: "こんにちは",
                                  en: "Hello",
                                  romaji: "Konnichiwa",
                                },
                                {
                                  jp: "ありがとう",
                                  en: "Thank you",
                                  romaji: "Arigatō",
                                },
                                {
                                  jp: "さようなら",
                                  en: "Goodbye",
                                  romaji: "Sayōnara",
                                },
                                {
                                  jp: "おはよう",
                                  en: "Good morning",
                                  romaji: "Ohayō",
                                },
                                {
                                  jp: "すみません",
                                  en: "Excuse me",
                                  romaji: "Sumimasen",
                                },
                                {
                                  jp: "はい/いいえ",
                                  en: "Yes/No",
                                  romaji: "Hai/Iie",
                                },
                              ].map((item, idx) => (
                                <motion.div
                                  key={idx}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.1 + idx * 0.05 }}
                                  className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between"
                                >
                                  <div>
                                    <span className="font-japanese text-lg mr-2">
                                      {item.jp}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                      ({item.romaji})
                                    </span>
                                  </div>
                                  <span className="text-xs bg-rose-50 text-rose-600 px-2 py-1 rounded-full">
                                    {item.en}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          {/* Grammar Structure */}
                          <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                              <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                                📐
                              </span>
                              Sentence Structure
                            </h3>

                            <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
                              <p className="text-sm text-gray-600 mb-2">
                                Japanese word order:
                              </p>
                              <div className="flex items-center justify-center gap-2 text-sm">
                                <span className="px-3 py-1 bg-rose-100 rounded-lg">
                                  Subject
                                </span>
                                <span className="text-gray-400">→</span>
                                <span className="px-3 py-1 bg-blue-100 rounded-lg">
                                  Object
                                </span>
                                <span className="text-gray-400">→</span>
                                <span className="px-3 py-1 bg-green-100 rounded-lg">
                                  Verb
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 text-center mt-2">
                                Example: 私は (I) 寿司を (sushi) 食べます (eat)
                              </p>
                            </div>

                            <h4 className="font-semibold text-gray-700 mb-3">
                              Essential Particles
                            </h4>
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { particle: "は", use: "Topic marker" },
                                { particle: "が", use: "Subject marker" },
                                { particle: "を", use: "Object marker" },
                                { particle: "に", use: "Direction/Time" },
                                { particle: "で", use: "Location of action" },
                                { particle: "へ", use: "Direction" },
                              ].map((item, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white p-2 rounded-lg border border-gray-100"
                                >
                                  <span className="font-japanese text-lg font-bold text-rose-600">
                                    {item.particle}
                                  </span>
                                  <p className="text-xs text-gray-600">
                                    {item.use}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-gray-700">
                              Grammar Foundation
                            </span>
                            <span className="text-blue-600 font-bold">
                              1-2 months
                            </span>
                          </div>
                          <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                            />
                          </div>
                          <p className="text-xs text-gray-600 mt-2 text-center">
                            🎯 Recommended study duration
                          </p>
                        </div>
                      </SectionCard>
                    </motion.div>

                    {/* Right Column - Recommended Books */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <SectionCard className="h-full bg-gradient-to-br from-purple-50 to-pink-50 border-0 shadow-xl">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                          <BookOpen className="text-purple-500" />
                          Recommended Books
                        </h3>

                        <div className="space-y-4">
                          {[
                            {
                              title: "Genki I",
                              level: "Best for beginners",
                              color: "green",
                            },
                            {
                              title: "Genki II",
                              level: "Advanced beginner",
                              color: "blue",
                            },
                            {
                              title: "Minna no Nihongo I",
                              level: "Structured learning",
                              color: "purple",
                            },
                            {
                              title: "Minna no Nihongo II",
                              level: "Intermediate",
                              color: "pink",
                            },
                            {
                              title: "Japanese from Zero",
                              level: "Self-study friendly",
                              color: "rose",
                            },
                          ].map((book, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + idx * 0.1 }}
                              whileHover={{ scale: 1.02, x: 5 }}
                              className={`bg-gradient-to-r from-${book.color}-50 to-white p-4 rounded-xl shadow-sm border-l-4 border-${book.color}-500 cursor-pointer`}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-semibold text-gray-800">
                                    {book.title}
                                  </p>
                                  <p className="text-xs text-gray-600">
                                    {book.level}
                                  </p>
                                </div>
                                <span className="text-2xl">📘</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>

                        {/* Study Tip */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                          className="mt-6 p-4 bg-white/60 backdrop-blur-sm rounded-xl"
                        >
                          <p className="text-sm text-gray-700 flex items-start gap-2">
                            <span className="text-amber-500">💡</span>
                            <span>
                              <strong>Study Tip:</strong> Practice with these
                              books daily. Aim for 30 minutes of grammar study +
                              30 minutes of vocabulary.
                            </span>
                          </p>
                        </motion.div>
                      </SectionCard>
                    </motion.div>
                  </div>
                </div>
              </AnimatedSection>

              {/* 4. Step 3: JLPT Journey */}
              <AnimatedSection>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <SectionHeading
                    title="Step 2: Japanese Language Proficiency Test"
                    subtitle="Master the JLPT with our comprehensive guide to all five levels"
                    center
                    underline={false}
                    className="mb-8 sm:mb-12"
                  />

                  {/* Modern JLPT Introduction Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative mb-12 sm:mb-16"
                  >
                    {/* Background decorative elements */}
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-50/50 via-white to-pink-50/50 rounded-3xl"></div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                    {/* Main content card */}
                    <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-rose-100">
                      {/* Level badges */}
                      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 p-4 sm:p-6 bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100">
                        {[
                          { level: "N5", color: "green", label: "Beginner" },
                          { level: "N4", color: "yellow", label: "Elementary" },
                          {
                            level: "N3",
                            color: "orange",
                            label: "Intermediate",
                          },
                          { level: "N2", color: "blue", label: "Pre-Advanced" },
                          { level: "N1", color: "purple", label: "Advanced" },
                        ].map((item) => (
                          <motion.div
                            key={item.level}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className={`px-4 py-2 rounded-full bg-${item.color}-100 text-${item.color}-700 font-semibold text-xs sm:text-sm shadow-md flex items-center gap-1`}
                          >
                            <span className="text-base">{item.level}</span>
                            <span className="hidden sm:inline">•</span>
                            <span className="hidden sm:inline text-xs opacity-75">
                              {item.label}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Visual representation of JLPT levels */}
                      <div className="p-6 sm:p-8 lg:p-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                          {/* Left side - Level visualization */}
                          <div className="space-y-6">
                            <motion.div
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.2 }}
                            >
                              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
                                Understanding JLPT Levels
                              </h3>
                              <p className="text-gray-600 text-justify leading-relaxed">
                                The JLPT measures Japanese language proficiency
                                through five levels, from N5 (easiest) to N1
                                (most difficult). Each level progressively tests
                                more complex language skills across reading,
                                listening, and comprehension.
                              </p>
                            </motion.div>

                            {/* Level progression visualization */}
                            <div className="relative pt-8">
                              <div className="absolute left-0 top-0 w-full h-2 bg-gray-200 rounded-full">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: "100%" }}
                                  transition={{ duration: 1, delay: 0.5 }}
                                  className="h-full bg-jlpt-progress rounded-full"
                                />
                              </div>
                              <div className="flex justify-between mt-4">
                                {["N5", "N4", "N3", "N2", "N1"].map(
                                  (level, idx) => (
                                    <div key={level} className="text-center">
                                      <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.7 + idx * 0.1 }}
                                        className="w-10 h-10 rounded-full bg-white shadow-lg border-2 border-rose-200 flex items-center justify-center font-bold text-rose-600"
                                      >
                                        {level}
                                      </motion.div>
                                      <p className="text-xs text-gray-500 mt-2">
                                        {["Easy", "", "", "", "Difficult"][idx]}
                                      </p>
                                    </div>
                                  ),
                                )}
                              </div>
                            </div>

                            {/* Quick stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                              {[
                                { value: "5", label: "Levels", color: "rose" },
                                {
                                  value: "20M+",
                                  label: "Test-takers",
                                  color: "pink",
                                },
                                {
                                  value: "80+",
                                  label: "Countries",
                                  color: "rose",
                                },
                                {
                                  value: "2x/Year",
                                  label: "Exam Schedule",
                                  color: "pink",
                                },
                              ].map((stat, idx) => (
                                <motion.div
                                  key={idx}
                                  whileHover={{ scale: 1.05 }}
                                  className="text-center p-3 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl"
                                >
                                  <p
                                    className={`text-xl font-bold text-${stat.color}-600`}
                                  >
                                    {stat.value}
                                  </p>
                                  <p className="text-xs text-gray-600">
                                    {stat.label}
                                  </p>
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          {/* Right side - Original JLPT images with modern styling */}
                          <div className="space-y-6">
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 }}
                              className="relative"
                            >
                              <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent rounded-xl"></div>
                              <img
                                src="https://www.jlpt.jp/e/about/img/levelsummary_h1.gif"
                                alt="N1-N5: Summary of Linguistic Competence"
                                className="w-full max-w-full h-auto rounded-xl shadow-lg"
                              />
                            </motion.div>

                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.4 }}
                              className="relative"
                            >
                              <div className="absolute inset-0 bg-gradient-to-b from-rose-500/20 to-transparent rounded-xl"></div>
                              <img
                                src="https://www.jlpt.jp/e/about/img/levelsummary_lvlbar.gif"
                                width="665"
                                height="52"
                                alt="N1 difficult ←→ easy N5"
                                className="w-full max-w-full h-auto rounded-xl shadow-lg"
                              />
                            </motion.div>
                          </div>
                        </div>

                        {/* Detailed explanation cards - Compact & Mobile Responsive */}
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          {/* N4/N5 Card */}
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            whileHover={{ y: -2, scale: 1.01 }}
                            className="bg-gradient-to-br from-green-50 to-emerald-50 p-3 sm:p-4 rounded-xl border border-green-100 hover:shadow-md transition-all"
                          >
                            <div className="flex items-start gap-2 sm:gap-3">
                              {/* Smaller Logo */}
                              <div className="relative flex-shrink-0">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md">
                                  <span className="text-white font-bold text-sm sm:text-base">
                                    N4
                                  </span>
                                  <span className="text-white/90 text-[8px] sm:text-xs mx-0.5">
                                    /
                                  </span>
                                  <span className="text-white font-bold text-sm sm:text-base">
                                    N5
                                  </span>
                                </div>
                                {/* Smaller decorative dot */}
                                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-yellow-400 rounded-full border border-white"></div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center flex-wrap gap-1 mb-1">
                                  <h4 className="font-bold text-gray-800 text-xs sm:text-sm">
                                    Basic Level
                                  </h4>
                                  <span className="text-[8px] sm:text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                    Beginner
                                  </span>
                                </div>
                                <p className="text-gray-600 text-[10px] sm:text-xs leading-relaxed line-clamp-3">
                                  Measure understanding of basic Japanese mainly
                                  learned in class. Focus on grammar,
                                  vocabulary, and conversations.
                                </p>
                              </div>
                            </div>
                          </motion.div>

                          {/* N3 Card */}
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            whileHover={{ y: -2, scale: 1.01 }}
                            className="bg-gradient-to-br from-orange-50 to-amber-50 p-3 sm:p-4 rounded-xl border border-orange-100 hover:shadow-md transition-all"
                          >
                            <div className="flex items-start gap-2 sm:gap-3">
                              {/* Smaller Logo */}
                              <div className="relative flex-shrink-0">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-md">
                                  <span className="text-white font-bold text-sm sm:text-base">
                                    N3
                                  </span>
                                </div>
                                {/* Smaller decorative element */}
                                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-orange-300 rounded-full border border-white flex items-center justify-center text-[6px]">
                                  ⚡
                                </div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center flex-wrap gap-1 mb-1">
                                  <h4 className="font-bold text-gray-800 text-xs sm:text-sm">
                                    Intermediate
                                  </h4>
                                  <span className="text-[8px] sm:text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                    Bridging
                                  </span>
                                </div>
                                <p className="text-gray-600 text-[10px] sm:text-xs leading-relaxed line-clamp-3">
                                  Bridging level between N1/N2 and N4/N5.
                                  Understand Japanese in everyday situations
                                  with moderate complexity.
                                </p>
                              </div>
                            </div>
                          </motion.div>

                          {/* N2 Card */}
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            whileHover={{ y: -2, scale: 1.01 }}
                            className="bg-gradient-to-br from-blue-50 to-indigo-50 p-3 sm:p-4 rounded-xl border border-blue-100 hover:shadow-md transition-all"
                          >
                            <div className="flex items-start gap-2 sm:gap-3">
                              {/* Smaller Logo */}
                              <div className="relative flex-shrink-0">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                                  <span className="text-white font-bold text-sm sm:text-base">
                                    N2
                                  </span>
                                </div>
                                {/* Smaller decorative element */}
                                <div className="absolute -top-0.5 -left-0.5 w-2 h-2 bg-blue-300 rounded-full border border-white"></div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center flex-wrap gap-1 mb-1">
                                  <h4 className="font-bold text-gray-800 text-xs sm:text-sm">
                                    Pre-Advanced
                                  </h4>
                                  <span className="text-[8px] sm:text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                    Advanced
                                  </span>
                                </div>
                                <p className="text-gray-600 text-[10px] sm:text-xs leading-relaxed line-clamp-3">
                                  Understand Japanese in broad everyday scenes.
                                  Read and comprehend various materials.
                                </p>
                              </div>
                            </div>
                          </motion.div>

                          {/* N1 Card */}
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            whileHover={{ y: -2, scale: 1.01 }}
                            className="bg-gradient-to-br from-purple-50 to-violet-50 p-3 sm:p-4 rounded-xl border border-purple-100 hover:shadow-md transition-all"
                          >
                            <div className="flex items-start gap-2 sm:gap-3">
                              {/* Smaller Logo */}
                              <div className="relative flex-shrink-0">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-md">
                                  <span className="text-white font-bold text-sm sm:text-base">
                                    N1
                                  </span>
                                </div>
                                {/* Smaller crown for N1 */}
                                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-yellow-400 rounded-full border border-white flex items-center justify-center text-[6px]">
                                  👑
                                </div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center flex-wrap gap-1 mb-1">
                                  <h4 className="font-bold text-gray-800 text-xs sm:text-sm">
                                    Advanced
                                  </h4>
                                  <span className="text-[8px] sm:text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                    Mastery
                                  </span>
                                </div>
                                <p className="text-gray-600 text-[10px] sm:text-xs leading-relaxed line-clamp-3">
                                  Understand complex, sophisticated situations.
                                  Comprehend advanced materials and discussions.
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        {/* Original text content preserved with modern styling */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.9 }}
                          className="mt-10 p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200"
                        >
                          <div className="max-w-4xl mx-auto space-y-4">
                            <p className="text-justify text-sm sm:text-base leading-relaxed text-gray-700">
                              N4 and N5 measure the level of understanding of
                              basic Japanese mainly learned in class. N1 and N2
                              measure the level of understanding of Japanese
                              used in a broad range of scenes in actual everyday
                              life. N3 is a bridging level between N1/N2 and
                              N4/N5.
                            </p>
                            <p className="text-justify text-sm sm:text-base leading-relaxed text-gray-700">
                              Linguistic competence required for the JLPT is
                              expressed in terms of language activities, such as
                              Reading and Listening, as shown in the table
                              below.
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <SectionHeading
                  title="Step 3: Start JLPT Journey (Beginner Levels)"
                  subtitle="Now you are ready for JLPT 👇"
                  center
                  className="mb-8"
                />

                {/* Cards container - side by side on desktop, stacked on mobile */}
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                  {/* JLPT N5 Card */}
                  <div className="flex-1">
                    <SectionCard className="border-l-4 border-green-500 h-full">
                      <h3 className="text-lg sm:text-xl font-bold text-green-700 mb-4">
                        🟢 JLPT N5 — Beginner Level
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" size={20} />{" "}
                          Hiragana & Katakana
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" size={20} />{" "}
                          Basic grammar
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" size={20} />{" "}
                          100–150 Kanji
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" size={20} />{" "}
                          800 vocabulary words
                        </li>
                      </ul>
                      <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-green-50 p-2 sm:p-3 rounded-md">
                        🎯 Goal: Understand basic Japanese sentences.
                      </p>
                    </SectionCard>
                  </div>

                  {/* JLPT N4 Card */}
                  <div className="flex-1">
                    <SectionCard className="border-l-4 border-yellow-500 h-full">
                      <h3 className="text-lg sm:text-xl font-bold text-yellow-700 mb-4">
                        🟡 JLPT N4 — Elementary Level
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-yellow-500" size={20} />{" "}
                          300 Kanji
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-yellow-500" size={20} />{" "}
                          1500 vocabulary words
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-yellow-500" size={20} />{" "}
                          Basic conversations
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-yellow-500" size={20} />{" "}
                          Simple articles & dialogues
                        </li>
                      </ul>
                      <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-yellow-50 p-2 sm:p-3 rounded-md">
                        🎯 Goal: Understand everyday Japanese.
                      </p>
                    </SectionCard>
                  </div>
                </div>
              </AnimatedSection>

              {/* 4. Step 3: JLPT Journey (Continued) - Intermediate to Advanced Levels */}
              <AnimatedSection>
                <div className="max-w-7xl mx-auto mt-12">
                  <SectionHeading
                    title="Step 4: Intermediate to Advanced JLPT"
                    subtitle="Master higher levels of Japanese proficiency 👇"
                    center
                    className="mb-8"
                  />

                  {/* Cards container - 3 cards side by side on desktop, stacked on mobile */}
                  <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                    {/* JLPT N3 Card */}
                    <div className="flex-1">
                      <SectionCard className="border-l-4 border-orange-500 h-full">
                        <h3 className="text-lg sm:text-xl font-bold text-orange-700 mb-4">
                          🟠 JLPT N3 — Intermediate Level
                        </h3>
                        <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-orange-500"
                              size={20}
                            />{" "}
                            600–700 Kanji
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-orange-500"
                              size={20}
                            />{" "}
                            3000+ vocabulary words
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-orange-500"
                              size={20}
                            />{" "}
                            Understand everyday conversations
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-orange-500"
                              size={20}
                            />{" "}
                            Read simple news articles
                          </li>
                        </ul>
                        <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-orange-50 p-2 sm:p-3 rounded-md">
                          🎯 Goal: Understand Japanese used in everyday
                          situations.
                        </p>
                      </SectionCard>
                    </div>

                    {/* JLPT N2 Card */}
                    <div className="flex-1">
                      <SectionCard className="border-l-4 !border-blue-500 h-full">
                        <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-4">
                          🔵 JLPT N2 — Pre-Advanced Level
                        </h3>
                        <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                          <li className="flex items-center gap-2">
                            <CheckCircle className="text-blue-500" size={20} />{" "}
                            1000+ Kanji
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="text-blue-500" size={20} />{" "}
                            6000+ vocabulary words
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="text-blue-500" size={20} />{" "}
                            Understand news & conversations
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle className="text-blue-500" size={20} />{" "}
                            Read complex materials
                          </li>
                        </ul>
                        <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-blue-50 p-2 sm:p-3 rounded-md">
                          🎯 Goal: Understand Japanese in a broad range of
                          scenes.
                        </p>
                      </SectionCard>
                    </div>

                    {/* JLPT N1 Card */}
                    <div className="flex-1">
                      <SectionCard className="border-l-4 border-purple-500 h-full">
                        <h3 className="text-lg sm:text-xl font-bold text-purple-700 mb-4">
                          🟣 JLPT N1 — Advanced Level
                        </h3>
                        <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-purple-500"
                              size={20}
                            />{" "}
                            2000+ Kanji
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-purple-500"
                              size={20}
                            />{" "}
                            10000+ vocabulary words
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-purple-500"
                              size={20}
                            />{" "}
                            Comprehend complex texts
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle
                              className="text-purple-500"
                              size={20}
                            />{" "}
                            Understand native-level content
                          </li>
                        </ul>
                        <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-purple-50 p-2 sm:p-3 rounded-md">
                          🎯 Goal: Understand Japanese in complex situations.
                        </p>
                      </SectionCard>
                    </div>
                  </div>

                  {/* Optional: JLPT Path Summary */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-10 text-center"
                  >
                    <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-xl inline-block">
                      <span className="font-semibold">
                        📊 Complete JLPT Path:
                      </span>{" "}
                      N5 → N4 → N3 → N2 → N1
                    </p>
                  </motion.div>
                </div>
              </AnimatedSection>

              {/* 7. Learning Roadmap - Modern Timeline Design */}
              <AnimatedSection>
                <SectionHeading
                  title="Step 5: Your Learning Journey"
                  subtitle="A clear path from beginner to fluent"
                  center
                  className="mb-8"
                />

                <div className="relative">
                  {/* Decorative background elements */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30 rounded-3xl"></div>

                  <SectionCard className="relative overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                    {/* Animated gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5 animate-gradient-x"></div>

                    <div className="relative z-10">
                      <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Beginner to Advanced Roadmap
                      </h3>

                      {/* Desktop Timeline */}
                      <div className="hidden lg:block relative">
                        {/* Progress Line */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transform -translate-y-1/2"></div>

                        {/* Timeline Steps - Fully Responsive */}
                        <div className="relative flex flex-col md:flex-row justify-center items-center md:items-start gap-8 md:gap-4 lg:gap-8">
                          {/* Progress Line - Hidden on mobile, visible on desktop */}
                          <div className="hidden md:block absolute top-8 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full"></div>

                          {[
                            {
                              step: 1,
                              title: "Kana",
                              desc: "Hiragana + Katakana",
                              icon: "あ",
                              bgFrom: "from-blue-500",
                              bgTo: "to-blue-600",
                              pulseColor: "bg-blue-400",
                            },
                            {
                              step: 2,
                              title: "Foundation",
                              desc: "Basic Grammar + Vocab",
                              icon: "📚",
                              bgFrom: "from-indigo-500",
                              bgTo: "to-indigo-600",
                              pulseColor: "bg-indigo-400",
                            },
                            {
                              step: 3,
                              title: "Textbooks",
                              desc: "Genki / Minna no Nihongo",
                              icon: "📚",
                              bgFrom: "from-purple-500",
                              bgTo: "to-purple-600",
                              pulseColor: "bg-purple-400",
                            },
                            {
                              step: 4,
                              title: "JLPT Path",
                              desc: "N5 → N4 → N3 → N2 → N1",
                              icon: "🏆",
                              bgFrom: "from-pink-500",
                              bgTo: "to-pink-600",
                              pulseColor: "bg-pink-400",
                            },
                          ].map((item, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.1 }}
                              className="relative flex flex-col items-center w-full md:w-auto text-center"
                            >
                              {/* Step Circle */}
                              <div className="relative mb-3 group">
                                <div
                                  className={`w-16 h-16 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br ${item.bgFrom} ${item.bgTo} flex items-center justify-center text-2xl md:text-xl lg:text-2xl font-bold text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                                >
                                  {item.icon}
                                </div>
                                {/* Pulse effect */}
                                <div
                                  className={`absolute inset-0 rounded-full ${item.pulseColor} animate-ping opacity-20 group-hover:opacity-30`}
                                ></div>

                                {/* Step number badge - visible on mobile */}
                                <div className="absolute -top-2 -right-2 md:hidden w-6 h-6 rounded-full bg-white border-2 border-rose-200 flex items-center justify-center text-xs font-bold text-rose-600">
                                  {item.step}
                                </div>
                              </div>

                              {/* Step Content */}
                              <h4 className="font-bold text-gray-800 mb-1 text-base md:text-sm lg:text-base">
                                {item.title}
                              </h4>
                              <p className="text-xs md:text-xs lg:text-sm text-gray-600 max-w-[150px] md:max-w-[120px] lg:max-w-[150px]">
                                {item.desc}
                              </p>

                              {/* Connector Arrow - Only visible on desktop between items */}
                              {idx < 3 && (
                                <div className="hidden md:block absolute -right-4 lg:-right-6 top-8 text-2xl text-gray-400">
                                  <motion.span
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{
                                      repeat: Infinity,
                                      duration: 2,
                                      delay: idx * 0.3,
                                    }}
                                  >
                                    →
                                  </motion.span>
                                </div>
                              )}

                              {/* Connector Arrow (except last) */}
                              {idx < 3 && (
                                <div className="absolute -right-12 top-8 text-2xl text-gray-400">
                                  <motion.span
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{
                                      repeat: Infinity,
                                      duration: 2,
                                      delay: idx * 0.3,
                                    }}
                                  >
                                    →
                                  </motion.span>
                                </div>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Mobile Timeline */}
                      <div className="lg:hidden space-y-4">
                        {[
                          {
                            step: 1,
                            title: "Hiragana + Katakana",
                            icon: "あ",
                            color: "blue",
                          },
                          {
                            step: 2,
                            title: "Basic Grammar + Vocab",
                            icon: "文",
                            color: "indigo",
                          },
                          {
                            step: 3,
                            title: "Genki / Minna no Nihongo",
                            icon: "📚",
                            color: "purple",
                          },
                          {
                            step: 4,
                            title: "JLPT N5 → N4 → N3 → N2 → N1",
                            icon: "🏆",
                            color: "pink",
                          },
                        ].map((item, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md border-l-4 border-blue-400"
                          >
                            <div
                              className={`w-12 h-12 rounded-full bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 flex items-center justify-center text-xl font-bold text-white flex-shrink-0`}
                            >
                              {item.icon}
                            </div>
                            <p className="font-medium text-gray-800">
                              {item.title}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </SectionCard>
                </div>
              </AnimatedSection>

              {/* 8. Resources - Modern Cards Grid */}
              <AnimatedSection>
                <SectionHeading
                  title="Step 6: Learning Resources"
                  subtitle="Curated tools for your Japanese journey"
                  center
                  className="mb-8"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Books Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group"
                  >
                    <SectionCard className="h-full bg-gradient-to-br from-green-50 to-emerald-50 border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden relative">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-bl-full group-hover:scale-150 transition-transform duration-500"></div>

                      <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4 shadow-lg">
                          <BookOpen className="text-white" size={28} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-3">
                          Best Books
                        </h3>

                        <div className="space-y-3">
                          {[
                            {
                              name: "Genki I & II",
                              badge: "⭐ Best Seller",
                              color: "green",
                            },
                            {
                              name: "Minna no Nihongo I & II",
                              badge: "Popular",
                            },
                            { name: "Try! JLPT Series", badge: "N5–N1" },
                            {
                              name: "Shin Kanzen Master",
                              badge: "N3–N1 Advanced",
                            },
                          ].map((book, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 + idx * 0.05 }}
                              className="flex items-center justify-between p-2 bg-white/80 rounded-lg backdrop-blur-sm"
                            >
                              <span className="text-sm font-medium text-gray-700">
                                {book.name}
                              </span>
                              <span
                                className={`text-xs px-2 py-1 rounded-full bg-green-100 text-green-700`}
                              >
                                {book.badge}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </SectionCard>
                  </motion.div>

                  {/* Apps Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group"
                  >
                    <SectionCard className="h-full bg-gradient-to-br from-blue-50 to-cyan-50 border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden relative">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full group-hover:scale-150 transition-transform duration-500"></div>

                      <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 shadow-lg">
                          <Zap className="text-white" size={28} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-3">
                          Mobile Apps
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { name: "Busuu", rating: "4.7★", color: "blue" },
                            { name: "Duolingo", rating: "4.8★" },
                            { name: "Lingodeer", rating: "4.6★" },
                            { name: "Anki", rating: "4.9★" },
                          ].map((app, idx) => (
                            <motion.div
                              key={idx}
                              whileHover={{ scale: 1.05 }}
                              className="bg-white/80 backdrop-blur-sm p-3 rounded-xl text-center shadow-sm"
                            >
                              <p className="font-medium text-gray-800 text-sm mb-1">
                                {app.name}
                              </p>
                              <p className="text-xs text-blue-600 font-semibold">
                                {app.rating}
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        <div className="mt-4 p-3 bg-white/80 rounded-lg">
                          <p className="text-xs text-gray-600 flex items-center gap-1">
                            <span className="text-blue-500">✨</span> All apps
                            free to start
                          </p>
                        </div>
                      </div>
                    </SectionCard>
                  </motion.div>

                  {/* Listening Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group"
                  >
                    <SectionCard className="h-full bg-gradient-to-br from-red-50 to-orange-50 border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden relative">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-bl-full group-hover:scale-150 transition-transform duration-500"></div>

                      <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-4 shadow-lg">
                          <Film className="text-white" size={28} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-3">
                          Listening Practice
                        </h3>

                        <div className="space-y-3">
                          {[
                            {
                              name: "JapanesePod101",
                              level: "All levels",
                              progress: "10K+ lessons",
                            },
                            {
                              name: "Anime + Subtitles",
                              level: "Fun learning",
                              progress: "Daily",
                            },
                            {
                              name: "NHK News Web Easy",
                              level: "N4-N3",
                              progress: "Updated daily",
                            },
                            {
                              name: "YouTube Lessons",
                              level: "Free content",
                              progress: "100+ channels",
                            },
                          ].map((item, idx) => (
                            <motion.div
                              key={idx}
                              className="p-3 bg-white/80 rounded-lg flex items-center justify-between"
                            >
                              <div>
                                <p className="font-medium text-gray-800 text-sm">
                                  {item.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {item.level}
                                </p>
                              </div>
                              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                                {item.progress}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </SectionCard>
                  </motion.div>
                </div>
              </AnimatedSection>

              {/* 9. Motivation - Modern Glass Card */}
              <AnimatedSection>
                <SectionHeading
                  title="Why Learn Japanese?"
                  subtitle="Find your motivation and start your journey"
                  center
                  className="mb-8"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <SectionCard className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 border-0 shadow-2xl">
                    {/* Animated background pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fillRule="evenodd"%3E%3Cg fill="%23ffffff" fillOpacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                          backgroundSize: "30px 30px",
                        }}
                      ></div>
                    </div>

                    <div className="relative z-10 text-white text-center">
                      <h3 className="text-2xl sm:text-3xl font-bold mb-6">
                        Your Japanese Journey Starts Today
                      </h3>

                      <div className="flex flex-wrap justify-center gap-3 mb-8">
                        {[
                          "🇯🇵 Work in Japan",
                          "💼 Career Growth",
                          "📱 Tech Industry",
                          "🎌 Anime & Manga",
                          "🤝 Make Friends",
                          "🧠 Brain Training",
                          "✈️ Travel Deeper",
                          "📚 Read Native",
                        ].map((item, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{ scale: 1.1, y: -2 }}
                            className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium border border-white/30 shadow-lg"
                          >
                            {item}
                          </motion.span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
                        {[
                          { value: "130M+", label: "Speakers" },
                          { value: "Top 10", label: "Global Language" },
                          { value: "3rd", label: "Economy Size" },
                          { value: "50K+", label: "Jobs Abroad" },
                        ].map((stat, idx) => (
                          <motion.div
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            className="bg-white/10 backdrop-blur-sm rounded-xl p-3"
                          >
                            <p className="text-xl font-bold">{stat.value}</p>
                            <p className="text-xs opacity-90">{stat.label}</p>
                          </motion.div>
                        ))}
                      </div>

                      {/* Call to Action */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-8"
                      >
                        <Button
                          asChild
                          size="lg"
                          className="bg-white text-white-200 hover:bg-gray-100 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all font-semibold px-8"
                        >
                          <Link to="/learn/sensei">
                            Start Learning Today 🚀
                          </Link>
                        </Button>
                      </motion.div>
                    </div>
                  </SectionCard>
                </motion.div>
              </AnimatedSection>
            </div>
          </div>
        </motion.section>
      )}

      {/* For Beginners Content with Slide-in Animations */}
      {activeTab === "beginners" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="py-8 sm:py-16 px-2 bg-gradient-to-b from-white to-gray-50"
        >
          <div className="max-w-7xl mx-auto">
            <SectionHeading
              title="For Beginners"
              subtitle="Getting started with Japanese language study"
              center
              underline={true}
              className="mb-12"
            />

            {/* Hiragana & Katakana Chart Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <CardComponent
                  image="/hiragana-chart-pic.jpg"
                  title="Hiragana Chart"
                  description="Hiragana chart for beginners."
                  externalLink="https://drive.google.com/file/d/1dfBKzG3YPln-C3tTdnT7D1PdGRcIOZTS/preview"
                  imageFit="contain"
                  imageOnly
                  imageTitleAlign="left"
                  imageOnlyTitleClass="text-xs sm:text-sm px-2 py-0.5 sm:px-3 sm:py-1"
                  onCardClick={handleOpenJlptLinkInModal}
                  className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <CardComponent
                  image="/katakana-chart-pic.jpg"
                  title="Katakana Chart"
                  description="Katakana chart for beginners."
                  externalLink="https://drive.google.com/file/d/1YOlH_NKOHRMJsjQxl6WRKHBO-D-o-bYW/preview"
                  imageFit="contain"
                  imageOnly
                  imageTitleAlign="left"
                  imageOnlyTitleClass="text-xs sm:text-sm px-2 py-0.5 sm:px-3 sm:py-1"
                  onCardClick={handleOpenJlptLinkInModal}
                  className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                />
              </motion.div>
            </div>

            {/* Books for Beginners: improved mobile typography */}
            <div className="mt-2 sm:mt-4">
              <SectionHeading
                title="Books for Beginners"
                subtitle="Open the books and study — recommended order"
                center
                underline={true}
                className="mb-0 sm:mb-4"
              />

              <p className="mx-auto max-w-2xl px-4 mt-3 text-justify text-sm sm:text-lg leading-7 text-gray-900 select-none">
                These books are arranged to guide a new learner step-by-step.
                Read slowly, do the exercises, and review the scripts (Hiragana,
                Katakana) before moving to grammar sections. Treat each chapter
                like a short lesson from a beginner's textbook.
              </p>
            </div>

            {/* Books for Beginners (mobile-optimized list with captions) */}
            <div className="mt-6 mb-12 px-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                >
                  <div>
                    <CardComponent
                      image="/Japanese_from_zero_pic.jpg"
                      title="Japanese From Zero 1"
                      imageFit="contain"
                      imageContainerHeight="h-[18rem] sm:h-[22rem]"
                      externalLink="https://drive.google.com/file/d/1gWjBFesA0qZPa37tZq6oxvdeEVzhQLQ3/preview"
                      onCardClick={handleOpenJlptLinkInModal}
                      className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                    />
                    <div className="mt-3 px-4 pb-4 text-justify text-sm sm:text-base leading-6 text-gray-800 select-none">
                      Japanese From Zero! 1 is a beginner-friendly textbook that
                      introduces Japanese step by step, covering hiragana,
                      essential grammar, and 800+ core vocabulary words.
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div>
                    <CardComponent
                      image="/Minna_no_Nihongo_Pic.jpg"
                      title="Minna no Nihongo I"
                      imageFit="contain"
                      imageContainerHeight="h-[18rem] sm:h-[22rem]"
                      externalLink="https://drive.google.com/file/d/1SeFsHhRUl78hp1GzV2_hRtDTHJGjseCm/preview"
                      onCardClick={handleOpenJlptLinkInModal}
                      className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                    />
                    <div className="mt-3 px-4 pb-4 text-justify text-sm sm:text-base leading-6 text-gray-800 select-none">
                      Minna no Nihongo is a widely used, comprehensive textbook
                      series for learning Japanese, ideal for structured
                      classroom learning and disciplined self-study.
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                >
                  <div>
                    <CardComponent
                      image="/Genki_1_Pic.jpg"
                      title="Genki I"
                      imageFit="contain"
                      imageContainerHeight="h-[18rem] sm:h-[22rem]"
                      externalLink="https://drive.google.com/file/d/1F3ZgEou6nG44Q8hRRKh1M_N40k_NRbKa/preview"
                      onCardClick={handleOpenJlptLinkInModal}
                      className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                    />
                    <div className="mt-3 px-4 pb-4 text-justify text-sm sm:text-base leading-6 text-gray-800 select-none">
                      Genki 1 is a comprehensive beginner-level Japanese
                      textbook that combines multiple learning tools to help
                      learners quickly and effectively build a strong
                      foundation.
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="mt-8 mb-16">
              <SectionHeading
                title="Below are the beginner friendly courses"
                center
                underline={true}
                className="mb-0"
                titleClassName="text-base sm:text-lg md:text-xl"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  image:
                    "https://linkupnippon.com/wp-content/uploads/2023/06/Japanese-alphabet-top.png",
                  title: "Japanese Alphabets",
                  description:
                    "Learn Hiragana, Katakana, and Kanji with this beginner-friendly guide.",
                  externalLink:
                    "https://drive.google.com/file/d/1_FgeXtrY8S-JRY7rhC3uIxyKxQGHYeVK/preview",
                },
                {
                  image: "Absolute_Beginner_Course.jpeg",
                  title: "Absolute Beginner Course",
                  description:
                    "Comprehensive guide for absolute beginners with basic phrases and vocabulary.",
                  externalLink:
                    "https://drive.google.com/file/d/1nuJfKRP3dvMW4v4enLyJHQLXcrJzXzIU/preview",
                },
                {
                  image: "https://i.ytimg.com/vi/nha3pLrmvjI/hq720.jpg",
                  title: "Beginner Course",
                  description:
                    "Take your Japanese to the next level with everyday conversation practice.",
                  externalLink:
                    "https://drive.google.com/file/d/1VNqheM7AI1TYL-Mow3mCHcCXPL_mk-nw/preview",
                },
              ].map((resource, index) => (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <CardComponent
                    {...resource}
                    descriptionClassName="text-sm sm:text-base"
                    onCardClick={handleOpenJlptLinkInModal}
                    className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12 p-8 bg-white rounded-xl shadow-lg"
            >
              <h3 className="text-2xl font-semibold mb-4">
                Tips for Beginners
              </h3>
              <ul className="space-y-4">
                {[
                  "Start with hiragana and katakana before moving to kanji.",
                  "Practice speaking from day one, even if it's just basic greetings.",
                  "Use spaced repetition to memorize vocabulary efficiently.",
                  "Immerse yourself in Japanese media (anime, podcasts, music).",
                  "Find a language exchange partner for conversation practice.",
                ].map((tip, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex"
                  >
                    <span className="text-red-500 font-bold mr-2 text-sm sm:text-base">
                      {index + 1}.
                    </span>
                    <span className="text-sm sm:text-base">{tip}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Language Course Content */}
      {activeTab === "language" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="py-8 sm:py-16 px-2 bg-gradient-to-b from-white to-gray-50"
        >
          <div className="max-w-7xl mx-auto">
            <Language />
          </div>
        </motion.section>
      )}

      {/* Additional Resources Content with Fade-in Animations */}
      {activeTab === "resources" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="py-8 sm:py-16 px-2 bg-gradient-to-b from-white to-gray-50"
        >
          <div className="max-w-7xl mx-auto">
            <SectionHeading
              title="Additional Resources"
              subtitle="Tools and resources to enhance your Japanese language learning journey"
              center
              underline={false}
              className="mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  title: "Online Learning Platforms",
                  items: [
                    {
                      name: "Duolingo",
                      link: "https://www.duolingo.com/course/ja/en/Learn-Japanese",
                      desc: "Free, gamified language learning app",
                    },
                    {
                      name: "JapanesePod101",
                      link: "https://www.japanesepod101.com/",
                      desc: "Audio and video lessons for all levels",
                    },
                    {
                      name: "WaniKani",
                      link: "https://www.wanikani.com/",
                      desc: "Specialized platform for learning kanji",
                    },
                    {
                      name: "BunPro",
                      link: "https://bunpro.jp/",
                      desc: "Grammar-focused spaced repetition system",
                    },
                    {
                      name: "Tofugu",
                      link: "https://www.tofugu.com/",
                      desc: "Blog with excellent resources",
                    },
                  ],
                },
                {
                  title: "Mobile Apps",
                  items: [
                    {
                      name: "Japanese",
                      link: "https://apps.apple.com/us/app/japanese/id290664053",
                      desc: "Comprehensive dictionary app",
                    },
                    {
                      name: "Kanji Study",
                      link: "https://play.google.com/store/apps/details?id=com.mindtwisted.kanjistudy",
                      desc: "In-depth kanji learning app",
                    },
                    {
                      name: "Anki",
                      link: "https://apps.ankiweb.net/",
                      desc: "Powerful flashcard app",
                    },
                    {
                      name: "HelloTalk",
                      link: "https://apps.apple.com/us/app/hellotalk-language-exchange/id557130558",
                      desc: "Connect with native speakers",
                    },
                    {
                      name: "Itazuraneko",
                      link: "https://itazuraneko.neocities.org/learn/anki.html",
                      desc: "Free Anki decks for Japanese",
                    },
                  ],
                },
                {
                  title: "Books & Textbooks",
                  items: [
                    {
                      name: "Genki",
                      desc: "Popular textbook series for beginners",
                    },
                    {
                      name: "Minna no Nihongo",
                      desc: "Comprehensive textbook series",
                    },
                    {
                      name: "Tobira",
                      desc: "Intermediate to advanced textbook",
                    },
                    {
                      name: "A Dictionary of Japanese Grammar",
                      desc: "The 'Japanese grammar bible' series",
                    },
                    {
                      name: "Kodansha Kanji Learner's Course",
                      desc: "Systematic approach to 2,300 kanji",
                    },
                  ],
                },
                {
                  title: "YouTube Channels",
                  items: [
                    {
                      name: "JapanesePod101",
                      link: "https://www.youtube.com/c/JapanesePod101",
                      desc: "Lessons for all skill levels",
                    },
                    {
                      name: "Tokini Andy",
                      link: "https://www.youtube.com/c/TokiniAndy",
                      desc: "Grammar lessons with Genki",
                    },
                    {
                      name: "Dogen",
                      link: "https://www.youtube.com/c/dogen",
                      desc: "Pronunciation and pitch accent",
                    },
                    {
                      name: "YU Japanese",
                      link: "https://www.youtube.com/c/YUYU%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E6%95%99%E5%AE%A4",
                      desc: "Lessons in simple Japanese",
                    },
                    {
                      name: "Comprehensible Japanese",
                      link: "https://www.youtube.com/c/ComprehensibleJapanese",
                      desc: "Input-based learning",
                    },
                  ],
                },
              ].map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-8"
                >
                  <h3 className="text-xl font-semibold mb-4">
                    {category.title}
                  </h3>
                  <ul className="space-y-3">
                    {category.items.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.1 + idx * 0.05,
                        }}
                      >
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-500 hover:underline text-sm sm:text-base"
                          >
                            {item.name}
                          </a>
                        ) : (
                          <span className="font-medium text-sm sm:text-base">
                            {item.name}
                          </span>
                        )}
                        <span className="text-sm sm:text-base text-gray-700">
                          {" "}
                          - {item.desc}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-8 bg-white rounded-xl shadow-lg"
            >
              <div className="md:flex md:items-center md:justify-between">
                <div className="mb-6 md:mb-0 md:max-w-md">
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                    Looking for a Study Partner?
                  </h3>
                  <p className="text-sm sm:text-base mb-6 md:mb-0">
                    Join our WhatsApp group to connect with other learners and
                    native speakers.
                  </p>
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    className="bg-gradient-to-r from-red-500 to-red-400 hover:from-red-600 hover:to-red-500 text-white w-full md:w-auto px-4 py-2 md:px-8 rounded-lg shadow-lg"
                    asChild
                  >
                    <a
                      href="https://chat.whatsapp.com/JXg1NAqgCKe6QPlr7K5xEq?mode=wwc"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Join India-Japan WhatsApp Group
                    </a>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 select-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32">
        {[
          {
            image: "JLPT_N1.jpg",
            title: "JLPT - N1",
            description:
              "The most advanced level of the JLPT. Demonstrates ability to understand Japanese in complex situations.",
            externalLink:
              "https://drive.google.com/file/d/1Xhu7BJV7Iur5MFTCR7icvQnQRzaY2NQ_/preview",
          },
          {
            image:
              "https://kizunajapaneseacademy.com/wp-content/uploads/2023/12/5-3-1024x576.png",
            title: "JLPT - N2",
            description:
              "Certifies understanding of Japanese in everyday situations and various circumstances.",
            externalLink:
              "https://drive.google.com/file/d/1Xq3abGiV4yR0ZMk6pII1UN_46xxQbPAJ/preview",
          },
          {
            image:
              "https://65.media.tumblr.com/8c81e80f7abc90f59a61913284dda0a8/tumblr_inline_o7ckapQes21tqv1ik_500.gif",
            title: "JLPT - N3",
            description:
              "Intermediate level, understanding Japanese in everyday situations to a certain degree.",
            externalLink:
              "https://drive.google.com/file/d/1ZpJrnG593XgiUcqtu7VMwWgZAtybzlOQ/preview",
          },
          {
            image: "https://i.ytimg.com/vi/uHdJn_ENpIo/hq720.jpg",
            title: "JLPT - N4",
            description:
              "Requires reading 300 kanji and knowing about 1,500 vocabulary words.",
            externalLink:
              "https://drive.google.com/file/d/1rRQd9ZTfn8fmRYY0zPZVsySvegdG9b2l/preview",
          },
          {
            image:
              "https://www.attainj.co.jp/attain-online-japanese/material/images/jlpt-N5-en-1.jpg",
            title: "JLPT - N5",
            description:
              "Basic level requiring understanding of hiragana, katakana, and simple conversations.",
            externalLink:
              "https://drive.google.com/file/d/1VKWTSLRO441fbNuicU8OkVYoU_htGBYZ/preview",
          },
        ].map((level, index) => (
          <motion.div
            key={level.title}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
            }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <CardComponent
              {...level}
              onCardClick={handleOpenJlptLinkInModal} // Pass the new handler
              className="bg-white shadow-md rounded-xl overflow-hidden transition-shadow hover:shadow-lg"
            />
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{
            scale: 1.03,
            boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
          }}
          className="glass-card p-6 flex flex-col justify-center items-center text-center rounded-xl"
        >
          <h3 className="text-xl font-semibold mb-4 select-none">
            Official JLPT Information?
          </h3>
          <p className="mb-4 select-none">
            Visit the official JLPT website for test dates and sample questions.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <Button
              onClick={() =>
                handleOpenJlptLinkInModal(
                  "https://www.jlpt.jp/e/index.cgi",
                  "Official JLPT Site",
                )
              }
              className="button-primary select-none"
            >
              Visit Official JLPT Site
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedJlptLink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999] p-4"
            onClick={handleCloseJlptLinkModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-xl shadow-2xl w-full h-full max-w-4xl max-h-[95vh] flex flex-col relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center py-2 px-4 border-b bg-gray-50">
                <h3 className="font-bold text-lg text-gray-800">
                  JLPT Course Viewer
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCloseJlptLinkModal}
                  className="rounded-full hover:bg-gray-200"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
              <div className="flex-1 w-full h-full bg-gray-100 overflow-x-hidden">
                <iframe
                  src={selectedJlptLink}
                  className="w-full h-full border-0"
                  title="JLPT Course Viewer"
                  sandbox="allow-scripts allow-same-origin"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <BackToTopButton size="small" />
    </div>
  );
};

export default LearnPage;
