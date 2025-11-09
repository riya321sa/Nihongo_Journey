import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ArrowLeft,
  X,
  CheckCircle,
  PlayCircle,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { useAuthModal } from "../contexts/AuthModalContext";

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
        title: "Lesson 1. The Hiragana Vowels",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1TITM46Cx5TZ4pDoKifjKGg7WINWyJNcP/preview",
      },
      {
        title: "Lesson 2. The Hiragana K Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1Qmvhp2T7Yi9GpMbehGKK_SD1QGDSdrfL/preview",
      },
      {
        title: "Lesson 3. The Hiragana S Column",
        duration: "9 min",
        url: "https://drive.google.com/file/d/1QkhdBWnvFSP76-G1mv4AG0qHZZjjSk9X/preview",
      },
      {
        title: "Lesson 4. The Hiragana T Column",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1CnDuehu7X_quQ5VVXeCCblI8-86vmTD6/preview",
      },
      {
        title: "Lesson 5. The Hiragana N Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1S38WgZ0XLVppxBlsG3J17hTAb0zg8g0n/preview",
      },
      {
        title: "Lesson 6. The Hiragana H Column",
        duration: "8 min",
        url: "https://drive.google.com/file/d/1tIyGvKWyoFO4XDE59lE4o2r4_Flzxf-i/preview",
      },
      {
        title: "Lesson 7. The Hiragana M Column",
        duration: "10 min",
        url: "https://drive.google.com/file/d/1zD_6wU_fnZ6gw_45n2C_vp2Br3hXtJZ7/preview",
      },
      {
        title: "Lesson 8. The Hiragana R Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1wRA8rjDKlwJCvNGNv4gCQovLhW9qNbAw/preview",
      },
      {
        title: "Lesson 9. The Hiragana Y Column and Digraphs",
        duration: "9 min",
        url: "https://drive.google.com/file/d/13AIqARHkN0JsqlXfM5j4_ML7bGIEcvm7/preview",
      },
      {
        title: "Lesson 10. The Hiragana W Column`Plus N`",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1zaze9H7hSvFfoeYy8hOGNg9j-1Pi2YSN/preview",
      },
      {
        title: "Lesson 11. The Katakana Vowels",
        duration: "11 min",
        url: "https://drive.google.com/file/d/1vaUn1Mgt6dsULPoPZsklxucsFBfGhCWU/preview",
      },
      {
        title: "Lesson 12. The Katakana K Column",
        duration: "8 min",
        url: "https://drive.google.com/file/d/15tK72Oie0CPFJZBdNGTlWx9smVZrhR-1/preview",
      },
      {
        title: "Lesson 13. The Katakana S Column",
        duration: "10 min",
        url: "https://drive.google.com/file/d/1pc5It7abbr1et7Lm9LwFXIF2oBH6y5mn/preview",
      },
      {
        title: "Lesson 14. The Katakana T Column",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1zBC3Tt0uC4rd-RZS2AryiK9WYoMDXXJy/preview",
      },
      {
        title: "Lesson 15. The Katakana N Column",
        duration: "9 min",
        url: "https://drive.google.com/file/d/1x8CdHOGMLm8gkLkHmtlN2gDG9dnx_FOR/preview",
      },
      {
        title: "Lesson 16. The Katakana H Column",
        duration: "6 min",
        url: "https://drive.google.com/file/d/14oQl4JtgSlYMqSnAy1okFBykF4TRhAhd/preview",
      },
      {
        title: "Lesson 17. The Katakana M Column",
        duration: "11 min",
        url: "https://drive.google.com/file/d/1q9QwDI7UMErECq-z24BhMlMzkkMcUHeV/preview",
      },
      {
        title: "Lesson 18. The Katakana R Column",
        duration: "8 min",
        url: "https://drive.google.com/file/d/1R0cIQlJ2b8lWDHysAif3N-WskKBye-k3/preview",
      },
      {
        title: "Lesson 19. The Katakana Y Column",
        duration: "10 min",
        url: "https://drive.google.com/file/d/1LaqTvQSL7La9eEeuM0rq9Oh6OuGhN9Tc/preview",
      },
      {
        title: "Lesson 20. The Katakana W Column Plus N",
        duration: "7 min",
        url: "https://drive.google.com/file/d/12ttChqg4h9TqyggcfF5WYHwsWMY9i62L/preview",
      },
    ],
  },
  {
    title: "Section 3: Ultimate Japanese Pronunciation Guide",
    lessons: [
      {
        title: "Lesson 1. Introduction to Perfect Japanese Pronunciation",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1xZsC6TT3OhJ2i4E3RMRNqe24tDsRYePh/preview",
      },
      {
        title: "Lesson 2. Top 5 Japanese Pronunciation Mistakes to Avoid",
        duration: "7 min",
        url: "https://drive.google.com/file/d/14IJFmRbtK2_cCDtcG4ZMfGf4V0f0wBnp/preview",
      },
      {
        title: "Lesson 3. Perfect Pronunciation of The 5 Japanese Vowels",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1wHN-5RbMtlJTJBAZtgafaiJwTOXWoyjb/preview",
      },
      {
        title:
          "Lesson 4. Perfect Pronunciation of Japanese Consonants – Group 1",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1Ch-kXqFxyQloCzSxb2osEffqKIGUcNhO/preview",
      },
      {
        title:
          "Lesson 5. Perfect Pronunciation of Japanese Consonants – Group 2",
        duration: "5 min",
        url: "https://drive.google.com/file/d/13LVvXZLn3jLjUCyqO2I6kb73Q3uEt7BT/preview",
      },
      {
        title:
          "Lesson 6. Marking the Change in Japanese Pronunciation with Diacritics",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1Z1JNNjChGS0hTlhUQHZkE_iUcRKRfDXi/preview",
      },
      {
        title: "Lesson 7. Combining Sounds in Japanese with the Y Group",
        duration: "3 min",
        url: "https://drive.google.com/file/d/190hgmjDUj-E4hBPdoqgctOZdcrdfNVFq/preview",
      },
      {
        title: "Lesson 8. The Secret to Mastering the Japanese Long Vowel",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1bXa2KEaerW63sPAZ8If0QyL2moml39ac/preview",
      },
      {
        title:
          "Lesson 9. Mastering the Small, Silent Tsu in Japanese Pronunciation",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1mzxBQHw4VL9zoslIthg9Gn8eJl2wgmm1/preview",
      },
      {
        title: "Lesson 10. Perfecting Pitch Accent in Japanese",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1LfHth4w_ONF6jsywuAYBZoLYNcae_D8u/preview",
      },
    ],
  },
  {
    title: "Section 4: Basic Japanese",
    lessons: [
      {
        title: "Lesson 1. Self Introductions",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1OFjR_v_KFnb1Lg8SKHdaCUU6O9oWPNlR/preview",
      },
      {
        title: "Lesson 2. Basic Greetings",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1s9yDnHFrVSzoTroQlyH6U015h0EfjPbN/preview",
      },
      {
        title: "Lesson 3. Basic Greetings 2",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1vr3YtpZAMSRPvOKDbN3lRR-r76zFdsfj/preview",
      },
      {
        title: "Lesson 4. Japanese Manners (1)",
        duration: "7 min",
        url: "https://drive.google.com/file/d/193AHQKb23KLn834y-OCWquu7M1DRKlLC/preview",
      },
      {
        title: "Lesson 5. Japanese Manners (2)",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1LG2ZiHfZBSH947EfI7HmQe3pWxNtkKED/preview",
      },
      {
        title: "Lesson 6. 3 Useful Classroom Expressions",
        duration: "3 min",
        url: "https://drive.google.com/file/d/1BAvnLIkQOiK8Jmw_tx8DyLpEPLUVE3v-/preview",
      },
      {
        title: "Lesson 7. 3 Mistakes You Can Easily Avoid",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1-oxAKoa51SrdcY8ARSoufRY_RNTdTbje/preview",
      },
      {
        title: "Lesson 8. Hiroko's Top 3 Casual Japanese Expressions",
        duration: "5 min",
        url: "https://drive.google.com/file/d/16wkOmSwQ4Zc3bdPPRygbimRjcGsZbxfY/preview",
      },
      {
        title: "Lesson 9. Numbers 1-10",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1_V65NkSPY1i_CIpOSrdBvaFO_rbA5E22/preview",
      },
      {
        title: "Lesson 10. Numbers 11-19",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1a90tUgWBiwqHY5-hEILbcL-euA7pdMt8/preview",
      },
      {
        title: "Lesson 11. Numbers 20-100",
        duration: "6 min",
        url: "https://drive.google.com/file/d/13cxhvJ-jTXsKe-fbUaBEG2eVcbeB7yHG/preview",
      },
      {
        title: "Lesson 12. Numbers 200-1000",
        duration: "5 min",
        url: "https://drive.google.com/file/d/14lHurFvekwwHjqxxzZp-OwkSvsfFKw2Y/preview",
      },
      {
        title: "Lesson 13. Numbers 1001-10000",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1k9KGsP9hgnX7AIGFqdo0ATYU_Rl_wbRC/preview",
      },
      {
        title: "Lesson 14. General Counters",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1s2SKsL5GP1arpITVa6CXJY_AAqHhSgPH/preview",
      },
      {
        title: "Lesson 15. Counters 2",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1BfKayYUxc00OBFHgSjGU-_zEUje9qzLa/preview",
      },
      {
        title: "Lesson 16. How to Tell Time",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1r2rBvGrb22G39Y5WCSGlRbHDFirjvgk1/preview",
      },
      {
        title: "Lesson 17. How to Say the Months and Days",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1nJjiN9szIc5tikv9TfnwO7CMK3am3VPx/preview",
      },
      {
        title: "Lesson 18. Basic Sentence Patterns",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1ZElzYL9rO43banwoPEcRtXlTgCKJaJEM/preview",
      },
      {
        title: "Lesson 19. Basic Sentence Patterns 2 - What's this?",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1FCdT0TVDtOqhZjOeHfdNn6l8f_u5NnAn/preview",
      },
      {
        title:
          "Lesson 20. Useful Expressions 1: How to Ask the Price of Something",
        duration: "5 min",
        url: "https://drive.google.com/file/d/19pzg-6xh-iYygi04tgVTzXKSCgO4VOqa/preview",
      },
      {
        title: "Lesson 21. Useful Expressions 2: How to Ask Where Something is",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1xOw3mB-yHuWKkzwuPRIxE3NfgoqkhiU8/preview",
      },
      {
        title:
          "Lesson 22. Useful Expressions 3: How to Ask When Something Takes Place",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1MJtW8_XqANGOwrWrgJvxS9fPh9sAN43j/preview",
      },
      {
        title:
          "Lesson 23. Useful Expressions 4: How to Ask if Something Exists",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1rp6BBsUTbuyRLWahWGoOEJgMo3EQCiOh/preview",
      },
      {
        title: "Lesson 24. How To Ask If Someone Is There",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1EBRtZ3ip5REBYCHeqJcQhW1wWDbrp2Ry/preview",
      },
      {
        title: "Lesson 25. Basic Japanese Course Review",
        duration: "7 min",
        url: "https://drive.google.com/file/d/13xhJ4lzKvuzTQ3IH-yO2LVvkuNAkNldI/preview",
      },
    ],
  },
  {
    title: "Section 5: Japanese Listening Comprehension for Absolute Beginners",
    lessons: [
      {
        title: "Lesson 1. At a Japanese Bookstore",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1wdKWA6D7xHEJ5IS2ZeTvP9jkO_1gWgUk/preview",
      },
      {
        title: "Lesson 2. At a Japanese Restaurant",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1xDumwdvYhHkGZFGSwZ8ugVnqNt74whjS/preview",
      },
      {
        title: "Lesson 3. Calling the Japanese Doctor's Office",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1CEdIlZwPGgqHckcEB_zq_-DRQWGRpsqA/preview",
      },
      {
        title: "Lesson 4. Reading a Japanese Journal",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1hxPP-cISxU9fOUzLecOh86sVqIZmdPkG/preview",
      },
      {
        title: "Lesson 5. Looking At a Photograph from Japan",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1KmfdPPLFGCKuxWBP28YWHDEmnEA-c2IO/preview",
      },
      {
        title: "Lesson 6. Seeing a Movie in Japan",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1zlU6ridNaS7p3pDegua59j8tjQzogIpi/preview",
      },
      {
        title: "Lesson 7. Shopping for a Shirt in Japan",
        duration: "4 min",
        url: "https://drive.google.com/file/d/13t3OHY3_37nuq-uPR-mwLQZmLrJRb-Ds/preview",
      },
      {
        title: "Lesson 8. Ordering a Burger in Japanese",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1TlGl7bXrBOp-6FSfkDDc1dEWxp9ZqrP1/preview",
      },
      {
        title: "Lesson 9. Baking a Cake in Japan",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1Ejkx0jKDZ58YQTlpdjYlU8WhaL18bByj/preview",
      },
      {
        title: "Lesson 10. Making Plans for the Day in Japanese",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1yXmjv_zMX8Po3CPEkVYinRoy-lEPl8yU/preview",
      },
      {
        title: "Lesson 11. Getting Help from the Teacher in Japan",
        duration: "3 min",
        url: "https://drive.google.com/file/d/1J8E02KaJtS8ZgpP5p25XT_a0bulMSwWW/preview",
      },
      {
        title: "Lesson 12. Ordering Lunch at a Restaurant in Japan",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1io7Wie9hYoZPApjEFnsNoMKBX08IckoC/preview",
      },
      {
        title: "Lesson 13. Choosing a Place to Wait in Japan",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1K5aclHwQOdgKb75OxBsXf1owRHWTTAsg/preview",
      },
      {
        title: "Lesson 14. Talking About Vacation Plans in Japanese",
        duration: "7 min",
        url: "https://drive.google.com/file/d/14-pvJtR2UQuYD2mlhK-eNAUoddpYA259/preview",
      },
      {
        title: "Lesson 15. Talking About Breakfast in Japanese",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1n-y3HsLFB8im1_qtelJ5w0JjX85lqfis/preview",
      },
      {
        title:
          "Lesson 16. Finding What You Want at a Department Store in Japan",
        duration: "6 min",
        url: "https://drive.google.com/file/d/10f-VYR-Hs4lJoFmiH9yhs0sV0Al9JY63/preview",
      },
      {
        title: "Lesson 17. Talking About your Age in Japanese",
        duration: "5 min",
        url: "https://drive.google.com/file/d/12uY0pp64l7_Amyi0vKiyKTNLx_h2yoPu/preview",
      },
      {
        title: "Lesson 18. Shopping at a Boutique in Japan",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1cYnEemgJOlcU9zkYAFzkGJPtPZXnmDGz/preview",
      },
      {
        title: "Lesson 19. Talking About a Party in Japanese",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1Bf-01r5sc3-DiogTR7JUwti9xvVsyDac/preview",
      },
      {
        title: "Lesson 20. Arranging Furniture in a Room",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1r8jx232nFDFJ_Wd2Ot4T20IuehGP2jNV/preview",
      },
    ],
  },
  {
    title: "Section 6: Japanese Listening Comprehension for Beginners",
    lessons: [
      {
        title: "Lesson 1. At the Jewelry Store in Japan",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1emtkCJ_yx9NoV9h7f4zPaygl33LriAyo/preview",
      },
      {
        title: "Lesson 2. Rearranging the Office in Japan",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1DYIsTclK4f1MPTtFxS1RZdt4jY-86I_A/preview",
      },
      {
        title: "Lesson 3. Getting Some Groceries in Japan",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1qkM9gfC03VBpKRb6__0T1tT8cgJFG44z/preview",
      },
      {
        title: "Lesson 4. Listening to a Japanese Forecast",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1SMUgfCqpuQI0K7j8_FmJMsv88JhA5Btg/preview",
      },
      {
        title: "Lesson 5. Discussing a New Design in Japanese",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1LSzAEi3xbTqMns_n3a4tUCHEPjvgEUxl/preview",
      },
      {
        title: "Lesson 6. Getting Japanese Directions",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1cOMf-ipl9V7D04s0zE-uSO2WDTZJ0KNK/preview",
      },
      {
        title: "Lesson 7. Choosing a Drink in Japan",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1_Fen8Mz6YYOaiGqb9oDAO5P6hQwvX6Gu/preview",
      },
      {
        title: "Lesson 8. Shopping for a Computer in Japan",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1VU29qVHeYmt8B1pU3oTsOVfSKSvQm-eg/preview",
      },
      {
        title: "Lesson 9. Talking About Your Schedule in Japanese",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1HIhwCHh1yG5PtYPkbgcTT30rzcVtYlLc/preview",
      },
      {
        title: "Lesson 10. Ordering a Pizza in Japanese",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1zkYNyN10d5oHV6MuwT0DShoi57EsLZxg/preview",
      },
      {
        title:
          "Lesson 11. Asking about a Restaurant's Opening Hours in Japanese",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1wVxivbZLRoUV9Dghp1xZv9tYW_aRE0yg/preview",
      },
      {
        title: "Lesson 12. Choosing a Delivery Time in Japan",
        duration: "6 min",
        url: "https://drive.google.com/file/d/17NTFs5XvjYzoXHgr38OHimoYTk_YlaFh/preview",
      },
      {
        title: "Lesson 13. Talking About Medicines in Japanese",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1PX13ZAMbM6c8QTAN6Vq0M6Xe-V0JkQTE/preview",
      },
      {
        title: "Lesson 14. Talking About Your Family in Japanese",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1IFQrV5ZbyBs7PmNpIytkB6j1oOkGpkWq/preview",
      },
      {
        title: "Lesson 15. Choosing a Pair of Glasses in Japan",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1aD1qQ8zmpML7e2PPbCii7HcoQxo-8MIn/preview",
      },
      {
        title: "Lesson 16. Rescheduling a Dentist Appointment in Japan",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1PQG95oNFTShR4vf2RD3xvkOFFP3tlJJe/preview",
      },
      {
        title: "Lesson 17. Finding A Friend's Apartment in Japan",
        duration: "5 min",
        url: "https://drive.google.com/file/d/1E6myhPRi6IQ0snj7D8-hXmFtt4Osg89b/preview",
      },
      {
        title: "Lesson 18. Renting a DVD in Japan",
        duration: "7 min",
        url: "https://drive.google.com/file/d/1xesTzjVD2b-Zv8Gj7YVp670f-LNP9qIP/preview",
      },
      {
        title: "Lesson 19. What Time is it Now in Japan?",
        duration: "4 min",
        url: "https://drive.google.com/file/d/1WosP9Xt4yY_S1pJN2x6UHhQAclwPjXbK/preview",
      },
      {
        title: "Lesson 20. Choosing a Seat on a Flight in Japan",
        duration: "6 min",
        url: "https://drive.google.com/file/d/1O7oERhJOgvvzC0ndp3dSrcRpqGJUuutr/preview",
      },
    ],
  },
];

const Language = () => {
  const navigate = useNavigate();
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
  const [selectedLessonTitle, setSelectedLessonTitle] = useState<string | null>(
    null
  );
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const { openModal } = useAuthModal();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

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
            {courseSections.map((section, sectionIndex) => {
              return (
                <AccordionItem
                  value={`item-${sectionIndex}`}
                  key={sectionIndex}
                  className="border-b-0 mb-3"
                >
                  <AccordionTrigger className="bg-gray-200 hover:bg-gray-300 rounded-lg px-4 py-3 text-left text-sm md:text-base font-semibold text-gray-700 no-underline hover:no-underline focus:no-underline focus:outline-none">
                    <div className="flex items-center justify-between w-full">
                      <span>{section.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-4 px-4">
                    <div className="flex flex-col gap-2">
                      {section.lessons.map((lesson, lessonIndex) => (
                        <motion.div
                          key={lessonIndex}
                          className="rounded-md transition-all duration-200 hover:bg-gray-100 hover:scale-[1.02]"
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
              );
            })}
          </Accordion>
        </motion.div>

        <AnimatePresence>
          {selectedPdf && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999]"
              onClick={handleClosePdfModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-white rounded-xl shadow-2xl w-full h-full max-w-full md:max-w-5xl max-h-[95vh] flex flex-col relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center p-2 border-b bg-gray-50">
                  <h3 className="font-bold text-lg text-gray-800">
                    Lesson Viewer
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClosePdfModal}
                    className="rounded-full hover:bg-gray-200"
                  >
                    <X className="w-8 h-8" />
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
