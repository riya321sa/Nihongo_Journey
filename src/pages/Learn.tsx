import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, BookOpen, Star, Zap, Film } from "lucide-react";
import BackToTopButton from "../components/BackToTopButton";
import SectionHeading from "../components/SectionHeading";
import Language from "../components/Language";
import CardComponent from "../components/CardComponent";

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
              Your browser does not support the video tag.
            </video>
          ) : (
            <img
              src={image}
              alt={title}
              className="w-full aspect-video object-contain bg-black transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
          )}
        </div>
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-lg font-bold mb-3 text-gray-800">{title}</h3>
          <div className="text-gray-600 text-sm">{description}</div>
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
                  className={`relative z-10 px-2 py-0 sm:px-3 sm:py-1 text-[9px] sm:text-xs rounded-full transition-colors duration-300 border whitespace-nowrap
                  ${
                    activeTab === tab
                      ? "bg-red-500 text-white border-transparent"
                      : "bg-white text-black border-gray-300 hover:bg-gray-100"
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
              {/* 1. Start From Zero */}
              <AnimatedSection>
                <SectionHeading
                  title="① Start From Zero: What is Japanese Language?"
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

              {/* 2. Step 1: Alphabets */}
              <AnimatedSection>
                <SectionHeading
                  title="② Step 1: Learn Japanese Alphabets (Scripts)"
                  center
                  className="mb-8"
                />
                <SectionCard>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold mb-4 flex items-center gap-2">
                        📌 What you should learn first:
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" />
                          Hiragana (46 characters)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" />
                          Katakana (46 characters)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" />
                          Pronunciation rules
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="text-green-500" />
                          Basic sounds (あ, い, う, え, お)
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold mb-4 flex items-center gap-2">
                        📚 Recommended Resources:
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>✅ Book: Genki I, Minna no Nihongo I</li>
                        <li>✅ Website: Nihongo Journey / Tofugu</li>
                        <li>✅ Apps: Duolingo / Busuu / Bunpo</li>
                        <li>✅ Practice: Daily writing & reading</li>
                      </ul>
                    </div>
                  </div>
                  <p className="mt-6 text-center text-xs sm:text-sm font-semibold bg-gray-100 p-2 sm:p-3 rounded-md">
                    🎯 Target Time: 2–3 weeks
                  </p>
                </SectionCard>
              </AnimatedSection>

              {/* Books for Beginners: improved mobile typography */}
              <div className="mt-2 sm:mt-4">
                <SectionHeading
                  title="Books for Beginners"
                  subtitle="Open the books and study — recommended order"
                  center
                  underline={true}
                  className="mb-0 sm:mb-4"
                />

                <p className="mx-auto max-w-2xl px-4 mt-3 text-justify text-sm sm:text-lg leading-7 text-gray-800 select-none">
                  These books are arranged to guide a new learner step-by-step.
                  Read slowly, do the exercises, and review the scripts
                  (Hiragana, Katakana) before moving to grammar sections. Treat
                  each chapter like a short lesson from a beginner's textbook.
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
                        Japanese From Zero! 1 is a beginner-friendly textbook
                        that introduces Japanese step by step, covering
                        hiragana, essential grammar, and 800+ core vocabulary
                        words.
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
                        Minna no Nihongo is a widely used, comprehensive
                        textbook series for learning Japanese, ideal for
                        structured classroom learning and disciplined
                        self-study.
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

              {/* 3. Step 2: Grammar & Words */}
              <AnimatedSection>
                <SectionHeading
                  title="③ Step 2: Basic Japanese Grammar & Words"
                  center
                  className="mb-8"
                />
                <SectionCard>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold mb-4">
                        📌 Learn:
                      </h3>
                      <ul className="space-y-3 text-sm text-gray-800">
                        <li>
                          <p className="font-semibold text-sm">
                            Basic greetings
                          </p>
                          <p className="text-gray-600 text-sm ml-4">
                            こんにちは (Konnichiwa – Hello)
                            <br />
                            ありがとう (Arigatō – Thank you)
                            <br />
                            さようなら (Sayōnara – Goodbye)
                            <br />
                            おはよう (Ohayō – Good morning)
                            <br />
                          </p>
                        </li>
                        <li>
                          <p className="font-semibold text-sm">
                            Sentence structure
                          </p>
                          <p className="text-gray-600 text-sm ml-4">
                            Japanese order: Subject → Object → Verb
                          </p>
                        </li>
                        <li>
                          <p className="font-semibold text-sm">
                            Particles: は, が, を, に, で
                          </p>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold mb-4 flex items-center gap-2">
                        <BookOpen className="text-blue-500" /> Recommended
                        Books:
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-800">
                        <li>📘 Genki I (Best for beginners)</li>
                        <li>📘 Genki II (Advanced)</li>
                        <li>📘 Minna no Nihongo I</li>
                        <li>📘 Minna no Nihongo II</li>
                        <li>📘 Japanese from zero</li>
                      </ul>
                    </div>
                  </div>
                  <p className="mt-6 text-center text-xs sm:text-sm font-semibold bg-gray-100 p-2 sm:p-3 rounded-md">
                    🎯 Target Time: 1–2 months
                  </p>
                </SectionCard>
              </AnimatedSection>

              {/* 4. Step 3: JLPT Journey */}
              <AnimatedSection>
                <div className="max-w-7xl mx-auto">
                  <SectionHeading
                    title="JLPT - Levels"
                    subtitle="The Japanese Language Proficiency Test has five levels, with N5 being the easiest and N1 the most difficult."
                    center
                    underline={false}
                    className="mb-12"
                  />
                  {/* 3D Wrapper for JLPT Content */}
                  <div className="jlpt-3d-wrapper">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="bg-white shadow-md rounded-xl overflow-hidden mb-12"
                    >
                      <img
                        src="https://www.jlpt.jp/e/about/img/levelsummary_h1.gif"
                        alt="N1-N5: Summary of Linguistic Competence"
                        className="w-full max-w-full h-auto"
                      />
                      <img
                        src="https://www.jlpt.jp/e/about/img/levelsummary_lvlbar.gif"
                        width="665"
                        height="52"
                        alt="N1 difficult ←→ easy N5"
                        className="w-full max-w-full h-auto"
                      />
                      <div className="p-6">
                        <p className="mx-auto max-w-2xl px-4 mt-3 text-justify text-sm sm:text-lg leading-7 text-gray-900">
                          N4 and N5 measure the level of understanding of basic
                          Japanese mainly learned in class. N1 and N2 measure
                          the level of understanding of Japanese used in a broad
                          range of scenes in actual everyday life. N3 is a
                          bridging level between N1/N2 and N4/N5.
                        </p>
                        <p className="mx-auto max-w-2xl px-4 mt-3 text-justify text-sm sm:text-lg leading-7 text-gray-900">
                          Linguistic competence required for the JLPT is
                          expressed in terms of language activities, such as
                          Reading and Listening, as shown in the table below.
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
                <SectionHeading
                  title="④ Step 3: Start JLPT Journey (Beginner Levels)"
                  subtitle="Now you are ready for JLPT 👇"
                  center
                  className="mb-8"
                />
                <div className="space-y-8">
                  <SectionCard className="border-l-4 border-green-500">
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
                        <CheckCircle className="text-green-500" size={20} /> 800
                        vocabulary words
                      </li>
                    </ul>
                    <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-green-50 p-2 sm:p-3 rounded-md">
                      🎯 Goal: Understand basic Japanese sentences.
                    </p>
                  </SectionCard>
                  <SectionCard className="border-l-4 border-yellow-500">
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
              </AnimatedSection>

              {/* 5. Step 4: Intermediate */}
              <AnimatedSection>
                <SectionHeading
                  title="⑤ Step 4: Intermediate Japanese"
                  center
                  className="mb-8"
                />
                <SectionCard className="border-l-4 border-orange-500">
                  <h3 className="text-lg sm:text-xl font-bold text-orange-700 mb-4">
                    🟠 JLPT N3 — Intermediate Level
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="text-orange-500" size={20} />{" "}
                      Complex grammar
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="text-orange-500" size={20} /> News
                      & conversations
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="text-orange-500" size={20} /> 600+
                      Kanji
                    </li>
                  </ul>
                  <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-orange-50 p-2 sm:p-3 rounded-md">
                    🎯 Goal: Communicate comfortably in daily life.
                  </p>
                </SectionCard>
              </AnimatedSection>

              {/* 6. Step 5: Advanced */}
              <AnimatedSection>
                <SectionHeading
                  title="⑥ Step 5: Advanced Japanese"
                  center
                  className="mb-8"
                />
                <div className="space-y-8">
                  <SectionCard className="border-l-4 border-red-500">
                    <h3 className="text-lg sm:text-xl font-bold text-red-700 mb-4">
                      🔴 JLPT N2 — Advanced Level
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="text-red-500" size={20} />{" "}
                        Business Japanese
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="text-red-500" size={20} />{" "}
                        Formal conversations
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="text-red-500" size={20} /> 1000+
                        Kanji
                      </li>
                    </ul>
                    <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-red-50 p-2 sm:p-3 rounded-md">
                      🎯 Goal: Work in Japanese companies.
                    </p>
                  </SectionCard>
                  <SectionCard className="border-l-4 !border-blue-800">
                    <h3 className="text-lg sm:text-xl font-bold text-blue-800 mb-4">
                      🔵 JLPT N1 — Master Level
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-3 text-sm text-gray-700">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="text-blue-500" size={20} />{" "}
                        Native-level Japanese
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="text-blue-500" size={20} />{" "}
                        Academic & professional language
                      </li>
                    </ul>
                    <p className="mt-4 text-center text-xs sm:text-sm font-semibold bg-blue-50 p-2 sm:p-3 rounded-md">
                      🎯 Goal: Fluent Japanese understanding.
                    </p>
                  </SectionCard>
                </div>
              </AnimatedSection>

              {/* 7. Roadmap */}
              <AnimatedSection>
                <SectionHeading
                  title="⑦ Recommended Learning Path (Simple Roadmap)"
                  center
                  className="mb-8"
                />
                <SectionCard className="bg-gradient-to-r from-blue-50 to-purple-50">
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 text-center">
                    🚀 Beginner Roadmap
                  </h3>
                  <ol className="flex flex-col sm:flex-row justify-center items-center sm:space-x-4 space-y-2 sm:space-y-0 text-center">
                    <li className="font-semibold text-sm sm:text-base">
                      ① Hiragana + Katakana
                    </li>
                    <li className="text-gray-400 hidden sm:block">→</li>
                    <li className="font-semibold text-sm sm:text-base">
                      ② Basic grammar + vocab
                    </li>
                    <li className="text-gray-400 hidden sm:block">→</li>
                    <li className="font-semibold text-sm sm:text-base">
                      ③ Genki / Minna no Nihongo
                    </li>
                    <li className="text-gray-400 hidden sm:block">→</li>
                    <li className="font-semibold text-sm sm:text-base">
                      ④ JLPT N5 → N4 → N3 → N2 → N1
                    </li>
                  </ol>
                </SectionCard>
              </AnimatedSection>

              {/* 8. Resources */}
              <AnimatedSection>
                <SectionHeading
                  title="⑧ Books & Resources Section"
                  center
                  className="mb-8"
                />
                <SectionCard>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                      <h3 className="text-base sm:text-lg font-bold flex items-center gap-2">
                        <BookOpen className="text-green-600" /> Best Books
                      </h3>
                      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        <li>
                          Genki I & II{" "}
                          <Star size={16} className="inline text-yellow-500" />
                        </li>
                        <li>Minna no Nihongo I & II</li>
                        <li>Try! JLPT Series (N5–N1)</li>
                        <li>Shin Kanzen Master Series (N3–N1)</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-base sm:text-lg font-bold flex items-center gap-2">
                        <Zap className="text-blue-600" /> Apps
                      </h3>
                      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        <li>Busuu</li>
                        <li>Duolingo</li>
                        <li>Lingodeer</li>
                        <li>Anki (flashcards)</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-base sm:text-lg font-bold flex items-center gap-2">
                        <Film className="text-red-600" /> Listening
                      </h3>
                      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        <li>JapanesePod101</li>
                        <li>Anime + Subtitles</li>
                        <li>NHK News Web Easy</li>
                        <li>YouTube Japanese lessons</li>
                      </ul>
                    </div>
                  </div>
                </SectionCard>
              </AnimatedSection>

              {/* 9. Motivation */}
              <AnimatedSection>
                <SectionHeading
                  title="⑨ Motivation Section"
                  subtitle="Very Important for Beginners"
                  center
                  className="mb-8"
                />
                <SectionCard className="bg-purple-100 border-purple-300">
                  <h3 className="text-base sm:text-lg font-bold text-purple-800 mb-4 text-center">
                    💡 Why Learn Japanese?
                  </h3>
                  <div className="flex flex-wrap justify-center gap-4 text-center">
                    <p className="bg-white rounded-full px-3 py-1 shadow text-xs">
                      Career opportunities 💼
                    </p>
                    <p className="bg-white rounded-full px-3 py-1 shadow text-xs">
                      Work in Japan 🇯🇵
                    </p>
                    <p className="bg-white rounded-full px-3 py-1 shadow text-xs">
                      Global tech companies
                    </p>
                    <p className="bg-white rounded-full px-3 py-1 shadow text-xs">
                      Anime & Manga
                    </p>
                  </div>
                </SectionCard>
              </AnimatedSection>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 select-none">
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
                    Visit the official JLPT website for test dates and sample
                    questions.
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

      {/* Fuji School of Japanese Language Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="py-20 sm:py-24 bg-gradient-to-b from-gray-900 to-black text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center md:text-left md:flex md:items-center md:justify-between mb-12">
            <div className="max-w-3xl">
              <h2 className="text-xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-teal-500 whitespace-nowrap">
                Fuji School of Japanese Language
              </h2>
              <p className="mt-3 text-base text-gray-400">
                Join Today for JLPT Courses, Study Materials, and Online
                Classes.
                <br />
                <span className="font-semibold">📞 WhatsApp:</span> +91
                9911312608
              </p>
            </div>
            <motion.div
              className="mt-6 md:mt-0 flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                asChild
                className="bg-gradient-to-r from-green-400 to-teal-500 hover:from-green-500 hover:to-teal-600 text-white px-8 py-3 rounded-lg shadow-lg text-base font-semibold"
              >
                <a
                  href="https://wa.me/919911312608"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact Now
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                image: "Vanshika_Sensei_N5_Course_Promotion.mp4",
                title: "Master Japanese! 🚀",
                description: (
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>JLPT N5-N1 Courses + Materials 📚</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Expert Guidance & EMI Options</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Start Your Journey Today! ✨</span>
                    </li>
                  </ul>
                ),
              },
              {
                image: "Vanshika_Sensei_Japan_Obsession.mp4",
                title: "Learn with Fuji School! ✨",
                description: (
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Comprehensive N5-N1 Training ✅</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Interactive Online/Offline Classes</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Mock Tests & EMI Available</span>
                    </li>
                  </ul>
                ),
              },
              {
                image: "Vanshika_Sensei_Course_Promotion.jpg",
                title: "Unlock Your Skills 🔓",
                description: (
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>High-Quality Materials</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Flexible Online Classes</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Expert-Led Training 🚀</span>
                    </li>
                  </ul>
                ),
              },
            ].map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="h-full"
              >
                <MonetizationCardComponent {...card} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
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
