import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ArrowLeft, X, CheckCircle, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";

const courseSections = [
  {
    title: "Section 1: Introduction to Japanese",
    lessons: [
      {
        title: "Lesson 1. Why Learn Japanese?",
        duration: "2 min",
        url: "https://drive.google.com/file/d/1nQ3OmSajemIz8tq84JkaJyvftSmeM-e4/preview",
      },
      {
        title: "Lesson 2. Introduction to Japanese Pronunciation",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1l4eL4I4VvsXOXd2MRTvVN6ED5JjM5GyV/preview",
      },
      {
        title: "Lesson 3. Introduction to Japanese Grammar",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1WqYXrlxtei9jUDlWnP59G9DOLX0-4clJ/preview",
      },
      {
        title: "Lesson 4. Introduction to Japanese Writing",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1dFkQPsRggsBftPfJImkF1Ahj4oj0hz68/preview",
      },
      {
        title: "Lesson 5. Basic Bootcamp",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1KcN8ihYEOg4Ta8tYAnrtFElbA5cnAeTb/preview",
      },
    ],
  },
  {
    title: "Section 2: How to Write in Japanese: Hiragana and Katakana",
    lessons: [
      {
        title: "Lesson 6. The Hiragana K Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1tq5qM0uL5bXx3BasH1zLUjaY2-vi7K7L/preview",
      },
      {
        title: "Lesson 7. The Hiragana S Column",
        duration: "9 min",
        url: "https://drive.google.com/file/d/1tq5qM0uL5bXx3BasH1zLUjaY2-vi7K7L/preview",
      },
      {
        title: "Lesson 8. The Hiragana T Column",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1tq5qM0uL5bXx3BasH1zLUjaY2-vi7K7L/preview",
      },
      {
        title: "Lesson 9. The Hiragana N Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1tq5qM0uL5bXx3BasH1zLUjaY2-vi7K7L/preview",
      },
      {
        title: "Lesson 10. The Hiragana H Column",
        duration: "8 min",
        url: "https://drive.google.com/file/d/1tq5qM0uL5bXx3BasH1zLUjaY2-vi7K7L/preview",
      },
      {
        title: "Lesson 11. The Hiragana M Column",
        duration: "10 min",
        url: "https://drive.google.com/file/d/lesson_s2_5/view?usp=drivesdk",
      },
      {
        title: "Lesson 12. The Hiragana R Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/lesson_s2_6/view?usp=drivesdk",
      },
      {
        title: "Lesson 13. The Hiragana Y Column",
        duration: "9 min",
        url: "https://drive.google.com/file/d/lesson_s2_7/view?usp=drivesdk",
      },
      {
        title: "Lesson 14. The Hiragana W Column",
        duration: "6 min",
        url: "https://drive.google.com/file/d/lesson_s2_8/view?usp=drivesdk",
      },
      {
        title: "Lesson 15. The Hiragana Vowels Column",
        duration: "11 min",
        url: "https://drive.google.com/file/d/lesson_s2_9/view?usp=drivesdk",
      },
      {
        title: "Lesson 16. The Katakana K Column",
        duration: "8 min",
        url: "https://drive.google.com/file/d/lesson_s2_10/view?usp=drivesdk",
      },
      {
        title: "Lesson 17. The Katakana S Column",
        duration: "10 min",
        url: "https://drive.google.com/file/d/lesson_s2_11/view?usp=drivesdk",
      },
      {
        title: "Lesson 18. The Katakana T Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/lesson_s2_12/view?usp=drivesdk",
      },
      {
        title: "Lesson 19. The Katakana N Column",
        duration: "9 min",
        url: "https://drive.google.com/file/d/lesson_s2_13/view?usp=drivesdk",
      },
      {
        title: "Lesson 20. The Katakana H Column",
        duration: "6 min",
        url: "https://drive.google.com/file/d/lesson_s2_14/view?usp=drivesdk",
      },
      {
        title: "Lesson 21. The Katakana M Column",
        duration: "11 min",
        url: "https://drive.google.com/file/d/lesson_s2_15/view?usp=drivesdk",
      },
      {
        title: "Lesson 22. The Katakana R Column",
        duration: "8 min",
        url: "https://drive.google.com/file/d/lesson_s2_16/view?usp=drivesdk",
      },
      {
        title: "Lesson 23. The Katakana Y Column",
        duration: "10 min",
        url: "https://drive.google.com/file/d/lesson_s2_17/view?usp=drivesdk",
      },
      {
        title: "Lesson 24. The Katakana W Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/lesson_s2_18/view?usp=drivesdk",
      },
      {
        title: "Lesson 25. The Katakana Vowels Column",
        duration: "9 min",
        url: "https://drive.google.com/file/d/lesson_s2_19/view?usp=drivesdk",
      },
    ],
  },
  {
    title: "Section 3: Ultimate Japanese Pronunciation Guide",
    lessons: Array.from({ length: 10 }, (_, i) => ({
      title: `Lesson ${i + 26}. ${
        [
          "Introduction to Perfect Japanese Pronunciation",
          "Top 5 Japanese Pronunciation Mistakes to Avoid",
          "Perfect Pronunciation of The 5 Japanese Vowels",
          "Perfect Pronunciation of Japanese Consonants – Group 1",
          "Perfect Pronunciation of Japanese Consonants – Group 2",
          "Marking the Change in Japanese Pronunciation with Diacritics",
          "Combining Sounds in Japanese with the Y Group",
          "The Secret to Mastering the Japanese Long Vowel",
          "Mastering the Small, Silent Tsu in Japanese Pronunciation",
          "Perfecting Pitch Accent in Japanese",
        ][i]
      }`,
      duration: `${Math.floor(Math.random() * 10) + 5} min`,
      url: `https://drive.google.com/file/d/PLACEHOLDER_FILE_ID_${
        i + 26
      }/preview`,
    })),
  },
  {
    title: "Section 4: Basic Japanese",
    lessons: Array.from({ length: 25 }, (_, i) => ({
      title: `Lesson ${i + 36}. ${
        [
          "Self Introductions",
          "Basic Greetings",
          "Basic Greetings 2",
          "Japanese Manners (1)",
          "Japanese Manners (2)",
          "3 Useful Classroom Expressions",
          "3 Mistakes You Can Easily Avoid",
          "Hiroko's Top 3 Casual Japanese Expressions",
          "Numbers 1-10",
          "Numbers 11-19",
          "Numbers 20-100",
          "Numbers 200-1000",
          "Numbers 1001-10000",
          "General Counters",
          "Counters 2",
          "How to Tell Time",
          "How to Say the Months and Days",
          "Basic Sentence Patterns",
          "Basic Sentence Patterns 2 - What's this?",
          "Useful Expressions 1: How to Ask the Price of Something",
          "Useful Expressions 2: How to Ask Where Something is",
          "Useful Expressions 3: How to Ask When Something Takes Place",
          "Useful Expressions 4: How to Ask if Something Exists",
          "How To Ask If Someone Is There",
          "Basic Japanese Course Review",
        ][i]
      }`,
      duration: `${Math.floor(Math.random() * 10) + 5} min`,
      url: `https://drive.google.com/file/d/PLACEHOLDER_FILE_ID_${
        i + 36
      }/preview`,
    })),
  },
  {
    title: "Section 5: Japanese Listening Comprehension for Absolute Beginners",
    lessons: Array.from({ length: 5 }, (_, i) => ({
      title: `Lesson ${i + 61}. ${
        [
          "At a Japanese Bookstore",
          "At a Japanese Restaurant",
          "Calling the Japanese Doctor's Office",
          "Reading a Japanese Journal",
          "Looking At a Photograph from Japan",
        ][i]
      }`,
      duration: `${Math.floor(Math.random() * 10) + 5} min`,
      url: `https://drive.google.com/file/d/lesson_s5_${i}/preview`,
    })),
  },
  {
    title: "Section 6: Japanese Listening Comprehension for Beginners",
    lessons: Array.from({ length: 35 }, (_, i) => ({
      title: `Lesson ${i + 66}. ${
        [
          "Seeing a Movie in Japan",
          "Shopping for a Shirt in Japan",
          "Ordering a Burger in Japanese",
          "Baking a Cake in Japan",
          "Making Plans for the Day in Japanese",
          "Getting Help from the Teacher in Japan",
          "Ordering Lunch at a Restaurant in Japan",
          "Choosing a Place to Wait in Japan",
          "Talking About Vacation Plans in Japanese",
          "Talking About Breakfast in Japanese",
          "Finding What You Want at a Department Store in Japan",
          "Talking About your Age in Japanese",
          "Shopping at a Boutique in Japan",
          "Talking About a Party in Japanese",
          "Arranging Furniture in a Room",
          "At the Jewelry Store in Japan",
          "Rearranging the Office in Japan",
          "Getting Some Groceries in Japan",
          "Listening to a Japanese Forecast",
          "Discussing a New Design in Japanese",
          "Getting Japanese Directions",
          "Choosing a Drink in Japan",
          "Shopping for a Computer in Japan",
          "Talking About Your Schedule in Japanese",
          "Ordering a Pizza in Japanese",
          "Asking about a Restaurant's Opening Hours in Japanese",
          "Choosing a Delivery Time in Japan",
          "Talking About Medicines in Japanese",
          "Talking About Your Family in Japanese",
          "Choosing a Pair of Glasses in Japan",
          "Rescheduling a Dentist Appointment in Japan",
          "Finding A Friend's Apartment in Japan",
          "Renting a DVD in Japan",
          "What Time is it Now in Japan?",
          "Choosing a Seat on a Flight in Japan",
        ][i]
      }`,
      duration: `${Math.floor(Math.random() * 10) + 5} min`,
      url: `https://drive.google.com/file/d/lesson_s6_${i}/preview`,
    })),
  },
];

const Language = () => {
  const navigate = useNavigate();
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
  const [selectedLessonTitle, setSelectedLessonTitle] = useState<string | null>(
    null
  );
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const handleLessonClick = (url: string, title: string) => {
    setSelectedPdf(url);
    setSelectedLessonTitle(title);
    if (!completedLessons.includes(title)) {
      setCompletedLessons([...completedLessons, title]);
    }
  };

  const handleClosePdfModal = () => {
    setSelectedPdf(null);
    setSelectedLessonTitle(null);
  };

  const handleContinueLearning = () => {
    for (const section of courseSections) {
      for (const lesson of section.lessons) {
        if (!completedLessons.includes(lesson.title)) {
          handleLessonClick(lesson.url, lesson.title);
          return; // Stop after finding and handling the first uncompleted lesson
        }
      }
    }
    console.log("All lessons completed!");
  };

  const totalLessons = courseSections.reduce(
    (acc, section) => acc + section.lessons.length,
    0
  );
  const progress = (completedLessons.length / totalLessons) * 100;

  // Function to extract lesson number and title
  const getLessonDisplay = (fullTitle: string | null) => {
    if (!fullTitle) return "Lesson Viewer";
    const match = fullTitle.match(/^(Lesson \d+\.)\s*(.*)$/);
    if (match) {
      const lessonNumber = match[1];
      const lessonTitle = match[2];
      return (
        <span className="text-xs md:text-sm font-medium text-gray-600">
          {lessonNumber} {lessonTitle}
        </span>
      );
    }
    return fullTitle;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-0 sm:px-4 pb-6 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="pt-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-8 mb-8 border border-gray-100">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-xl md:text-3xl font-bold text-gray-800 mb-2">
                  Japanese Language Course
                </h1>
                <p className="text-sm text-gray-500 max-w-2xl">
                  Master Japanese with our structured lesson plan, featuring 6
                  sections and 100 lessons.
                </p>
              </div>
              <div className="mt-4 md:mt-0 flex-shrink-0 flex justify-center md:block">
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white shadow-md rounded-md h-9 px-8 text-sm md:h-11 md:px-8 md:text-base"
                  onClick={handleContinueLearning}
                >
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Continue Learning
                </Button>
              </div>
            </div>
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs sm:text-sm font-medium text-gray-600">
                  Course Progress
                </span>
                <span className="text-xs sm:text-sm font-bold text-green-600">
                  {Math.round(progress)}% Complete
                </span>
              </div>
              <Progress
                value={progress}
                className="w-full h-2 [&&>div]:bg-green-500"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-t-2xl sm:rounded-2xl p-4 md:p-6 shadow-2xl border-t sm:border border-gray-100"
        >
          <div className="px-4">
            <h3 className="text-lg md:text-2xl font-bold mb-6 flex items-center text-gray-800">
              <BookOpen className="w-6 md:w-7 h-6 md:h-7 mr-3 text-green-500" />
              Course Content
            </h3>
          </div>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="w-full"
          >
            {courseSections.map((section, sectionIndex) => (
              <AccordionItem
                value={`item-${sectionIndex}`}
                key={sectionIndex}
                className="border-b-0 mb-3"
              >
                <AccordionTrigger className="bg-gray-200 hover:bg-gray-300 rounded-lg px-4 py-3 text-left text-sm md:text-base font-semibold text-gray-700 no-underline hover:no-underline focus:no-underline focus:outline-none">
                  {section.title}
                </AccordionTrigger>
                <AccordionContent className="pt-4 px-4">
                  <div className="flex flex-col gap-2">
                    {section.lessons.map((lesson, lessonIndex) => (
                      <motion.div
                        key={lessonIndex}
                        whileHover={{ x: 5, backgroundColor: "#F9FAFB" }}
                        className="rounded-md"
                      >
                        <div
                          className="flex items-center justify-between p-3 cursor-pointer"
                          onClick={() =>
                            handleLessonClick(lesson.url, lesson.title)
                          }
                        >
                          <div className="flex items-center min-w-0">
                            {completedLessons.includes(lesson.title) ? (
                              <CheckCircle className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
                            ) : (
                              <PlayCircle className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" />
                            )}
                            <span className="font-medium text-gray-800 text-xs sm:text-sm pr-2">
                              {lesson.title}
                            </span>
                          </div>
                          <div className="flex items-center flex-shrink-0">
                            <span className="text-xs text-gray-500 mr-3 hidden sm:inline">
                              {lesson.duration}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs p-1 sm:p-2 h-auto"
                            >
                              Start
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <AnimatePresence>
          {selectedPdf && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999] p-4"
              onClick={handleClosePdfModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-white rounded-xl shadow-2xl w-full h-full max-w-5xl max-h-[95vh] flex flex-col relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center p-4 border-b bg-gray-50">
                  <h3 className="font-bold text-lg text-gray-800">
                    Lesson Viewer
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClosePdfModal}
                    className="rounded-full hover:bg-gray-200"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <div className="flex-1 w-full h-full bg-gray-100">
                  <iframe
                    src={selectedPdf}
                    className="w-full h-full border-0"
                    title="PDF Viewer"
                    sandbox="allow-scripts allow-same-origin"
                  ></iframe>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Language;
