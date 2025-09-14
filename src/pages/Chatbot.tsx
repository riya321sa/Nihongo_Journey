import { useState, useEffect, useRef } from "react";
import { X, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Links object (moved outside component to prevent re-creation on every render)
const links = {
  main: {
    home: { path: "/", name: "Home" },
    learn: { path: "/learn", name: "Learn Japanese" },
    travel: { path: "/travel", name: "Travel Guide" },
    places: { path: "/places", name: "Famous Places" },
    areas: { path: "/areas", name: "Japan Areas" },
    contact: { path: "/contact", name: "Contact Us" },
  },
  courses: {
    n1: {
      url: "https://drive.google.com/file/d/1Xhu7BJV7Iur5MFTCR7icvQnQRzaY2NQ_/view?usp=sharing",
      name: "(Super Advanced) N1 Course",
    },
    n2: {
      url: "https://drive.google.com/file/d/1Xq3abGiV4yR0ZMk6pII1UN_46xxQbPAJ/view?usp=drive_link",
      name: "(Advanced) N2 Course",
    },
    n3: {
      url: "https://drive.google.com/file/d/1ZpJrnG593XgiUcqtu7VMwWgZAtybzlOQ/view?usp=sharing",
      name: "(Intermediate) N3 Course",
    },
    n4: {
      url: "https://drive.google.com/file/d/1UJYOGGcGOTv8_N7Slk0D8EEfW94Vf5dw/view?usp=drivesdk",
      name: "(Basic) N4 Course",
    },
    n5: {
      url: "https://drive.google.com/file/d/1VKWTSLRO441fbNuicU8OkVYoU_htGBYZ/view?usp=drivesdk",
      name: "(Most Basic) N5 Course",
    },
    beginner: {
      url: "https://drive.google.com/file/d/1VNqheM7AI1TYL-Mow3mCHcCXPL_mk-nw/view?usp=sharing",
      name: "Beginner Course",
    },
    absoluteBeginner: {
      url: "https://drive.google.com/file/d/1V5VB6F2aSNmrpXw2_9P-9xnoFyLswH-e/view?usp=drivesdk",
      name: "Absolute Beginner Course",
    },
    alphabets: {
      url: "https://drive.google.com/file/d/1_FgeXtrY8S-JRY7rhC3uIxyKxQGHYeVK/view?usp=sharing",
      name: "Japanese Alphabets",
    },
  },
  destinations: {
    tokyo: { url: "https://www.japan-guide.com/e/e2164.html", name: "Tokyo" },
    osaka: { url: "https://www.japan-guide.com/e/e2157.html", name: "Osaka" },
    kyoto: { url: "https://www.japan-guide.com/e/e2158.html", name: "Kyoto" },
    yokohama: {
      url: "https://www.japan-guide.com/e/e2156.html",
      name: "Yokohama",
    },
    saitama: { url: "https://en.japantravel.com/saitama", name: "Saitama" },
    hiroshima: {
      url: "https://www.japan-guide.com/e/e2160.html",
      name: "Hiroshima",
    },
    sendai: { url: "https://www.japan-guide.com/e/e5150.html", name: "Sendai" },
    sapporo: {
      url: "https://www.japan-guide.com/e/e2163.html",
      name: "Sapporo",
    },
    nagasaki: {
      url: "https://www.japan-guide.com/e/e2162.html",
      name: "Nagasaki",
    },
    nara: { url: "https://www.japan-guide.com/e/e2165.html", name: "Nara" },
  },
  interests: {
    accommodation: {
      url: "https://www.japan-guide.com/e/e2025.html",
      name: "Accommodation",
    },
    food: {
      url: "https://www.worldtravelguide.net/guides/asia/japan/food-and-drink/",
      name: "Food and Drink",
    },
    thingsToDo: {
      url: "https://traveltriangle.com/blog/things-to-do-in-japan/",
      name: "Things to Do",
    },
    culture: {
      url: "https://www.insidejapantours.com/japanese-culture/",
      name: "Culture",
    },
  },
  connect: {
    contact: { path: "/contact", name: "Contact Us" },
    whatsapp1: {
      url: "https://chat.whatsapp.com/JXg1NAqgCKe6QPlr7K5xEq",
      name: "India-Japan WhatsApp Group 1",
    },
    whatsapp2: {
      url: "https://chat.whatsapp.com/JZu3yXhmwqMCoFxc9XZvKM",
      name: "India-Japan WhatsApp Group 2",
    },
    portfolio: {
      url: "https://raj-soni-portfolio-site.netlify.app",
      name: "Raj Soni's Portfolio Site",
    },
    embassy: {
      url: "https://twitter.com/IndianEmbTokyo",
      name: "Embassy of India in Japan",
    },
    facebook: {
      url: "https://m.facebook.com/profile.php/?id=100041870123408&name=xhp_nt__fb__action__open_user",
      name: "Facebook",
    },
    instagram: {
      url: "https://www.instagram.com/lucky_sonicosmos/",
      name: "Instagram",
    },
    twitter: { url: "https://twitter.com/LuckySonicosmos", name: "Twitter" },
    linkedin: {
      url: "https://www.linkedin.com/in/raj-anand-soni-037541212",
      name: "LinkedIn",
    },
    youtube: { url: "https://www.youtube.com/", name: "YouTube" },
  },
};

interface Message {
  id: number;
  sender: "user" | "bot";
  content: React.ReactNode;
}

const TypingIndicator = () => (
  <div className="flex items-center space-x-1.5">
    <motion.div
      className="h-2 w-2 bg-current rounded-full"
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0,
      }}
    />
    <motion.div
      className="h-2 w-2 bg-current rounded-full"
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.2,
      }}
    />
    <motion.div
      className="h-2 w-2 bg-current rounded-full"
      animate={{ y: [0, -5, 0] }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.4,
      }}
    />
  </div>
);

let nextId = 1;

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      sender: "bot",
      content:
        "Konnichiwa (Hello), I'm your friendly chatbot for Nihongo Journey. Welcome!",
    },
  ]);
  const [input, setInput] = useState("");
  const [currentTopic, setCurrentTopic] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [needsClarification, setNeedsClarification] = useState(false);
  const [hasWelcomed, setHasWelcomed] = useState(false);
  const chatbotRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getDefaultFallbackResponse = () => (
    <span>
      I'm sorry, I couldn't find an answer for that. However, you might be
      interested in our JLPT learning materials:
      <br />
      <a
        href={links.courses.n5.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline"
      >
        {links.courses.n5.name}
      </a>
      <br />
      <a
        href={links.courses.n4.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline"
      >
        {links.courses.n4.name}
      </a>
      <br />
      <a
        href={links.courses.n3.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline"
      >
        {links.courses.n3.name}
      </a>
      <br />
      <a
        href={links.courses.n2.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline"
      >
        {links.courses.n2.name}
      </a>
      <br />
      <a
        href={links.courses.n1.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline"
      >
        {links.courses.n1.name}
      </a>
    </span>
  );

  // Function to fetch AI response from Netlify function
  const getAIResponse = async (message) => {
    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      if (!data.response || data.response.trim() === "") {
        return null;
      }
      return data.response;
    } catch (error) {
      console.error("AI Error:", error.message);
      return null;
    }
  };

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages]);

  // Close chatbot when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Handle chatbot toggle
  const handleClick = () => {
    if (!isOpen && !hasWelcomed) {
      setHasWelcomed(true);
      const welcomeMessages: Message[] = [
        {
          id: nextId++,
          sender: "bot",
          content: "To get started, may I know your name please?",
        },
      ];
      setMessages((prev) => [...prev, ...welcomeMessages]);
    }
    setIsOpen(!isOpen);
  };

  // Handle sending messages
  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input;
    setInput("");

    const userMessage: Message = {
      id: nextId++,
      sender: "user",
      content: text,
    };
    const botMessageId = nextId++;
    const botTypingMessage: Message = {
      id: botMessageId,
      sender: "bot",
      content: <TypingIndicator />,
    };

    setMessages((prev) => [...prev, userMessage, botTypingMessage]);

    // Promise to get the bot's response
    const responsePromise = (async () => {
      if (!userName) {
        const lowerCaseInput = text.toLowerCase();
        const isUnwilling =
          /(no|nope|nah|why|don't want|not telling|anonymous|skip|private|personal|i'd rather not|no thanks|just continue)/i.test(
            lowerCaseInput
          );

        if (isUnwilling) {
          setUserName("Friend"); // Set a generic name to proceed
          return (
            <span>
              Okay, no problem. Please let me know how I can assist you. (Try
              "learn", "travel", or "connect"!)
            </span>
          );
        }

        const nameMatch = text.match(/(?:my name is|i am|i'm|call me)\s*(.+)/i);
        let name = nameMatch && nameMatch[1] ? nameMatch[1].trim() : text;

        // Capitalize the first letter of the name
        name = name.charAt(0).toUpperCase() + name.slice(1);

        setUserName(name);
        return (
          <span>
            Nice to meet you, {name}. Explore our{" "}
            <Link to="/" className="text-blue-500 hover:underline">
              Home
            </Link>{" "}
            page, or let me help you with learning Japanese, traveling to Japan,
            or connecting with our community. How can I assist you today? (Try
            "learn", "travel", or "connect"!)
          </span>
        );
      }

      const lowerInput = text.toLowerCase();
      let botResponse = checkSpecificResponses(lowerInput);

      if (botResponse) {
        // Specific response found, so we don't need clarification anymore.
        setNeedsClarification(false);
      } else {
        // No specific response found, try the AI.
        const aiText = await getAIResponse(
          `Nihongo Journey assistant: ${text}`
        );
        if (aiText) {
          botResponse = enhanceAIResponse(aiText, lowerInput);
          // AI was successful, so we don't need clarification.
          setNeedsClarification(false);
        } else {
          // Both specific responses and AI failed.
          if (needsClarification) {
            // We've already asked for clarification, so provide the ultimate fallback.
            botResponse = getDefaultFallbackResponse();
            setNeedsClarification(false); // Reset for the next conversation.
          } else {
            // This is the first time we've failed, ask for clarification.
            botResponse = (
              <span>
                I'm sorry, I don't have information on that yet. To help me
                understand, could you tell me if your question is about
                learning, travel, or our community?
                <br />
                <br />
                For example, you can try:
                <br />• "Tell me about JLPT N5"
                <br />• "Travel guide for Tokyo"
                <br />• "How to connect with us"
              </span>
            );
            setNeedsClarification(true);
          }
        }
      }
      return botResponse;
    })();

    // Promise for a minimum 1.5-second delay
    const delayPromise = new Promise((resolve) => setTimeout(resolve, 1500));

    // Wait for both the response and the delay to complete
    const [, botResponse] = await Promise.all([delayPromise, responsePromise]);

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === botMessageId ? { ...msg, content: botResponse } : msg
      )
    );
  };

  // Check for specific predefined responses
  const checkSpecificResponses = (lowerInput) => {
    if (
      /(thank you|thanks|thankyou|thank|arigato|arigatou|sayonara|bye)/i.test(
        lowerInput
      )
    ) {
      return "You're welcome! Let me know if you need any help. 😊";
    }
    if (/(hi|hii|hello|helow|hellow|hey|konnichiwa|ohayo)/i.test(lowerInput)) {
      return (
        <span>
          Hi there! 👋 Welcome to Nihongo Journey. Check out our{" "}
          <Link
            to={links.main.home.path}
            className="text-blue-500 hover:underline"
          >
            {links.main.home.name}
          </Link>{" "}
          page, or let me assist you with "learn", "travel", or "connect"
          options!
        </span>
      );
    }
    if (
      /^(okay|ok|okayy|oki|oky|k|good|no problem|yes|yeah|yup|so|alright|fine|cool|got it|i see|sure)$/i.test(
        lowerInput
      )
    ) {
      return "Got it. Please let me know if you have anything more to ask! 😊";
    }
    if (
      /(nice to meet you|pleasure to meet you|you too|likewise|same here)/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          The pleasure is all mine! How can I help you today? (Try "learn",
          "travel", or "places")
        </span>
      );
    }
    if (
      /(who are you|what are you|your name|who is this|what is this|are you a bot|who am i talking to|what's your name|tell me about yourself|what can you do|your purpose)/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          I’m a friendly chatbot 🤖 designed by Raj Soni, the founder of Nihongo
          Journey. My role is to answer your queries about this website,
          Japanese culture, travel, and language learning — all in one place!
          🇯🇵✨
        </span>
      );
    }

    // --- Specific Q&A ---

    // General Website Questions
    if (
      /is it free|free to use|cost anything|is there a price|pricing|is this website free/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          Yes, all the resources on Nihongo Journey are completely free to use!
          We are passionate about making Japanese learning and travel
          information accessible to everyone. 😊
        </span>
      );
    }
    if (
      /how to support|support you|donate|contribute|help the site/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          Thank you for asking! The best way to support us is by sharing our
          website with your friends. You can also check out our partnership
          opportunities on the{" "}
          <Link to="/contact" className="text-blue-500 hover:underline">
            Contact Us
          </Link>{" "}
          page.
        </span>
      );
    }
    if (
      /download|can i download|download resources|save offline/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          Many of our resources, like the JLPT guides, are linked to Google
          Drive where you can download them for offline use. Just follow the
          links on the{" "}
          <Link to="/learn" className="text-blue-500 hover:underline">
            Learn
          </Link>{" "}
          page!
        </span>
      );
    }
    if (/mobile app|android app|ios app|is there an app/i.test(lowerInput)) {
      return "We don't have a dedicated mobile app at the moment, but our website is fully responsive and works great on mobile browsers. You can add it to your home screen for easy access!";
    }
    if (
      /how often|update frequency|when is new content|content updated/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          We are constantly working on adding new lessons, travel guides, and
          resources. Follow us on our social media channels to stay updated on
          the latest content! You can find the links on our{" "}
          <Link to="/contact" className="text-blue-500 hover:underline">
            Contact
          </Link>{" "}
          page.
        </span>
      );
    }

    // Language Learning
    if (
      /how (can i|to) start learning|start learning|where to start|begin learning|japanese from scratch/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("learn");
      return (
        <span>
          Begin with our Hiragana & Katakana guides in the{" "}
          <Link to="/learn" className="text-blue-500 hover:underline">
            Learn Section
          </Link>
          , then move to basic grammar, vocabulary, and daily phrases. We also
          share practice exercises and quizzes to track your progress.
        </span>
      );
    }
    if (
      /jlpt (preparation|guides|resources|material|study|help)/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("learn");
      return (
        <span>
          Yes 📘. We cover N5 to N1 levels, including vocabulary lists, grammar
          points, mock tests, and study tips. Everything is available in our{" "}
          <Link to="/learn" className="text-blue-500 hover:underline">
            Learn Section
          </Link>
          .
        </span>
      );
    }
    if (
      /what is jlpt|what's jlpt|tell me about jlpt|japanese language proficiency test|jlpt/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("learn");
      return (
        <span>
          The JLPT (Japanese Language Proficiency Test) is a standardized test
          to evaluate and certify Japanese language proficiency for non-native
          speakers. It has five levels, from N5 (easiest) to N1 (most
          difficult). You can find resources for all levels on our{" "}
          <Link to="/learn" className="text-blue-500 hover:underline">
            Learn
          </Link>{" "}
          page.
        </span>
      );
    }
    if (/beginner lessons|for beginners|newbie lessons/i.test(lowerInput)) {
      setCurrentTopic("learn");
      return (
        <span>
          Absolutely! Beginners can start with alphabets (Hiragana, Katakana),
          simple grammar, and interactive lessons in our{" "}
          <Link to="/learn" className="text-blue-500 hover:underline">
            Learn Section
          </Link>
          .
        </span>
      );
    }
    if (
      /practice (tests|questions)|mock tests|quizzes|flashcards/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("learn");
      return (
        <span>
          Yes, we provide JLPT practice tests, quizzes, and flashcards to
          strengthen your preparation. You can find them in the{" "}
          <Link to="/learn" className="text-blue-500 hover:underline">
            Learn Section
          </Link>
          .
        </span>
      );
    }
    if (
      /practice (conversation|speaking)|japanese conversation|how to speak/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("learn");
      return (
        <span>
          Absolutely! We provide dialogues, pronunciation audio, and you can
          practice with me (the chatbot!) to improve your speaking naturally.
        </span>
      );
    }
    if (
      /hiragana|katakana|kanji|alphabet|writing system|japanese letters/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("learn");
      return (
        <span>
          Absolutely! Learning the writing systems is the first step. Here is
          our guide to{" "}
          <a
            href={links.courses.alphabets.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            Japanese Alphabets (Hiragana, Katakana, and Kanji)
          </a>
          .
        </span>
      );
    }

    // Travel & Exploration
    if (
      /places to (explore|see|visit)|what places|explore in japan|landmarks|destinations in japan|famous places|tourist spots|sightseeing/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          You can explore landmarks like Mount Fuji, Fushimi Inari Shrine,
          Sensoji Temple, and Kyoto Gardens, along with hidden gems like Okinawa
          beaches and the Arashiyama Bamboo Forest. Check our{" "}
          <Link to="/places" className="text-blue-500 hover:underline">
            Places
          </Link>{" "}
          page for more!
        </span>
      );
    }
    if (
      /guides? for cities|city guides?|japanese cities guide|guide for (tokyo|osaka|kyoto)|info on cities/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          Yes 🚄. We provide city guides for Tokyo, Osaka, Kyoto, Yokohama,
          Nagoya, and more. You can find them on our{" "}
          <Link to="/travel" className="text-blue-500 hover:underline">
            Travel
          </Link>{" "}
          page.
        </span>
      );
    }
    if (
      /how to travel|travel in japan|transportation|getting around|japan transport|public transport/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          Check our{" "}
          <Link to="/travel" className="text-blue-500 hover:underline">
            Transportation Guide
          </Link>{" "}
          for details on the Japan Rail Pass, Shinkansen (Bullet Trains), IC
          Cards, and local travel tips.
        </span>
      );
    }
    if (
      /seasonal attractions|best season|best time to (visit|go)|when to (visit|go) japan|when should i go/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          🌸 **Cherry Blossoms (March – April):** Famous in Tokyo, Kyoto, Osaka,
          and Hokkaido.
          <br />
          🎆 **Summer Festivals (July – August):** Fireworks, Gion Matsuri,
          Tanabata.
          <br />
          🍁 **Autumn Leaves (October – November):** Beautiful in Kyoto, Nara,
          Nikko.
          <br />
          ❄️ **Winter (December – February):** Sapporo Snow Festival, skiing in
          Hokkaido, hot springs in Hakone.
        </span>
      );
    }
    if (
      /famous food|japanese food|must try food|what to eat in japan|cuisine|japanese dishes/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          Japan is a food lover’s paradise 🍱. Some must-try dishes are:
          <br />
          <br />
          <strong>Sushi 🍣</strong> – Fresh fish or vegetables served on
          vinegared rice.
          <br />
          <strong>Ramen 🍜</strong> – Noodle soup with rich broths like miso,
          shoyu, or tonkotsu.
          <br />
          <strong>Tempura 🍤</strong> – Lightly battered and deep-fried seafood
          or vegetables.
          <br />
          <strong>Takoyaki 🐙</strong> – Crispy octopus-filled batter balls
          topped with sauce.
          <br />
          <strong>Okonomiyaki 🥢</strong> – Savory pancake with cabbage, meat,
          and special sauces.
          <br />
          <strong>Matcha Desserts 🍵</strong> – Sweets like matcha ice cream,
          cakes, and mochi with green tea flavor.
          <br />
          <br />
          Each dish reflects Japan’s unique culture of seasonal ingredients,
          presentation, and balance of flavors.
        </span>
      );
    }
    if (
      /travel.*(cost|expense)|living.*(cost|expense)|how much|budget|price|expensive/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          Japan can fit different budgets 💴. On average:
          <br />
          <br />
          <strong>Daily Travel Costs 🚄</strong> – Local transport (subway,
          buses, IC Cards) costs around ¥800–¥1,200/day (₹450–₹700). For
          long-distance, the Japan Rail Pass costs ¥30,000–¥50,000
          (₹16,500–₹27,500) for 1–2 weeks of unlimited Shinkansen rides.
          <br />
          <br />
          <strong>Accommodation 🏨</strong> – Budget hostels start from
          ¥2,000–¥4,000/night (₹1,100–₹2,200), mid-range hotels cost
          ¥7,000–¥12,000 (₹3,800–₹6,600), while luxury stays can be ¥20,000+
          (₹11,000+) per night.
          <br />
          <br />
          <strong>Food 🍱</strong> – Affordable meals like ramen or bento boxes
          cost ¥500–¥1,000 (₹280–₹550). Mid-range restaurants are around
          ¥1,500–¥3,000 (₹800–₹1,650) per meal. Convenience store meals are
          budget-friendly too.
          <br />
          <br />
          <strong>Living Costs 🏙️</strong> – In Tokyo or Osaka, monthly expenses
          (rent, utilities, transport, food) can range between ¥120,000–¥200,000
          (₹66,000–₹1,10,000) depending on lifestyle.
          <br />
          <br />
          👉 <strong>Tip:</strong> Staying outside major cities, using IC cards,
          and eating at local restaurants can make Japan surprisingly
          affordable.
        </span>
      );
    }
    if (
      /inr to yen|yen to inr|exchange rate|currency exchange|how much is yen|how much is inr/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          The exchange rate keeps changing 💱, but on average:
          <br />
          <br />
          <strong>₹1 INR ≈ ¥1.6 – ¥1.7 JPY</strong>
          <br />
          <strong>¥1 JPY ≈ ₹0.55 – ₹0.60 INR</strong>
          <br />
          <br />
          👉 <strong>Example:</strong>
          <br />
          ₹100 = about ¥160–¥170
          <br />
          ¥1,000 = about ₹550–₹600
          <br />
          <br />
          💡 <strong>Tip:</strong> Always check the latest forex rate before
          travel or money exchange, as rates fluctuate daily.
        </span>
      );
    }

    // Culture & Lifestyle
    if (
      /traditions|japanese traditions|know about traditions|cultural practices|japanese customs/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          Important traditions include tea ceremony, hanami (flower viewing),
          matsuri (festivals), and wearing kimono during special occasions.
        </span>
      );
    }
    if (
      /etiquette|japanese etiquette|customs to follow|manners in japan|dos and don'ts/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          Always bow when greeting, remove shoes before entering homes, avoid
          loud talking on trains, and handle money with both hands.
        </span>
      );
    }

    if (
      /famous festivals|festival|festivals|festivals in japan|matsuri|japanese celebrations|what festivals|any festivals|tell me about festivals|japanese festival/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("travel");
      return (
        <span>
          Japan celebrates vibrant festivals 🎉 throughout the year, blending
          tradition and culture. Some must-see ones include:
          <br />
          <br />
          <strong>Hanami (Cherry Blossom Festival, March–April):</strong> People
          gather under blooming cherry trees to enjoy picnics and admire the
          blossoms 🌸.
          <br />
          <strong>Gion Matsuri (Kyoto, July):</strong> One of Japan’s biggest
          festivals, with grand floats, parades, and traditional performances.
          <br />
          <strong>Tanabata (Star Festival, July–August):</strong> Streets are
          decorated with colorful paper wishes hung on bamboo 🎋.
          <br />
          <strong>Obon (August):</strong> A Buddhist festival honoring
          ancestors, with lanterns and Bon Odori dance 💃.
          <br />
          <strong>Snow Festival (Sapporo, February):</strong> Famous for giant
          snow and ice sculptures ❄️.
          <br />
          <br />
          Each festival offers a unique way to experience Japan’s culture, food,
          and community spirit! 🇯🇵✨
        </span>
      );
    }

    // Community & Engagement
    if (
      /groups for indians|indian community|whatsapp (group|link)|community group/i.test(
        lowerInput
      )
    ) {
      setCurrentTopic("connect");
      return (
        <span>
          Yes 🇮🇳🇯🇵! We run India–Japan WhatsApp Groups where you can connect
          with learners, travelers, and expats. You can find the links on our{" "}
          <Link to="/contact" className="text-blue-500 hover:underline">
            Contact
          </Link>{" "}
          page.
        </span>
      );
    }
    if (
      /connect with others|how to connect|community connect/i.test(lowerInput)
    ) {
      setCurrentTopic("connect");
      return (
        <span>
          You can join our WhatsApp groups, participate in discussion forums
          (coming soon!), and attend live Q&A sessions with tutors and experts.
          Check the{" "}
          <Link to="/contact" className="text-blue-500 hover:underline">
            Contact
          </Link>{" "}
          page for more details.
        </span>
      );
    }
    if (/join webinars|webinars|live q&a|live sessions/i.test(lowerInput)) {
      setCurrentTopic("connect");
      return (
        <span>
          Yes, we host live Q&A and webinars on Japanese learning and travel.
          Keep an eye on our announcements for the next session!
        </span>
      );
    }
    if (/indians in japan|indian living in japan/i.test(lowerInput)) {
      setCurrentTopic("connect");
      return (
        <span>
          We have a special section dedicated to the stories and experiences of
          Indians living in Japan. You can find it here:{" "}
          <Link
            to="/indians-in-japan"
            className="text-blue-500 hover:underline"
          >
            Indians in Japan
          </Link>
          .
        </span>
      );
    }

    // Handle clearly off-topic questions
    if (
      /(weather|joke|movie|song|music|lyrics|poem|story|sports?|cricket|football|soccer|basketball|tennis|hockey|volleyball|rugby|golf|chess|game|games|play|ps5|xbox|nintendo|politics?|election|minister|prime minister|president|government|news|breaking news|headline|stocks?|shares?|sensex|nifty|bitcoin|crypto|ethereum|dogecoin|nft|trading|forex|money|dollar|euro|bank|loan|insurance|finance|investment|mutual fund|stock market|astrology|horoscope|zodiac|star sign|capricorn|aries|virgo|leo|pisces|aquarius|scorpio|taurus|sagittarius|cancer|gemini|love|relationship|dating|girlfriend|boyfriend|marriage|divorce|family|kids|baby|parenting|fashion|style|clothes|shoes|dress|makeup|beauty|skincare|hair|nails|shopping|amazon|flipkart|ebay|walmart|food delivery|zomato|swiggy|ubereats|dominos|pizza hut|mcdonald|kfc|burger king|starbucks|coffee|tea|cola|pepsi|coke|wine|beer|alcohol|party|holiday (?!in japan)|travel (?!japan)|trip (?!japan)|flights (?!japan)|hotel (?!japan)|car rental|uber|ola|taxi|train (?!japan)|bus (?!japan)|maps?|directions?|gps|location|where am i|capital of (?!japan)|country|continent|world map|earth|universe|space|nasa|isro|elon musk|tesla|spacex|apple|google|microsoft|meta|facebook|instagram|whatsapp|twitter|tiktok|youtube|linkedin|snapchat|reddit|netflix|prime video|hotstar|disney|hbo|max|cartoon|anime (?!japan)|kdrama|hollywood|bollywood|actor|actress|celebrity|singer|rapper|band|concert|festival (?!japan)|holiday (?!japan)|school|college|university (?!japan)|exam|test|result|marks|gpa|iq|mathematics|algebra|geometry|physics|chemistry|biology|science (?!japan)|history (?!japan)|geography (?!japan)|computer|coding help|python|java|javascript|react|node|html|css|project|assignment|interview|job (?!japan)|career (?!japan)|resume|cv|cover letter|salary|package|hike|promotion|boss|office|meeting|company|startup|business|startup funding|venture capital|startup idea|startup plan|meaning of life|who are you bot|who created you|openai|chatgpt|ai|artificial intelligence|machine learning|deep learning)/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          I'm designed to help with questions about Japan and the Nihongo
          Journey website. Please ask me something related to Japanese language,
          travel, or culture! 😊
        </span>
      );
    }

    // --- Generic Topic Setters ---
    if (lowerInput.includes("learn") || lowerInput.includes("course")) {
      setCurrentTopic("learn");
      return (
        <span>
          Great! Want to learn Japanese? Visit our{" "}
          <Link
            to={links.main.learn.path}
            className="text-blue-500 hover:underline"
          >
            {links.main.learn.name}
          </Link>{" "}
          page, or tell me which level you're interested in (e.g., N1, N5,
          beginner).
        </span>
      );
    }
    if (/travel guide|travel guides|travel|destination/i.test(lowerInput)) {
      setCurrentTopic("travel");
      return (
        <span>
          Planning a trip to Japan? Explore our{" "}
          <Link
            to={links.main.travel.path}
            className="text-blue-500 hover:underline"
          >
            {links.main.travel.name}
          </Link>{" "}
          or tell me a city (e.g., Tokyo, Osaka).
        </span>
      );
    }
    if (lowerInput.includes("places") || lowerInput.includes("areas")) {
      setCurrentTopic("places");
      return (
        <span>
          Looking for famous places or areas in Japan? Check out our{" "}
          <Link
            to={links.main.places.path}
            className="text-blue-500 hover:underline"
          >
            {links.main.places.name}
          </Link>{" "}
          and{" "}
          <Link
            to={links.main.areas.path}
            className="text-blue-500 hover:underline"
          >
            {links.main.areas.name}
          </Link>{" "}
          pages. You can also ask me about a specific city like Tokyo or Kyoto.
        </span>
      );
    }
    if (lowerInput.includes("connect") || lowerInput.includes("community")) {
      setCurrentTopic("connect");
      return (
        <span>
          Want to connect? Visit our{" "}
          <Link
            to={links.main.contact.path}
            className="text-blue-500 hover:underline"
          >
            {links.main.contact.name}
          </Link>{" "}
          page or say "WhatsApp" for community groups.
        </span>
      );
    }
    if (
      /(who created|creator|developer|made by|who made this|raj soni|rajsoni|soni)/i.test(
        lowerInput
      )
    ) {
      return (
        <span>
          Nihongo Journey was created by Raj Soni 🇮🇳, he has created this
          website with passion and full of ideas designed with ❤️ in India.
          Below are his LinkedIn Profile, Portfilio you can connect with him.
          <br />
          <a
            href={links.connect.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            LinkedIn Profile
          </a>
          <br />
          <a
            href={links.connect.portfolio.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            Portfolio Site
          </a>
        </span>
      );
    }
    if (currentTopic === "learn") {
      if (lowerInput.includes("n1"))
        return (
          <span>
            Here’s our{" "}
            <a
              href={links.courses.n1.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.courses.n1.name}
            </a>
            .
          </span>
        );
      if (lowerInput.includes("n2"))
        return (
          <span>
            Here’s our{" "}
            <a
              href={links.courses.n2.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.courses.n2.name}
            </a>
            .
          </span>
        );
      if (lowerInput.includes("n3"))
        return (
          <span>
            Here’s our{" "}
            <a
              href={links.courses.n3.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.courses.n3.name}
            </a>
            .
          </span>
        );
      if (lowerInput.includes("n4"))
        return (
          <span>
            Here’s our{" "}
            <a
              href={links.courses.n4.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.courses.n4.name}
            </a>
            .
          </span>
        );
      if (lowerInput.includes("n5"))
        return (
          <span>
            Here’s our{" "}
            <a
              href={links.courses.n5.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.courses.n5.name}
            </a>
            .
          </span>
        );
      return 'Please specify a level (e.g., N1, N5, beginner) or say "alphabet" for basics.';
    }
    if (currentTopic === "travel") {
      const words = lowerInput.split(/\s+/);
      for (const word of words) {
        const cityKey = Object.keys(links.destinations).find(
          (key) => key.toLowerCase() === word
        );
        if (cityKey)
          return (
            <span>
              Here’s a guide for{" "}
              <a
                href={links.destinations[cityKey].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {links.destinations[cityKey].name}
              </a>
              .
            </span>
          );
      }
      return "Which city? Try Tokyo, Osaka, Kyoto, or others from our destinations.";
    }
    if (currentTopic === "places") {
      const words = lowerInput.split(/\s+/);
      for (const word of words) {
        const cityKey = Object.keys(links.destinations).find(
          (key) => key.toLowerCase() === word
        );
        if (cityKey)
          return (
            <span>
              Here’s a guide for{" "}
              <a
                href={links.destinations[cityKey].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {links.destinations[cityKey].name}
              </a>
              .
            </span>
          );
      }
      return "Which place are you interested in? For example: Tokyo, Kyoto, or Okinawa.";
    }
    if (currentTopic === "connect") {
      if (lowerInput.includes("whatsapp"))
        return (
          <span>
            Join our community:
            <br />
            <a
              href={links.connect.whatsapp1.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.connect.whatsapp1.name}
            </a>
            <br />
            <a
              href={links.connect.whatsapp2.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.connect.whatsapp2.name}
            </a>
          </span>
        );
      if (lowerInput.includes("contact"))
        return (
          <span>
            Reach out via our{" "}
            <Link
              to={links.main.contact.path}
              className="text-blue-500 hover:underline"
            >
              {links.main.contact.name}
            </Link>{" "}
            page.
          </span>
        );
      if (lowerInput.includes("social"))
        return (
          <span>
            Follow us on:
            <br />
            <a
              href={links.connect.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.connect.facebook.name}
            </a>
            <br />
            <a
              href={links.connect.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.connect.instagram.name}
            </a>
            <br />
            <a
              href={links.connect.twitter.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.connect.twitter.name}
            </a>
            <br />
            <a
              href={links.connect.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.connect.linkedin.name}
            </a>
            <br />
            <a
              href={links.connect.portfolio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.connect.portfolio.name}
            </a>
          </span>
        );
      return 'Say "WhatsApp" for groups, "contact" for our page, or "social" for media links.';
    }
    const words = lowerInput.split(/\s+/);
    for (const word of words) {
      const cityKey = Object.keys(links.destinations).find(
        (key) => key.toLowerCase() === word
      );
      if (cityKey)
        return (
          <span>
            Here’s a guide for{" "}
            <a
              href={links.destinations[cityKey].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              {links.destinations[cityKey].name}
            </a>
            .
          </span>
        );
    }
    return null; // Fallback to AI
  };

  // Enhance AI response with context
  const enhanceAIResponse = (aiText, userInput) => {
    // Clean up AI response and add a friendly touch
    const cleanedText = aiText
      .replace(/Nihongo Journey assistant:/i, "")
      .trim();
    return `${cleanedText} 😊 How else can I assist you today?`;
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 flex flex-col items-center space-y-1 z-50">
        <button
          onClick={handleClick}
          className="w-12 h-12 md:w-14 md:h-14 bg-transparent rounded-full shadow-xl hover:scale-105 transition-transform ring-2 ring-white/20 animate-pulse overflow-hidden flex items-center justify-center"
        >
          <img
            src="/Bot.png"
            alt="Chatbot"
            className="w-16 h-16 md:w-20 md:h-20 object-cover"
          />
        </button>
        <span className="text-[10px] md:text-xs font-medium text-white bg-black/60 backdrop-blur-sm border border-white/20 px-1.5 py-0.5 rounded-md shadow-md">
          Assistant
        </span>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <motion.div
          ref={chatbotRef}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-24 right-4 md:right-6 w-[calc(100vw-2rem)] max-w-sm h-[65vh] max-h-[700px] bg-background rounded-2xl shadow-2xl border border-border z-50 flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-japan-navy to-japan-indigo px-3 py-2 md:px-4 md:py-3 rounded-t-2xl flex justify-between items-center flex-shrink-0">
            <div className="flex items-center gap-2 md:gap-3">
              <img
                src="/Bot.png"
                alt="Bot"
                className="w-7 h-7 md:w-8 md:h-8 rounded-full"
              />
              <h3 className="text-white font-semibold text-base md:text-lg">
                Nihongo Assistant
              </h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={18} className="text-white" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <img
                    src="/Bot.png"
                    alt="Bot"
                    className="w-5 h-5 md:w-6 md:h-6 rounded-full self-start"
                  />
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 md:px-4 md:py-2.5 ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-muted-foreground rounded-bl-none"
                  }`}
                >
                  <div className="text-xs md:text-sm whitespace-pre-wrap">
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-2 md:p-3 border-t border-border flex-shrink-0">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                className="w-full p-2 pr-10 md:p-2.5 md:pr-12 rounded-full bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary text-xs md:text-sm"
                placeholder="Type your message..."
              />
              <button
                onClick={handleSend}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 w-7 md:h-8 md:w-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors"
              >
                <Send className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Chatbot;
