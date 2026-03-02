import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
} from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import ImageSlider from "../components/ImageSlider";
import SectionHeading from "../components/SectionHeading";
import CardComponent from "../components/CardComponent";
import ScrollDownIndicator from "../components/ScrollDownIndicator";
import BackToTopButton from "../components/BackToTopButton";
import { Button } from "../components/ui/button";
import { foods } from "../Data/foodsData";
import { CheckCircle } from "lucide-react";
import { ExternalLink as ExternalIcon } from "lucide-react";

const HomePage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  const handleOpenLinkInModal = (url: string, title: string) => {
    setSelectedLink(url);
    setSelectedTitle(title);
  };

  const handleCloseLinkModal = () => {
    setSelectedLink(null);
    setSelectedTitle(null);
  };

  // Images for the slider in Hero Section with enhanced brightness and saturation
  const heroImages = useMemo(
    () => [
      {
        src: "Hanami_Fest.jpg",
        alt: "Hanami Festival, Japan",
        title: "Hanami Festival",
      },
      {
        src: "meguro_river.jpg",
        alt: "Meguro River, Tokyo",
        title: "Meguro River",
        style: { filter: "brightness(1.1) saturate(1.2)" },
      },
      {
        src: "asian-woman-wearing-japanese-traditional-kimono-cherry-blossom-spring-kyoto-temple-japan.jpg",
        alt: "Traditional Kimono & Cherry Blossoms",
        title: "Traditional Kimono & Cherry Blossoms",
      },
      {
        src: "Asakusa.jpeg",
        alt: "Asakusa, Tokyo",
        title: "Asakusa Temple, Tokyo",
      },
      {
        src: "Fukuoka_Castle.jpeg",
        alt: "Fukuoka Castle, Japan",
        title: "Fukuoka Castle Ruins",
        style: { filter: "brightness(1.1) saturate(1.2)" },
      },
      {
        src: "red-pagoda-cherry-blossoms-spring-japan.jpg",
        alt: "Red Pagoda in Asakusa",
        title: "Red Pagoda, Asakusa",
      },
      {
        src: "cherry-blossoms-castle-himeji.jpg",
        alt: "Himeji Castle with Cherry Blossoms",
        title: "Himeji Castle & Cherry Blossoms",
      },
      {
        src: "Mount_Fuji.jpg",
        alt: "Mount Fuji and Chureito Pagoda",
        title: "Mount Fuji & Chureito Pagoda",
      },
      {
        src: "Arashiyama_bamboo_forest.jpg",
        alt: "Arashiyama Bamboo Grove, Kyoto",
        title: "Arashiyama Bamboo Grove",
        style: { filter: "brightness(1.3) saturate(1.4)" },
      },
      {
        src: "Seigantoji_Pagoda.jpg",
        alt: "Seigantoji Pagoda, Japan",
        title: "Seigantoji Pagoda",
      },
      {
        src: "Motonosumi_Inari_Shrine.jpg",
        alt: "Motonosumi Inari Shrine, Japan",
        title: "Motonosumi Inari Shrine",
      },
      {
        src: "Shubuya_Crossing.jpg",
        alt: "Osaka Castle, Japan",
        title: "Shubuya Crossing",
        style: { filter: "brightness(1.1) saturate(1.2)" },
      },
    ],
    [],
  );

  useEffect(() => {
    if (heroImages.length > 0) {
      const links: HTMLLinkElement[] = [];
      heroImages.forEach((image) => {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.as = "image";
        link.href = image.src;
        document.head.appendChild(link);
        links.push(link);
      });

      return () => {
        links.forEach((link) => document.head.removeChild(link));
      };
    }
  }, [heroImages]);

  useEffect(() => {
    if (heroImages.length > 0) {
      const interval = setInterval(() => {
        setCurrentImageIndex(
          (prevIndex) => (prevIndex + 1) % heroImages.length,
        );
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [heroImages.length]);

  // Images for the Discover Breathtaking Japan Slider
  const sliderImages = [
    {
      src: "https://e1.pxfuel.com/desktop-wallpaper/48/847/desktop-wallpaper-1680x1050-sensoji-temple-tokyo-tokyo.jpg",
      alt: "Sensoji Temple",
      caption: "Sensoji Temple - Tokyo's oldest temple",
    },
    {
      src: "https://c4.wallpaperflare.com/wallpaper/324/923/643/buddhist-temple-landmark-japanese-architecture-temple-wallpaper-preview.jpg",
      alt: "Sensoji Pagoda",
      caption: "Sensoji Pagoda - A symbol of peace in Tokyo.",
    },
    {
      src: "https://e0.pxfuel.com/wallpapers/644/311/desktop-wallpaper-most-beautiful-places-in-japan-japanese-scenic.jpg",
      alt: "Matsumoto Castle",
      caption: "Matsumoto Castle - A beautiful original castle.",
    },
    {
      src: "https://c4.wallpaperflare.com/wallpaper/888/85/317/japan-landscape-fall-cherry-trees-wallpaper-preview.jpg",
      alt: "Kyoto Garden",
      caption: "Kyoto Garden - Traditional Japanese beauty.",
    },
    {
      src: "https://c1.wallpaperflare.com/preview/131/67/695/fushimi-inari-taisha-shrine-kyoto-japan-culture.jpg",
      alt: "Fushimi Inari Taisha",
      caption: "Fushimi Inari Taisha - Famous for torii gates.",
    },
    {
      src: "https://i.pinimg.com/originals/f0/ce/c0/f0cec0db80962ffd21c2bc92bcae842b.png",
      alt: "Seigantoji Pagoda",
      caption: "Seigantoji Pagoda - Beside Nachi Falls.",
    },
    {
      src: "https://c4.wallpaperflare.com/wallpaper/45/471/815/bamboo-forest-wallpaper-preview.jpg",
      alt: "Bamboo Forest",
      caption: "Arashiyama Bamboo Forest - Iconic nature.",
    },
    {
      src: "https://c0.wallpaperflare.com/preview/536/18/486/person-neon-asia-city.jpg",
      alt: "Shibuya",
      caption: "Shibuya - Tokyo's vibrant district.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section - Shorter height */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full">
          {heroImages.map((image, index) => (
            <motion.img
              key={index}
              src={image.src}
              alt={image.alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={image.style}
              animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          ))}
          <div className="absolute inset-0 bg-black/0"></div>
          {heroImages.length > 0 && (
            <motion.div
              key={heroImages[currentImageIndex].title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "circOut" }}
              className="absolute bottom-4 left-4 rounded-full bg-white/10 backdrop-blur-lg px-2 py-1 shadow-lg"
            >
              <p className="text-white font-medium text-[11px] sm:text-xs tracking-wide">
                {heroImages[currentImageIndex].title}
              </p>
            </motion.div>
          )}
        </div>

        <div className="max-w-2xl mx-auto w-full">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl text-white p-6 sm:p-8 mx-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <motion.h1
                className="text-2xl sm:text-3xl lg:text-4xl font-black mb-2 text-rose-100 drop-shadow-xl py-2"
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                Explore Japan
              </motion.h1>
              <p className="text-xs sm:text-sm md:text-base mb-6 tracking-widest uppercase text-white/80">
                And Learn Japanese
              </p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/learn"
                  className="inline-flex items-center group rounded-full bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm px-4 py-2 text-white font-bold text-sm sm:text-base shadow-lg transition-all duration-300"
                >
                  <span className="select-none">Start Now</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <ScrollDownIndicator />
      </section>

      {/* Site Introduction */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">
            A Site for Everything About Japan
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 mt-6 max-w-3xl mx-auto">
            Whether you're planning a trip, learning the language, or just
            fascinated by Japanese culture,{" "}
            <span className="font-semibold text-gray-800">Nihongo Journey</span>{" "}
            provides comprehensive resources to guide your exploration.
          </p>
        </motion.div>
      </section>

      {/* Image Slider Section */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-4xl lg:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 leading-tight">
              Discover Breathtaking Japan
            </h2>
            <p className="text-sm sm:text-lg text-gray-300">
              Explore iconic landmarks and hidden gems across Japan.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="mt-12"
          >
            <ImageSlider images={sliderImages} />
          </motion.div>
        </div>
      </section>

      {/* JLPT Section Preview */}
      <section
        id="learn-preview"
        className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Your Gateway to Japanese Fluency"
            subtitle="From basic conversation to advanced proficiency, find the perfect JLPT resources and expertly curated study materials to help you successfully achieve your language goals."
            center
            className="mb-12"
          />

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

            {/* Courses Grid - 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Course 1 - Japanese For Beginners */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="h-full w-full"
              >
                <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden h-full flex flex-col border border-rose-100 hover:border-rose-200 transition-all mx-0 w-full">
                  {/* Image Section - Adjusted for mobile */}
                  <div className="relative w-full aspect-[16/9] sm:h-56 overflow-hidden">
                    <img
                      src="/Course_1_Pic.jpg"
                      alt="Japanese For Beginners"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold shadow-lg">
                      📚 Beginner Focus
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Content Section - Full width padding */}
                  <div className="p-4 sm:p-6 flex-1 flex flex-col w-full">
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-[10px] sm:text-xs text-gray-500">
                        (4.8)
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 leading-tight">
                      Japanese For Absolute Beginners
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 flex-1 leading-relaxed">
                      Learn Hiragana, Katakana, basic grammar, and everyday
                      conversations. Perfect for starting your Japanese journey
                      from zero.
                    </p>

                    {/* Features List - 2 columns on mobile for better space usage */}
                    <ul className="grid grid-cols-2 gap-2 mb-4 sm:mb-6">
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">70+ Video Lessons</span>
                      </li>
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">PDF Materials</span>
                      </li>
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">
                          Native Pronunciation
                        </span>
                      </li>
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">Beginner Friendly</span>
                      </li>
                    </ul>

                    {/* Button - Wider on mobile */}
                    <a
                      href="https://www.udemy.com/course/learn-japanese-for-beginners-with-natsuko/?referralCode=1C6859C3FC76FC6BB1AC"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-5 sm:px-5 py-3 sm:py-3 rounded-xl font-medium hover:from-rose-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg text-sm sm:text-base"
                    >
                      <span className="text-sm sm:text-sm font-medium">
                        View on Udemy
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="text-xs sm:text-sm opacity-90 font-medium">
                          Enroll Now
                        </span>
                        <ExternalIcon className="w-4 h-4 sm:w-4 sm:h-4" />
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
                whileHover={{ y: -8, scale: 1.02 }}
                className="h-full w-full"
              >
                <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden h-full flex flex-col border border-rose-100 hover:border-rose-200 transition-all mx-0 w-full">
                  {/* Image Section - Adjusted for mobile */}
                  <div className="relative w-full aspect-[16/9] sm:h-56 overflow-hidden">
                    <img
                      src="/Course_2_Pic.jpg"
                      alt="Practical Travel Japanese 1"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold shadow-lg">
                      🚆 Travel Focus
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Content Section - Full width padding */}
                  <div className="p-4 sm:p-6 flex-1 flex flex-col w-full">
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-[10px] sm:text-xs text-gray-500">
                        (4.7)
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 leading-tight">
                      Practical Travel Japanese 1
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 flex-1 leading-relaxed">
                      Essential phrases for taxis, trains, buses, and everyday
                      travel situations. Speak confidently during your Japan
                      trip.
                    </p>

                    {/* Features List - 2 columns on mobile for better space usage */}
                    <ul className="grid grid-cols-2 gap-2 mb-4 sm:mb-6">
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">
                          Real-life Practice
                        </span>
                      </li>
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">
                          Transport Vocabulary
                        </span>
                      </li>
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">Ask Questions</span>
                      </li>
                      <li className="flex items-start text-[10px] sm:text-sm">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">Travel Ready</span>
                      </li>
                    </ul>

                    {/* Button - Wider on mobile */}
                    <a
                      href="https://www.udemy.com/course/practical-japanese-conversation-for-travelling-japan-1/?referralCode=E8788C98E4DE8FDFEFBC"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-5 sm:px-5 py-3 sm:py-3 rounded-xl font-medium hover:from-rose-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg text-sm sm:text-base"
                    >
                      <span className="text-sm sm:text-sm font-medium">
                        View on Udemy
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="text-xs sm:text-sm opacity-90 font-medium">
                          Enroll Now
                        </span>
                        <ExternalIcon className="w-4 h-4 sm:w-4 sm:h-4" />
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
                whileHover={{ y: -8, scale: 1.02 }}
                className="h-full w-full"
              >
                <div className="bg-gradient-to-br from-rose-500 to-pink-400 rounded-xl sm:rounded-2xl shadow-xl overflow-hidden h-full flex flex-col text-white mx-0 w-full">
                  <div className="p-5 sm:p-6 md:p-8 flex-1 flex flex-col">
                    {/* Japanese Flag - Hidden on mobile, visible on desktop */}
                    <div className="hidden md:flex w-14 h-14 md:w-16 md:h-16 bg-white/20 rounded-xl md:rounded-2xl items-center justify-center mb-4 md:mb-6">
                      <span className="text-2xl md:text-3xl">🎌</span>
                    </div>

                    {/* Title - Responsive sizing */}
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 md:mb-3 leading-tight">
                      Complete Learning Package
                    </h3>

                    {/* Description */}
                    <p className="text-white/90 text-xs sm:text-sm md:text-sm mb-4 md:mb-6 flex-1 leading-relaxed">
                      Get access to all current and future courses, plus
                      exclusive learning materials and community support.
                    </p>

                    {/* Features List - 2 columns on mobile for better space usage */}
                    <ul className="grid grid-cols-2 gap-2 md:space-y-0 md:grid-cols-1 mb-6 md:mb-8">
                      <li className="flex items-center text-[10px] sm:text-xs md:text-sm">
                        <CheckCircle className="w-3 h-3 md:w-4 md:h-4 mr-2 text-white flex-shrink-0" />
                        <span className="leading-tight">
                          Both Travel Courses + Bonus
                        </span>
                      </li>
                      <li className="flex items-center text-[10px] sm:text-xs md:text-sm">
                        <CheckCircle className="w-3 h-3 md:w-4 md:h-4 mr-2 text-white flex-shrink-0" />
                        <span className="leading-tight">
                          Monthly Live Q&A Sessions
                        </span>
                      </li>
                      <li className="flex items-center text-[10px] sm:text-xs md:text-sm">
                        <CheckCircle className="w-3 h-3 md:w-4 md:h-4 mr-2 text-white flex-shrink-0" />
                        <span className="leading-tight">
                          Private Community Access
                        </span>
                      </li>
                      <li className="flex items-center text-[10px] sm:text-xs md:text-sm">
                        <CheckCircle className="w-3 h-3 md:w-4 md:h-4 mr-2 text-white flex-shrink-0" />
                        <span className="leading-tight">
                          Practice Worksheets
                        </span>
                      </li>
                    </ul>

                    {/* Button - Full width with better mobile sizing */}
                    <Button
                      asChild
                      className="w-full bg-white text-white-600 hover:bg-gray-100 px-4 sm:px-5 py-3 sm:py-3 rounded-xl font-semibold shadow-lg text-sm sm:text-base"
                    >
                      <Link to="/learn/sensei#contact">
                        Contact Natsuko Sensei
                      </Link>
                    </Button>

                    {/* Footer note */}
                    <p className="text-center text-[10px] sm:text-xs text-white/100 mt-3 md:mt-4">
                      *Practical Travel Japanese 2 launching soon
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <br />
          <br />
          <br />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              <CardComponent
                image="https://65.media.tumblr.com/8c81e80f7abc90f59a61913284dda0a8/tumblr_inline_o7ckapQes21tqv1ik_500.gif"
                title="JLPT - N3"
                description="Intermediate level to understand everyday Japanese."
                externalLink="https://drive.google.com/file/d/1ZpJrnG593XgiUcqtu7VMwWgZAtybzlOQ/preview"
                onCardClick={(url, title) => handleOpenLinkInModal(url, title)}
                className="shadow-lg hover:shadow-xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            >
              <CardComponent
                image="https://i.ytimg.com/vi/uHdJn_ENpIo/hq720.jpg"
                title="JLPT - N4"
                description="Requires reading 300 kanji and 1,500 vocabulary words."
                externalLink="https://drive.google.com/file/d/1rRQd9ZTfn8fmRYY0zPZVsySvegdG9b2l/preview"
                onCardClick={(url, title) => handleOpenLinkInModal(url, title)}
                className="shadow-lg hover:shadow-xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
            >
              <CardComponent
                image="https://www.attainj.co.jp/attain-online-japanese/material/images/jlpt-N5-en-1.jpg"
                title="JLPT - N5"
                description="Basic level with hiragana, katakana, and simple kanji."
                externalLink="https://drive.google.com/file/d/1nuJfKRP3dvMW4v4enLyJHQLXcrJzXzIU/preview"
                onCardClick={(url, title) => handleOpenLinkInModal(url, title)}
                className="shadow-lg hover:shadow-xl"
              />
            </motion.div>
          </div>
          <div className="mt-12 text-center">
            <Link to="/learn" className="button-primary">
              <span className="select-none">Explore All JLPT Levels</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Places Preview */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Featured Destinations"
            subtitle="Experience Japan's iconic locations and hidden treasures."
            center
            className="mb-12"
            underline={true}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              <CardComponent
                image="https://ohh.okinawa/wpdir/wp-content/uploads/2019/07/2c3f1dcc6ff94338cc8d4cb470b96d97.gif"
                title="OKINAWA (沖縄)"
                description="Subtropical climate with stunning coral reefs."
                externalLink="https://en.wikipedia.org/wiki/Okinawa_Prefecture"
                onCardClick={(url, title) => handleOpenLinkInModal(url, title)}
                className="shadow-lg hover:shadow-xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            >
              <CardComponent
                image="https://66.media.tumblr.com/4f7be749b7cd3ca69becbecb39a5124b/tumblr_py403w6jU71tjxoi0o2_500.gifv"
                title="KYOTO (京都)"
                description="Japan's historic capital with a modern face."
                externalLink="https://en.wikipedia.org/wiki/Kyoto"
                onCardClick={(url, title) => handleOpenLinkInModal(url, title)}
                className="shadow-lg hover:shadow-xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
            >
              <CardComponent
                image="Bullet_Train.jpg"
                title="BULLET TRAIN (新幹線)"
                description="High-speed rail known as the bullet train."
                externalLink="https://en.wikipedia.org/wiki/Shinkansen"
                onCardClick={(url, title) => handleOpenLinkInModal(url, title)}
                className="shadow-lg hover:shadow-xl"
              />
            </motion.div>
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/places"
              className="button-primary relative px-6 py-3 rounded-xl 
               bg-white/10 backdrop-blur-md 
               border border-white/20 shadow-lg
               transition-all duration-300 
               hover:scale-105 hover:border-white/40"
            >
              <span className="select-none">Discover More Places</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Cuisine Section Preview */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Taste of Japan"
            subtitle="From street food to fine dining, discover the flavors of Japan."
            center
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {foods.slice(0, 3).map((food, index) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  ease: "easeOut",
                  delay: index * 0.2,
                }}
              >
                <Link
                  to={`/cuisine`} /* Changed from `/cuisine/${food.id}` to `/cuisine` */
                >
                  <CardComponent
                    image={food.images[0]}
                    title={food.name}
                    description={food.shortDescription}
                    className="shadow-lg hover:shadow-xl h-80"
                  />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/cuisine"
              className="glass-button group inline-flex items-center justify-center gap-1 px-4 py-2 rounded-full font-medium text-black relative overflow-hidden text-sm mt-2 sm:mt-0 shadow-xl hover:shadow-2xl transition-shadow duration-300 ease-in-out"
            >
              <span className="z-10 select-none">View All Cuisine</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 z-10" />
              <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-full z-0" />
            </Link>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white overflow-hidden">
        {/* Decorative gradient circles for depth */}
        <div className="absolute inset-0">
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-1xl sm:text-3xl md:text-4xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            Ready to Begin Your Japan Journey?
          </h2>
          <p className="text-sm sm:text-lg mb-10 text-white/90">
            Dive into resources for language learning, travel planning, and
            cultural insights.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {/* First two buttons in same row for mobile */}
            <div className="flex w-full sm:w-auto justify-center gap-2">
              <Link
                to="/learn"
                className="flex-1 sm:flex-none px-3 py-2 rounded-lg backdrop-blur-md bg-white/10 border border-white/20 
           text-white text-xs sm:text-sm font-medium shadow-md 
           hover:bg-white/20 hover:scale-105 active:scale-95 transition-all text-center"
              >
                <span className="select-none">Start Learning</span>
              </Link>

              <Link
                to="/travel"
                className="flex-1 sm:flex-none px-3 py-2 rounded-lg backdrop-blur-md bg-white/10 border border-white/20 
           text-white text-xs sm:text-sm font-medium shadow-md 
           hover:bg-white/20 hover:scale-105 active:scale-95 transition-all text-center"
              >
                <span className="select-none">Travel Guides</span>
              </Link>
            </div>

            {/* Indians in Japan button with glowing glassmorphism */}
            <Link
              to="/indians-in-japan"
              className="glass-button group inline-flex items-center justify-center gap-1 px-4 py-2 rounded-full font-medium text-white relative overflow-hidden text-sm mt-2 sm:mt-0"
            >
              <span className="z-10 select-none">Indians in Japan</span>
              <svg
                className="w-4 h-4 text-white z-10 transition-transform duration-300 ease-in-out animate-bounce-right"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>

              {/* Animated Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-500 to-blue-500 opacity-80 blur-xl animate-fairy-glow z-0 rounded-full" />
              <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-full z-0" />
            </Link>
          </div>

          {/* Embedded Styles */}
          <style>{`
@keyframes bounce-right {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(6px);
  }
}

.animate-bounce-right {
  animation: bounce-right 1.4s infinite;
}

@keyframes glow {
  0% {
    filter: hue-rotate(0deg);
  }
  100% {
    filter: hue-rotate(360deg);
  }
}

.glass-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.glass-button:hover {
  transform: scale(1.05);
  background: rgba(255, 255, 255, 0.25);
}

/* --- Bot image: prefer /AI_Bot.png and hide duplicate /AI_Bot_Image.png --- */
/* If your markup accidentally includes both filenames, this makes only /AI_Bot.png visible. */
/* Hide alternate filename completely to avoid duplicate visuals */
img[src="/AI_Bot_Image.png"] {
  display: none !important;
}

/* Style the single visible bot image without increasing the button layout size */
img[src="/AI_Bot.png"] {
  display: inline-block;
  will-change: transform;
  transform-origin: center center;
  transform: scale(1.20); /* tweak the zoom level as needed (e.g. 1.15, 1.25) */
  transition: transform 200ms ease-in-out;
  max-width: 100%;
  max-height: 100%;
  object-fit: cover;
  pointer-events: none;
}

/* Ensure common button containers crop the zoomed image (prevent layout growth) */
button img[src="/AI_Bot.png"],
.aibot-button img[src="/AI_Bot.png"] {
  display: block;
  overflow: hidden;
}
`}</style>
        </div>
      </section>

      <AnimatePresence>
        {selectedLink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999] p-4"
            onClick={handleCloseLinkModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-xl shadow-2xl w-full h-full max-w-4xl max-h-[95vh] flex flex-col relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center px-4 py-2 border-b bg-gray-50">
                <h3 className="font-bold text-lg text-gray-800">
                  Content Viewer {selectedTitle ? `- ${selectedTitle}` : ""}
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCloseLinkModal}
                  className="rounded-full hover:bg-gray-200"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="flex-1 w-full h-full bg-gray-100">
                <iframe
                  src={selectedLink}
                  className="w-full h-full border-0"
                  title="Content Viewer"
                  sandbox="allow-scripts allow-same-origin allow-top-navigation"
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

export default HomePage;
