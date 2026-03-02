import React from "react";
import { ExternalLink, ChevronRight, Menu, X } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
}

interface NavItem {
  label: string;
  href: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Studying with Natsuko-san has greatly improved my Japanese skills and confidence. She is patient, encouraging, and makes learning enjoyable. I highly recommend her.",
    name: "Frantz Rogeon",
  },
  {
    quote:
      "Natsuko-sensei has helped me understand Japanese grammar better and improve my conversation skills. Her lessons are flexible and tailored to my needs.",
    name: "Yuri Seah",
  },
  {
    quote:
      "Natsuko-san is a knowledgeable and supportive tutor who explains even complex details clearly. Her teaching motivates me to keep learning.",
    name: "Christian Jeffries",
  },
  {
    quote:
      "Lessons with Natsuko-san are well-structured and engaging. She explains concepts clearly and makes steady progress feel achievable.",
    name: "Emily Carter",
  },
  {
    quote:
      "Thanks to Natsuko-san, my speaking confidence has improved significantly. She is patient, attentive, and genuinely cares about her students’ progress.",
    name: "Daniel Wong",
  },
  {
    quote:
      "Natsuko-san’s teaching style is clear and encouraging. She makes learning Japanese both effective and enjoyable.",
    name: "Sofia Martinez",
  },
];

const videoUrls: string[] = [
  "https://www.youtube.com/embed/7NXKCRopGAM?si=xiG_9zxzuVshI7cD",
  "https://www.youtube.com/embed/Bd8vU-S-GjE?si=NCJlYLFnqOp_Q4eO",
];

const ExternalIcon: React.FC<{ className?: string }> = ({ className = "" }) => (
  <ExternalLink className={`inline-block ml-1 ${className}`} size={18} />
);

const NatsukoSensei: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState<boolean>(false);

  const navItems: NavItem[] = [
    { label: "Home", href: "#home" },
    { label: "Lessons", href: "#lessons" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Videos", href: "#video-player" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50/30 font-sans">
      {/* Header/Navigation */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-rose-100 shadow-sm">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <nav className="flex flex-col md:flex-row items-center justify-between py-3 sm:py-4">
            {/* Logo/Brand - Mobile optimized */}
            <div className="flex w-full md:w-auto justify-between items-center">
              <h1 className="text-[13px] sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent whitespace-normal break-words max-w-full sm:max-w-none px-2">
                Learn Japanese With Natsuko
              </h1>

              {/* Mobile Menu Button - Improved touch target */}
              <button
                className="md:hidden p-2.5 hover:bg-rose-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-rose-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <X size={22} className="text-rose-600" />
                ) : (
                  <Menu size={22} className="text-rose-600" />
                )}
              </button>
            </div>

            {/* Desktop Navigation - Improved spacing and touch targets */}
            <ul className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8 mt-3 md:mt-0 flex-wrap justify-center">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="text-sm lg:text-base text-gray-600 hover:text-rose-600 font-medium transition-colors duration-200 relative group py-2 block"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-600 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Navigation - Improved animation and touch targets */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              isMenuOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"
            }`}
          >
            <ul className="flex flex-col gap-2 border-t border-rose-100 pt-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="block py-3 px-4 text-gray-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors text-base font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-10 xl:py-12">
        {/* About Section */}
        <section
          id="home"
          className="mb-12 sm:mb-16 lg:mb-20 scroll-mt-24 sm:scroll-mt-28"
        >
          {/* Section Header */}
          <div className="text-center mb-6 sm:mb-8 lg:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 relative inline-block">
              <span className="relative inline-block">
                About Me
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full"></span>
              </span>
            </h2>
          </div>

          {/* Content Layout - Responsive */}
          <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 xl:gap-12">
            {/* Profile Image - Responsive sizing */}
            <div className="w-full lg:w-2/5 xl:w-1/3 flex justify-center">
              <div className="relative group">
                <img
                  src="/Natsuko_Pic.png"
                  alt="Natsuko Sensei - Japanese Teacher from Tokyo"
                  className="rounded-full shadow-xl sm:shadow-2xl mx-auto 
                       w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 
                       lg:w-64 lg:h-64 xl:w-72 xl:h-72 
                       object-cover border-4 border-rose-300 
                       transform lg:-translate-y-60 
                       transition-all duration-500 group-hover:scale-105 
                       group-hover:border-rose-400"
                  loading="lazy"
                />
                {/* Optional: Decorative element */}
                <div className="absolute -bottom-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 bg-rose-100 rounded-full border-4 border-white shadow-lg flex items-center justify-center transform lg:-translate-y-60 ">
                  <span className="text-xs sm:text-sm">🇯🇵</span>
                </div>
              </div>
            </div>

            {/* Text Content - Responsive typography */}
            <div className="w-full lg:w-3/5 xl:w-2/3 space-y-4 sm:space-y-5 lg:space-y-6">
              {/* Introduction paragraphs */}
              <div className="space-y-3 sm:space-y-4 px-2 sm:px-0">
                <p className="text-sm sm:text-base md:text-lg text-justify leading-relaxed text-gray-700">
                  <span className="font-semibold text-rose-600">
                    Konnichiwa!
                  </span>{" "}
                  My name is Natsuko, a certified native Japanese teacher from
                  Tokyo with over 9 years of teaching experience. I have guided
                  120+ learners worldwide, from children to adults, across all
                  levels from beginners to JLPT preparation.
                </p>

                <p className="text-sm sm:text-base md:text-lg text-justify leading-relaxed text-gray-700">
                  I help students pass JLPT exams (N5–N1) and prepare for
                  careers in Japan by teaching practical language skills,
                  culture, and professional communication. My lessons focus on
                  natural conversation in a supportive and motivating learning
                  environment.
                </p>
              </div>

              {/* Background Card - Responsive padding */}
              <div
                className="bg-gradient-to-br from-rose-50 to-pink-50 p-4 sm:p-5 md:p-6 lg:p-8 
                        rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl 
                        transition-shadow border border-rose-100 
                        mx-1 sm:mx-0"
              >
                {/* Background section */}
                <div className="mb-4 sm:mb-5 md:mb-6">
                  <h3 className="font-semibold text-rose-800 text-base sm:text-lg md:text-xl mb-2 sm:mb-3">
                    My Background
                  </h3>
                  <p className="text-sm sm:text-base text-justify leading-relaxed text-gray-700">
                    I majored in education and specialized in teaching methods
                    and child development. I am a certified kindergarten teacher
                    and childcarer in Japan, and my passion for languages led me
                    to professionally teach Japanese to learners from diverse
                    cultural backgrounds worldwide.
                  </p>
                </div>

                {/* Teaching Style section */}
                <div className="mb-4 sm:mb-5 md:mb-6">
                  <h3 className="font-semibold text-rose-800 text-base sm:text-lg md:text-xl mb-2 sm:mb-3">
                    Teaching Style
                  </h3>
                  <p className="text-sm sm:text-base text-justify leading-relaxed text-gray-700">
                    My lessons are tailored to each student’s level and goals,
                    using customized materials and interactive activities
                    focused on practical communication. I create a friendly and
                    supportive environment where students can learn confidently
                    and enjoy the process.
                  </p>
                </div>

                {/* Experience section */}
                <div>
                  <h3 className="font-semibold text-rose-800 text-base sm:text-lg md:text-xl mb-2 sm:mb-3">
                    Experience & Goals
                  </h3>
                  <p className="text-sm sm:text-base text-justify leading-relaxed text-gray-700">
                    I have supported many students in achieving fluency, passing
                    JLPT exams, and using Japanese confidently in real-life
                    situations. My goal is to help every learner grow steadily
                    and enjoy their Japanese learning journey.
                  </p>
                </div>

                {/* Profession section */}
                <div>
                  <h3 className="font-semibold text-rose-800 text-base sm:text-lg md:text-xl mb-3">
                    Profession
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-gray-700">
                    {[
                      "🌸 Japanese teacher/tutor",
                      "🌸 English tutor for Japanese speakers",
                      "🌸 Nursery teacher/childcarer",
                      "🌸 Kindergarten teacher",
                      "🌸 JLPT Preparation Specialist",
                      "🌸 Online Course Creator",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-xs sm:text-sm md:text-base"
                      >
                        <span className="text-rose-500 flex-shrink-0">
                          {item.split(" ")[0]}
                        </span>
                        <span className="text-gray-700">
                          {item.substring(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats - Optional */}
                <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-rose-200">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="font-bold text-rose-600 text-sm sm:text-base">
                        10+
                      </p>
                      <p className="text-[10px] sm:text-xs text-gray-500">
                        Years Teaching
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-rose-600 text-sm sm:text-base">
                        25000+
                      </p>
                      <p className="text-[10px] sm:text-xs text-gray-500">
                        Students
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-rose-600 text-sm sm:text-base">
                        2
                      </p>
                      <p className="text-[10px] sm:text-xs text-gray-500">
                        Courses
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons - Mobile optimized */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-6 px-2 sm:px-0">
                <a
                  href="https://preply.com/en/tutor/29726"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center bg-gradient-to-r from-rose-500 to-pink-500 
             hover:from-rose-600 hover:to-pink-600 text-white 
             px-5 sm:px-6 py-3 sm:py-3 rounded-lg text-sm sm:text-base 
             font-medium transition-all shadow-md hover:shadow-lg 
             transform hover:scale-[1.02]"
                >
                  <span className="flex items-center justify-center gap-1">
                    <ExternalIcon className="w-4 h-4" />
                    Book a private lesson
                  </span>
                </a>
                <a
                  href="#lessons"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("lessons")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto text-center bg-white border-2 border-rose-200 
                       text-rose-600 hover:bg-rose-50 hover:border-rose-300 
                       px-5 sm:px-6 py-3 sm:py-3 rounded-lg text-sm sm:text-base 
                       font-medium transition-all shadow-sm hover:shadow-md"
                >
                  View Courses
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* LESSONS SECTION */}
        <section
          id="lessons"
          className="mb-12 sm:mb-16 lg:mb-20 scroll-mt-16 sm:scroll-mt-20 px-4 sm:px-4 lg:px-0"
        >
          {/* Section Header - Enhanced for mobile */}
          <div className="text-center mb-8 sm:mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 relative inline-block">
              <span className="relative inline-block">
                Video Courses & Lessons
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full"></span>
              </span>
            </h2>
            <p className="text-sm sm:text-sm text-gray-500 mt-3 sm:mt-3 max-w-2xl mx-auto px-4">
              Structured courses designed to take you from beginner to confident
              Japanese speaker
            </p>
          </div>

          {/* Courses Grid - Fully Responsive */}
          <div className="max-w-7xl mx-auto">
            {/* Mobile: 1 column, Tablet: 2 columns, Desktop: 3 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-5 md:gap-6 lg:gap-8 px-2 sm:px-0">
              {/* Course 1 - Japanese For Beginners */}
              <div className="group bg-white rounded-xl sm:rounded-xl md:rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-rose-200 transform hover:-translate-y-1 md:hover:-translate-y-2 flex flex-col h-full">
                {/* Image Container - Responsive height */}
                <div className="relative w-full aspect-video sm:aspect-[4/3] md:h-48 lg:h-56 overflow-hidden">
                  <img
                    src="/Course_1_Pic.jpg"
                    alt="Japanese For Beginners Course"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  {/* Badge - Larger on mobile */}
                  <div className="absolute top-3 right-3 sm:top-3 sm:right-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-xs font-semibold shadow-lg">
                    📚 Beginner
                  </div>
                </div>

                {/* Content - More padding and larger text on mobile */}
                <div className="p-5 sm:p-5 md:p-6 flex-1 flex flex-col">
                  {/* Title - Larger on mobile */}
                  <h3 className="font-bold text-gray-800 text-lg sm:text-base md:text-lg lg:text-xl mb-2 sm:mb-2 line-clamp-2">
                    Japanese For Absolute Beginners
                  </h3>

                  {/* Description - Larger text on mobile */}
                  <p className="text-gray-600 text-justify text-base sm:text-sm md:text-sm lg:text-base mb-4 sm:mb-4 flex-1 line-clamp-4 sm:line-clamp-4">
                    A step-by-step Japanese course for absolute beginners. Learn
                    Hiragana, Katakana, basic grammar, and everyday
                    conversations through short, easy-to-follow lessons.
                  </p>

                  {/* Course Features - Larger tags on mobile */}
                  <div className="flex flex-wrap gap-2 sm:gap-1.5 mb-4 sm:mb-4">
                    <span className="text-xs sm:text-[10px] bg-rose-50 text-rose-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      70+ lessons
                    </span>
                    <span className="text-xs sm:text-[10px] bg-rose-50 text-rose-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      PDF included
                    </span>
                    <span className="text-xs sm:text-[10px] bg-rose-50 text-rose-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      Native audio
                    </span>
                  </div>

                  {/* Button - Larger touch target on mobile */}
                  <a
                    href="https://www.udemy.com/course/learn-japanese-for-beginners-with-natsuko/?referralCode=1C6859C3FC76FC6BB1AC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 sm:px-4 py-3 sm:py-2.5 rounded-lg font-medium hover:from-rose-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg text-sm sm:text-sm"
                  >
                    <span>View on Udemy</span>
                    <span className="flex items-center gap-1">
                      <span className="text-sm sm:text-sm opacity-90 font-medium">
                        Enroll Now
                      </span>
                      <ExternalIcon className="w-4 h-4 sm:w-4 sm:h-4" />
                    </span>
                  </a>
                </div>
              </div>

              {/* Course 2 - Practical Travel Japanese 1 */}
              <div className="group bg-white rounded-xl sm:rounded-xl md:rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-rose-200 transform hover:-translate-y-1 md:hover:-translate-y-2 flex flex-col h-full">
                {/* Image Container */}
                <div className="relative w-full aspect-video sm:aspect-[4/3] md:h-48 lg:h-56 overflow-hidden">
                  <img
                    src="/Course_2_Pic.jpg"
                    alt="Practical Travel Japanese 1 Course"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-3 right-3 sm:top-3 sm:right-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-xs font-semibold shadow-lg">
                    🚆 Travel
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-5 md:p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-gray-800 text-lg sm:text-base md:text-lg lg:text-xl mb-2 sm:mb-2 line-clamp-2">
                    Practical Travel Japanese 1
                  </h3>

                  <p className="text-gray-600 text-justify text-base sm:text-sm md:text-sm lg:text-base mb-4 sm:mb-4 flex-1 line-clamp-4 sm:line-clamp-4">
                    Essential phrases for taxis, trains, buses, and everyday
                    travel situations. Speak confidently during your Japan trip.
                  </p>

                  <div className="flex flex-wrap gap-2 sm:gap-1.5 mb-4 sm:mb-4">
                    <span className="text-xs sm:text-[10px] bg-rose-50 text-rose-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      50+ lessons
                    </span>
                    <span className="text-xs sm:text-[10px] bg-rose-50 text-rose-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      Audio included
                    </span>
                    <span className="text-xs sm:text-[10px] bg-rose-50 text-rose-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      Travel phrases
                    </span>
                  </div>

                  <a
                    href="https://www.udemy.com/course/practical-japanese-conversation-for-travelling-japan-1/?referralCode=E8788C98E4DE8FDFEFBC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 sm:px-4 py-3 sm:py-2.5 rounded-lg font-medium hover:from-rose-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg text-sm sm:text-sm"
                  >
                    <span>View on Udemy</span>
                    <span className="flex items-center gap-1">
                      <span className="text-xs sm:text-xs opacity-90">
                        Enroll Now
                      </span>
                      <ExternalIcon className="w-4 h-4 sm:w-4 sm:h-4" />
                    </span>
                  </a>
                </div>
              </div>

              {/* Course 3 - Practical Travel Japanese 2 (Coming Soon) */}
              <div className="group bg-white rounded-xl sm:rounded-xl md:rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-rose-200 transform hover:-translate-y-1 md:hover:-translate-y-2 flex flex-col h-full relative">
                {/* Coming Soon Overlay for Mobile */}
                <div className="absolute inset-0 bg-gray-900/5 pointer-events-none z-10"></div>

                {/* Image Container */}
                <div className="relative w-full aspect-video sm:aspect-[4/3] md:h-48 lg:h-56 overflow-hidden opacity-90">
                  <img
                    src="/Course_2_Pic.jpg"
                    alt="Practical Travel Japanese 2 Course"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-3 right-3 sm:top-3 sm:right-3 bg-gray-500 text-white px-3 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-xs font-semibold shadow-lg">
                    ⏳ Coming Soon
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-5 md:p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-gray-800 text-lg sm:text-base md:text-lg lg:text-xl mb-2 sm:mb-2 line-clamp-2">
                    Practical Travel Japanese 2
                  </h3>

                  <p className="text-gray-600 text-justify text-base sm:text-sm md:text-sm lg:text-base mb-4 sm:mb-4 flex-1 line-clamp-4 sm:line-clamp-4 opacity-75">
                    An intermediate-level course focused on deeper, real-life
                    Japanese conversations for travel. Improve your speaking and
                    listening skills.
                  </p>

                  <div className="flex flex-wrap gap-2 sm:gap-1.5 mb-4 sm:mb-4">
                    <span className="text-xs sm:text-[10px] bg-gray-100 text-gray-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      Intermediate
                    </span>
                    <span className="text-xs sm:text-[10px] bg-gray-100 text-gray-600 px-3 py-1 sm:px-2 sm:py-0.5 rounded-full font-medium">
                      Coming 2026
                    </span>
                  </div>

                  {/* Notify Me Button - Larger on mobile */}
                  <button
                    className="inline-flex items-center justify-center w-full bg-gray-200 text-gray-700 px-4 sm:px-4 py-3 sm:py-2.5 rounded-lg font-medium transition-all shadow-sm text-sm sm:text-sm cursor-not-allowed opacity-90"
                    disabled
                  >
                    <span>Launching soon on Udemy</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section
          id="testimonials"
          className="mb-12 sm:mb-16 lg:mb-20 scroll-mt-16 sm:scroll-mt-20 px-3 sm:px-4 lg:px-0"
        >
          {/* Section Header - Responsive */}
          <div className="text-center mb-6 sm:mb-8 lg:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 relative inline-block">
              <span className="relative inline-block">
                What My Students Say
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full"></span>
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-3 max-w-2xl mx-auto px-4">
              Hear from students around the world who have improved their
              Japanese with Natsuko Sensei
            </p>
          </div>

          {/* Testimonials Grid - Fully Responsive */}
          <div className="max-w-7xl mx-auto">
            {/* Mobile: 1 column, Tablet: 2 columns, Desktop: 3 columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6 px-2 sm:px-0">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`
            group bg-gradient-to-br from-amber-50 to-orange-50/90 
            p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl 
            shadow-sm sm:shadow-md hover:shadow-xl 
            transition-all duration-300 ease-out
            border border-amber-100/80 hover:border-amber-200
            flex flex-col h-full 
            transform hover:-translate-y-1 hover:scale-[1.02]
            ${index >= 3 ? "hidden lg:flex" : "flex"}
          `}
                >
                  {/* Star Rating - Responsive sizing */}
                  <div className="flex items-center gap-0.5 sm:gap-1 mb-2 sm:mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-amber-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                    <span className="text-[10px] sm:text-xs text-gray-500 ml-1 sm:ml-2">
                      {testimonial.name === "Frantz Rogeon" ||
                      testimonial.name === "Yuri Seah"
                        ? "5.0"
                        : "5.0"}
                    </span>
                  </div>

                  {/* Quote Text - Responsive font sizes */}
                  <div className="relative flex-1">
                    {/* Opening quote mark - decorative */}
                    <span className="absolute -top-2 -left-1 text-3xl sm:text-4xl text-amber-200/50 select-none">
                      "
                    </span>
                    <p className="text-gray-700 mb-3 text-justify text-xs sm:text-sm md:text-base leading-relaxed line-clamp-4 sm:line-clamp-5 relative z-10 pl-2">
                      {testimonial.quote}
                    </p>
                  </div>

                  {/* Student Name and Country (simulated) */}
                  <div className="mt-auto pt-2 sm:pt-3 border-t border-amber-200/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        {/* Avatar placeholder with initial */}
                        <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 flex items-center justify-center text-white font-bold text-[10px] sm:text-xs md:text-sm">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-amber-800 text-xs sm:text-sm md:text-base">
                            {testimonial.name}
                          </p>
                          <p className="text-[8px] sm:text-[10px] text-gray-500">
                            {index % 2 === 0
                              ? "🇺🇸 United States"
                              : index % 3 === 0
                                ? "🇬🇧 United Kingdom"
                                : "🇦🇺 Australia"}
                          </p>
                        </div>
                      </div>
                      {/* Verified badge */}
                      <span className="text-[8px] sm:text-[10px] bg-green-100 text-green-600 px-1.5 py-0.5 rounded-full">
                        ✓ Verified
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Testimonials Link - Mobile Optimized */}
          </div>
        </section>

        {/* VIDEO PLAYER SECTION */}
        <section
          id="video-player"
          className="mb-12 sm:mb-16 lg:mb-20 scroll-mt-16 sm:scroll-mt-20 px-3 sm:px-4 lg:px-0"
        >
          {/* Videos Grid - Responsive */}
          <div className="max-w-6xl mx-auto">
            {/* Single column on mobile, two columns on tablet and above */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8 px-2 sm:px-0">
              {videoUrls.map((url, index) => (
                <div
                  key={index}
                  className="group relative rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.01] sm:hover:scale-[1.02]"
                >
                  {/* Video Container with 16:9 aspect ratio */}
                  <div className="relative w-full aspect-video bg-black">
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src={url}
                      title={`Natsuko Sensei Video Preview ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>

                  {/* Video Info - Optional metadata */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 sm:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-[10px] sm:text-xs font-medium">
                      {index === 0
                        ? "Sample Lesson - Beginner Japanese"
                        : "Sample Lesson - Travel Japanese"}
                    </p>
                    <p className="text-white/70 text-[8px] sm:text-[10px]">
                      {index === 0
                        ? "Hiragana Introduction"
                        : "Essential Phrases"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* View More Link - Optional */}
            <div className="text-center mt-6 sm:mt-8 md:mt-10">
              <a
                href="https://www.youtube.com/@learnjapanesewithnatsuko1511"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-600 hover:text-rose-600 transition-colors bg-gray-50 hover:bg-gray-100 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-sm"
              >
                <span>Watch more on YouTube</span>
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
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="mb-16 sm:mb-20 lg:mb-24 scroll-mt-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-700 relative inline-block w-full">
            <span className="relative inline-block">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full"></span>
            </span>
          </h2>

          <div className="max-w-4xl mx-auto">
            {/* Introduction Card - Smaller and more professional */}
            <div className="bg-gradient-to-br from-slate-50 to-stone-50 p-6 sm:p-8 rounded-2xl shadow-lg mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold shadow-md">
                  🇯🇵
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    Natsuko Sensei
                  </h3>
                  <p className="text-sm text-gray-500">
                    Japanese Language Teacher • Online Tutor
                  </p>
                </div>
              </div>

              <p className="text-gray-700 text-justify leading-relaxed mb-4 text-sm sm:text-base">
                Hello everyone! I'm Natsuko from Japan, a professional Japanese
                teacher helping students worldwide from children to adults and
                beginners to advanced learners. I have created two Japanese
                video courses and regularly share learning materials on
                Instagram. My goal is to help you improve your Japanese
                naturally through fun, practical, and engaging lessons.
              </p>

              {/* Social Stats */}
              <div className="flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600 border-t border-rose-200/50 pt-4 mt-2">
                <div className="flex items-center gap-2">
                  <span className="text-rose-500">📺</span>
                  <span>873 subscribers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-500">🎥</span>
                  <span>112 videos</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-500">👁️</span>
                  <span>27K+ views</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-rose-500">📅</span>
                  <span>Since 2021</span>
                </div>
              </div>
            </div>

            {/* Single Column Layout for Connect With Me - Mobile Optimized */}
            <div className="max-w-2xl mx-auto">
              {/* Links Card - Full width */}
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden">
                {/* Header */}
                <div className="p-4 sm:p-5 md:p-6 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-stone-50">
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <span className="w-1 h-5 bg-gradient-to-b from-rose-400 to-pink-400 rounded-full"></span>
                    Connect With Natsuko Sensei
                  </h3>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4">
                  {/* Preply */}
                  <a
                    href="https://preply.com/en/tutor/29726"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 transition-all group transform hover:scale-105"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 flex items-center justify-center text-white text-sm sm:text-base shadow-md">
                      🧑‍🏫
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-medium text-gray-700 group-hover:text-gray-900">
                        Preply
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 truncate">
                        Book a lesson on Preply
                      </p>
                    </div>
                    <ExternalIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-gray-600 flex-shrink-0" />
                  </a>
                  {/* Instagram - Full width, better mobile touch target */}
                  <a
                    href="https://www.instagram.com/automatic_japanese"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all group transform hover:scale-105"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-blue-300 to-cyan-400 flex items-center justify-center text-white text-sm sm:text-base shadow-md">
                      📱
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-medium text-gray-700 group-hover:text-gray-900">
                        Instagram
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 truncate">
                        @automatic_japanese
                      </p>
                    </div>
                    <ExternalIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-gray-600 flex-shrink-0" />
                  </a>

                  {/* Website */}
                  <a
                    href="https://www.learnjapanesewithnatsuko.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 transition-all group transform hover:scale-105"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-500  flex items-center justify-center text-white text-sm sm:text-base shadow-md">
                      🌐
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-medium text-gray-700 group-hover:text-gray-900">
                        Website
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 truncate">
                        learnjapanesewithnatsuko.com
                      </p>
                    </div>
                    <ExternalIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-gray-600 flex-shrink-0" />
                  </a>

                  {/* YouTube */}
                  <a
                    href="https://www.youtube.com/@learnjapanesewithnatsuko1511"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 hover:from-red-100 hover:to-orange-100 transition-all group transform hover:scale-105"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-red-400 to-orange-400 flex items-center justify-center text-white text-sm sm:text-base shadow-md">
                      ▶️
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base font-medium text-gray-700 group-hover:text-gray-900">
                        YouTube
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500 truncate">
                        @learnjapanesewithnatsuko1511
                      </p>
                    </div>
                    <ExternalIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-gray-600 flex-shrink-0" />
                  </a>

                  {/* Udemy Courses Section */}
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-100">
                    <h4 className="text-sm sm:text-base font-semibold text-gray-700 mb-3 sm:mb-4 flex items-center gap-2">
                      <span className="text-lg">📚</span>
                      My Video Courses
                    </h4>

                    <div className="space-y-2 sm:space-y-3">
                      {/* Course 1 */}
                      <a
                        href="https://www.udemy.com/course/learn-japanese-for-beginners-with-natsuko/?referralCode=1C6859C3FC76FC6BB1AC"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 sm:p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-all group"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900">
                            Japanese For Absolute Beginners
                          </p>
                          <p className="text-[10px] sm:text-xs text-gray-500">
                            From 0 to conversational
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-2">
                          <span className="text-[10px] sm:text-xs bg-rose-100 text-rose-600 px-2 py-1 rounded-full">
                            Enroll
                          </span>
                          <ExternalIcon className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-500" />
                        </div>
                      </a>

                      {/* Course 2 */}
                      <a
                        href="https://www.udemy.com/course/practical-japanese-conversation-for-travelling-japan-1/?referralCode=E8788C98E4DE8FDFEFBC"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 sm:p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-all group"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900">
                            Japanese For Traveling Japan
                          </p>
                          <p className="text-[10px] sm:text-xs text-gray-500">
                            Vehicle Edition (Elementary Level)
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-2">
                          <span className="text-[10px] sm:text-xs bg-rose-100 text-rose-600 px-2 py-1 rounded-full">
                            Enroll
                          </span>
                          <ExternalIcon className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-500" />
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Contact Note - Optional CTA */}
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-100 text-center">
                    <p className="text-xs sm:text-sm text-gray-600 mb-3">
                      👋 Want personalized guidance? Reach out on social media
                      or explore my courses above!
                    </p>
                    <a
                      href="https://www.instagram.com/automatic_japanese"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg text-xs sm:text-sm font-medium hover:from-rose-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg w-full sm:w-auto"
                    >
                      <span>Message on Instagram</span>
                      <span className="text-base">📱</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <p className="text-center text-xs text-gray-900 mt-6">
              Joined Mar 31, 2021 • こんにちは！Let's enjoy learning Japanese
              together! 🎌
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default NatsukoSensei;
