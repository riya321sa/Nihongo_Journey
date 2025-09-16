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

interface Suggestion {
  label: string;
  query: string;
}

const suggestions: Suggestion[] = [
  {
    label: "🍣 Must-Try Japanese Foods",
    query: "famous food in japan",
  },
  {
    label: "🥦 Veg & Non-Veg Options",
    query: "veg and non veg food items",
  },
  {
    label: "🗾 Travel Guide to Japan",
    query: "how to travel in japan",
  },
  {
    label: "🗣️ Beginner’s Japanese Guide",
    query: "beginner in japanese language",
  },
  {
    label: "📖 Learn Basic Japanese Phrases",
    query: "basic japanese phrases",
  },
  {
    label: "🎌 Japanese Culture Insights",
    query: "japanese traditions and culture",
  },
  {
    label: "🌸 Cherry Blossom Forecast",
    query: "cherry blossom season",
  },
  {
    label: "🏯 Famous Temples & Shrines",
    query: "famous temples and shrines in japan",
  },
  {
    label: "🚄 Japan Rail Pass Info",
    query: "japan rail pass",
  },
  {
    label: "📚 JLPT N3 Study Tips",
    query: "jlpt n3 study tips",
  },
];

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
  const [currentSuggestions, setCurrentSuggestions] = useState<Suggestion[]>(
    []
  );
  const [nextSuggestionIndex, setNextSuggestionIndex] = useState(0);
  const chatbotRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentSuggestions(suggestions.slice(0, 2));
    setNextSuggestionIndex(2);
  }, []);

  const handleSuggestionClick = (suggestion: Suggestion, index: number) => {
    handleSend(suggestion.query);
    const newSuggestions = [...currentSuggestions];
    newSuggestions[index] = suggestions[nextSuggestionIndex];
    setCurrentSuggestions(newSuggestions);
    setNextSuggestionIndex((prevIndex) => (prevIndex + 1) % suggestions.length);
  };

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
  const getAIResponse = async (message: string) => {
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
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("AI Error:", error.message);
      }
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
    const handleClickOutside = (event: MouseEvent) => {
      if (
        chatbotRef.current &&
        !chatbotRef.current.contains(event.target as Node)
      ) {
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
  const handleSend = async (message?: string) => {
    const text = message || input;
    if (!text.trim()) return;

    if (!message) {
      setInput("");
    }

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
        const lowerInput = text.toLowerCase();
        const botResponse = checkSpecificResponses(lowerInput);

        if (botResponse) {
          setUserName("Friend"); // Set a generic name to proceed
          return botResponse;
        }

        const isUnwilling =
          /(no|nope|nah|why|don't want|not telling|anonymous|skip|private|personal|i'd rather not|no thanks|just continue)/i.test(
            lowerInput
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
  const checkSpecificResponses = (lowerInput: string) => {
    const responseMap = [
      {
        regex:
          /(thank you|thanks|thankyou|thank|arigato|arigatou|sayonara|bye|domo arigato|domo|appreciate it|cheers|ta)/i,
        response: "You're welcome! Let me know if you need any help. 😊",
      },
      {
        regex:
          /\b(hi|hii|hello|helow|hellow|hey|konnichiwa|ohayo|good morning|good afternoon|good evening|greetings)\b/i,
        response: (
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
        ),
      },
      {
        regex:
          /^(okay|ok|okayy|oki|oky|k|good|no problem|yes|yeah|yup|so|alright|fine|cool|got it|i see|sure|sounds good|will do)$/i,
        response:
          "Got it. Please let me know if you have anything more to ask! 😊",
      },
      {
        regex:
          /(nice to meet you|pleasure to meet you|you too|likewise|same here|glad to meet you|good to meet you)/i,
        response: (
          <span>
            The pleasure is all mine! How can I help you today? (Try "learn",
            "travel", or "places")
          </span>
        ),
      },
      {
        regex:
          /(who are you|what are you|your name|who is this|what is this|are you a bot|who am i talking to|what's your name|tell me about yourself|what can you do|your purpose|about you|what is your function)/i,
        response: (
          <span>
            I’m a friendly chatbot 🤖 designed by Raj Soni, the founder of
            Nihongo Journey. My role is to answer your queries about this
            website, Japanese culture, travel, and language learning — all in
            one place! 🇯🇵✨
          </span>
        ),
      },
      {
        regex:
          /(is it free|free to use|cost anything|is there a price|pricing|is this website free|do i have to pay|is it complimentary|no cost|free of charge)/i,
        response: (
          <span>
            Yes, all the resources on Nihongo Journey are completely free to
            use! We are passionate about making Japanese learning and travel
            information accessible to everyone. 😊
          </span>
        ),
      },
      {
        regex:
          /(how to support|support you|donate|contribute|help the site|show my support|give back|donation|contribution|funding)/i,
        response: (
          <span>
            Thank you for asking! The best way to support us is by sharing our
            website with your friends. You can also check out our partnership
            opportunities on the{" "}
            <Link to="/contact" className="text-blue-500 hover:underline">
              Contact Us
            </Link>{" "}
            page.
          </span>
        ),
      },
      {
        regex:
          /(download|can i download|download resources|save offline|get offline|offline access|downloadable content|pdf download|save for later)/i,
        response: (
          <span>
            Many of our resources, like the JLPT guides, are linked to Google
            Drive where you can download them for offline use. Just follow the
            links on the{" "}
            <Link to="/learn" className="text-blue-500 hover:underline">
              Learn
            </Link>{" "}
            page!
          </span>
        ),
      },
      {
        regex:
          /(mobile app|android app|ios app|is there an app|phone app|application|download app|get the app|install app)/i,
        response:
          "We don't have a dedicated mobile app at the moment, but our website is fully responsive and works great on mobile browsers. You can add it to your home screen for easy access!",
      },
      {
        regex:
          /(how often|update frequency|when is new content|content updated|new lessons|new articles|latest updates|how frequently|update schedule)/i,
        response: (
          <span>
            We are constantly working on adding new lessons, travel guides, and
            resources. Follow us on our social media channels to stay updated on
            the latest content! You can find the links on our{" "}
            <Link to="/contact" className="text-blue-500 hover:underline">
              Contact
            </Link>{" "}
            page.
          </span>
        ),
      },
      {
        regex:
          /(how (can i|to) start learning|start learning|where to start|begin learning|japanese from scratch|new to japanese|first steps|getting started|beginner's guide)/i,
        response: (
          <span>
            Begin with our Hiragana & Katakana guides in the{" "}
            <Link to="/learn" className="text-blue-500 hover:underline">
              Learn Section
            </Link>
            , then move to basic grammar, vocabulary, and daily phrases. We also
            share practice exercises and quizzes to track your progress.
          </span>
        ),
        action: () => setCurrentTopic("learn"),
      },
      {
        regex:
          /(jlpt (preparation|guides|resources|material|study|help|exam|test|certification|papers))/i,
        response: (
          <span>
            Yes 📘. We cover N5 to N1 levels, including vocabulary lists,
            grammar points, mock tests, and study tips. Everything is available
            in our{" "}
            <Link to="/learn" className="text-blue-500 hover:underline">
              Learn Section
            </Link>
            .
          </span>
        ),
        action: () => setCurrentTopic("learn"),
      },
      {
        regex:
          /(what is jlpt|what's jlpt|tell me about jlpt|japanese language proficiency test|jlpt levels|jlpt meaning|define jlpt|explain jlpt|about jlpt)/i,
        response: (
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
        ),
        action: () => setCurrentTopic("learn"),
      },
      {
        regex:
          /(beginner lessons|for beginners|newbie lessons|starter lessons|basic lessons|lessons for new learners|easy lessons|simple lessons|entry-level)/i,
        response: (
          <span>
            Absolutely! Beginners can start with alphabets (Hiragana, Katakana),
            simple grammar, and interactive lessons in our{" "}
            <Link to="/learn" className="text-blue-500 hover:underline">
              Learn Section
            </Link>
            .
          </span>
        ),
        action: () => setCurrentTopic("learn"),
      },
      {
        regex:
          /(practice (tests|questions)|mock tests|quizzes|flashcards|sample papers|practice exams|test preparation|exam practice|self-assessment)/i,
        response: (
          <span>
            Yes, we provide JLPT practice tests, quizzes, and flashcards to
            strengthen your preparation. You can find them in the{" "}
            <Link to="/learn" className="text-blue-500 hover:underline">
              Learn Section
            </Link>
            .
          </span>
        ),
        action: () => setCurrentTopic("learn"),
      },
      {
        regex:
          /(practice (conversation|speaking)|japanese conversation|how to speak|speaking practice|improve speaking|oral practice|pronunciation|spoken japanese|talk in japanese)/i,
        response: (
          <span>
            Absolutely! We provide dialogues, pronunciation audio, and you can
            practice with me (the chatbot!) to improve your speaking naturally.
          </span>
        ),
        action: () => setCurrentTopic("learn"),
      },
      {
        regex:
          /(what is hiragana|hiragana|hiragana meaning|explain hiragana|hiragana in japanese|hiragana script)/i,
        response: (
          <span>
            {" "}
            <strong>Hiragana (ひらがな)</strong> is one of the three Japanese
            writing systems. ✨ <br />
            <br /> ✅ It’s a phonetic script with 46 basic characters, each
            representing a distinct sound (a, i, u, e, o, ka, ki, etc). <br />{" "}
            ✅ Used for: <br /> – Native Japanese words without kanji <br /> –
            Grammatical particles (は, が, を, etc.) <br /> – Children’s books &
            learners <br />
            <br /> Think of Hiragana as the foundation of Japanese reading and
            writing.{" "}
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },

      {
        regex:
          /(what is katakana|katakana|katakana meaning|explain katakana|katakana in japanese|katakana script)/i,
        response: (
          <span>
            {" "}
            <strong>Katakana (カタカナ)</strong> is another phonetic script in
            Japanese. 📝 <br />
            <br /> ✅ Also has 46 basic characters, representing the same sounds
            as Hiragana. <br /> ✅ Used for: <br /> – Foreign words (e.g.,
            コンピュータ = computer) <br /> – Loanwords, names, brands <br /> –
            Onomatopoeia (e.g., ドキドキ for heartbeat) <br />
            <br /> Katakana looks more sharp and angular compared to Hiragana’s
            round style.{" "}
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },

      {
        regex:
          /(what is kanji|kanji|kanji meaning|explain kanji|kanji in japanese|kanji characters)/i,
        response: (
          <span>
            {" "}
            <strong>Kanji (漢字)</strong> are Chinese characters used in
            Japanese writing. 🏯 <br />
            <br /> ✅ Unlike Hiragana & Katakana, Kanji represent meaning +
            sound. <br /> ✅ Example: 山 (yama) = mountain, 水 (mizu) = water.{" "}
            <br /> ✅ Thousands exist, but daily Japanese uses about 2,000
            (常用漢字, “Jōyō Kanji”). <br /> ✅ Kanji often combine with
            Hiragana for grammar. Example: 食べる (taberu = to eat) → Kanji +
            Hiragana. <br />
            <br /> Kanji makes Japanese more concise and expressive 🌸.{" "}
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },
      {
        regex:
          /(hiragana|katakana|kanji|alphabet|writing system|japanese letters|japanese characters|writing japanese|learn to write|japanese script)/i,
        response: (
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
        ),
        action: () => setCurrentTopic("learning"),
      },
      {
        regex:
          /(places to (explore|see|visit)|what places|explore in japan|landmarks|destinations in japan|famous places|tourist spots|sightseeing|attractions|points of interest)/i,
        response: (
          <span>
            You can explore landmarks like Mount Fuji, Fushimi Inari Shrine,
            Sensoji Temple, and Kyoto Gardens, along with hidden gems like
            Okinawa beaches and the Arashiyama Bamboo Forest. Check our{" "}
            <Link to="/places" className="text-blue-500 hover:underline">
              Places
            </Link>{" "}
            page for more!
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(guides? for cities|city guides?|japanese cities guide|guide for (tokyo|osaka|kyoto)|info on cities|city information|city details|about cities|city travel guide)/i,
        response: (
          <span>
            Yes 🚄. We provide city guides for Tokyo, Osaka, Kyoto, Yokohama,
            Nagoya, and more. You can find them on our{" "}
            <Link to="/travel" className="text-blue-500 hover:underline">
              Travel
            </Link>{" "}
            page.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(how to travel|travel in japan|transportation|getting around|japan transport|public transport|how to get around|travel methods|commuting in japan|mobility)/i,
        response: (
          <span>
            Check our{" "}
            <Link to="/travel" className="text-blue-500 hover:underline">
              Transportation Guide
            </Link>{" "}
            for details on the Japan Rail Pass, Shinkansen (Bullet Trains), IC
            Cards, and local travel tips.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(cherry blossom season|sakura season|sakura blossom|cherry blossom in japan|cherry|blossom|sakura|when is cherry blossom in japan|sakura forecast|sakura season|best time to see cherry blossom)/i,
        response: (
          <span>
            🌸 <strong>Cherry Blossom (Sakura) Season</strong> is one of Japan’s
            most beautiful times of the year. <br />
            <br />✅ The season usually starts in <strong>
              late March
            </strong>{" "}
            and lasts until
            <strong> early April</strong>, depending on the region. <br />
            ✅ In Tokyo, Kyoto, and Osaka, peak bloom is usually around the
            **last week of March to the first week of April**. <br />
            ✅ In northern Japan (Hokkaido), sakura bloom later, usually in
            **late April to early May**. <br />
            <br />
            Pro tip 🌸: Check the official **Sakura Forecast** each year as
            dates can shift with weather.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      {
        regex:
          /(famous temples and shrines in japan|temples|shrines|famous temples|famous shrines|must visit temples in japan|japanese shrines|famous shrines|best temples in japan|temples and shrines guide)/i,
        response: (
          <span>
            🏯 Japan is home to thousands of breathtaking{" "}
            <strong>temples and shrines</strong>. Some famous ones are: <br />
            <br />– <strong>Sensō-ji (Tokyo)</strong>: The oldest Buddhist
            temple. <br />– <strong>Fushimi Inari Taisha (Kyoto)</strong>:
            Famous for its 10,000 red torii gates. <br />–{" "}
            <strong>Kiyomizu-dera (Kyoto)</strong>: Stunning wooden stage
            overlooking cherry blossoms. <br />–{" "}
            <strong>Itsukushima Shrine (Miyajima)</strong>: Floating torii gate
            on the sea. <br />– <strong>Todai-ji (Nara)</strong>: Home to the
            Great Buddha statue. <br />
            <br />
            Each shrine/temple reflects Japan’s deep spiritual culture ✨.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      {
        regex:
          /(japan rail pass|rail pass|bullet train|jr pass|rail pass japan|bullet train pass|jr pass info|how to use japan rail pass)/i,
        response: (
          <span>
            🚄 The <strong>Japan Rail Pass (JR Pass)</strong> is the most
            affordable way to travel across Japan. <br />
            <br />✅ It allows unlimited rides on most{" "}
            <strong>JR trains</strong> including Shinkansen (bullet trains),
            local JR trains, and some buses/ferries. <br />
            ✅ Options: 7-day, 14-day, and 21-day passes. <br />✅ You must
            purchase it <strong>before coming to Japan</strong> (online or via
            authorized agents). <br />
            ✅ Activate the pass at JR offices in Japan. <br />
            <br />
            Perfect for tourists planning to visit multiple cities like Tokyo,
            Kyoto, Osaka, Hiroshima ✨.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      {
        regex:
          /(jlpt n3 study tips|N3|JLPT N3|how to prepare for jlpt n3|jlpt n3 preparation|jlpt n3 exam guide|study plan jlpt n3)/i,
        response: (
          <span>
            📚 <strong>JLPT N3</strong> is the intermediate level of the
            Japanese Language Proficiency Test. <br />
            <br />
            ✅ Focus areas: <br />
            – Vocabulary (~3,750 words) & Kanji (~650 characters) <br />
            – Grammar (complex sentences, connectors, particles) <br />
            – Reading (short articles, ads, essays) <br />
            – Listening (everyday conversations, announcements) <br />
            <br />
            🔑 Study Tips: <br />– Use <em>Try! JLPT N3 Grammar</em> or{" "}
            <em>Sou Matome N3 series</em>. <br />
            – Practice with past papers & mock tests. <br />– Daily review of
            vocab/kanji using flashcards (Anki, Quizlet). <br />
            – Listen to Japanese podcasts & news. <br />
            <br />
            Consistency (1–2 hrs/day) for 4–6 months = a solid pass 💪.
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },
      {
        regex:
          /(seasonal attractions|best season|best time to (visit|go)|when to (visit|go) japan|when should i go|japan seasons|ideal time to visit|best travel time|peak season)/i,
        response: (
          <span>
            🌸 Cherry Blossoms (March – April):** Famous in Tokyo, Kyoto, Osaka,
            and Hokkaido.
            <br />
            🎆 Summer Festivals (July – August):** Fireworks, Gion Matsuri,
            Tanabata.
            <br />
            🍁 Autumn Leaves (October – November):** Beautiful in Kyoto, Nara,
            Nikko.
            <br />
            ❄️ Winter (December – February):** Sapporo Snow Festival, skiing in
            Hokkaido, hot springs in Hakone.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(famous food|eat|what to eat|food in japan|japanese dish|japanese food|dishes|dish|sushi|noodles|ramen|tempura|Matcha|Okonomiyaki|must try food|what to eat in japan|cuisine|japanese dishes|local delicacies|traditional food|popular dishes|food recommendations)/i,
        response: (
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
            <strong>Tempura 🍤</strong> – Lightly battered and deep-fried
            seafood or vegetables.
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
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(veg food|vegetarian food|foods|food|tofu|sweets|sweet|miso|soup|miso soup|prok|chicken|fish|food in japan|food|veg|veg food|non veg food|non-veg|vegetarian dishes|veg dishes|veg items|veg meals|veg recipes|pure veg|plant based food|vegetarian options|veg cuisine|veg snacks|veg thali|veg curry|non veg|non-veg|nonveg|non vegetarian|non-vegetarian food|non veg dishes|non veg items|nonveg recipes|non veg thali|non veg curry|chicken dishes|mutton dishes|fish dishes|seafood dishes|meat food|meat dishes|non veg snacks|non veg meals|veg vs non veg|veg and non veg food|veg or non veg|veg\/non veg|vegetarian or non vegetarian|veg or meat options)/i,
        response: (
          <span>
            In Japan, you can enjoy both <strong>vegetarian (veg)</strong> and{" "}
            <strong>non-vegetarian (non-veg)</strong> dishes 🍱:
            <br />
            <br />
            <u>Vegetarian options 🥦:</u> Edamame, vegetable sushi, tempura
            veggies, miso soup, tofu dishes, soba noodles, matcha sweets. <br />
            <u>Non-Vegetarian options 🍗🐟:</u> Sushi with fish, ramen with pork
            or chicken, yakitori (grilled chicken skewers), tonkatsu (pork
            cutlet), takoyaki (octopus balls). <br />
            <br />
            Japan offers a good balance of both, but make sure to check
            ingredients if you prefer <strong>pure veg</strong> food, as dashi
            (fish broth) is commonly used.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(travel.*(cost|expense)|living.*(cost|expense)|how much|budget|price|expensive|trip cost|cost of living|affordability|how much money)/i,
        response: (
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
            <strong>Food 🍱</strong> – Affordable meals like ramen or bento
            boxes cost ¥500–¥1,000 (₹280–₹550). Mid-range restaurants are around
            ¥1,500–¥3,000 (₹800–₹1,650) per meal. Convenience store meals are
            budget-friendly too.
            <br />
            <br />
            <strong>Living Costs 🏙️</strong> – In Tokyo or Osaka, monthly
            expenses (rent, utilities, transport, food) can range between
            ¥120,000–¥200,000 (₹66,000–₹1,10,000) depending on lifestyle.
            <br />
            <br />
            👉 <strong>Tip:</strong> Staying outside major cities, using IC
            cards, and eating at local restaurants can make Japan surprisingly
            affordable.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(inr to yen|yen to inr|money|convert|rates|rate|inr|yen|currency|exchange rate|currency exchange|how much is yen|how much is inr|conversion rate|money exchange|forex)/i,
        response: (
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
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex: /(what is jlpt n5|jlpt n5 level|explain jlpt n5|n5|jlpt n5)/i,
        response: (
          <span>
            📘 <strong>JLPT N5</strong> is the **beginner level** of the
            Japanese Language Proficiency Test. <br />
            <br />
            ✅ Covers: ~800 vocabulary words, ~100 kanji. <br />✅ Focus: Basic
            greetings, simple sentences, daily expressions. <br />
            ✅ Example: "私は学生です" (I am a student). <br />
            <br />
            Ideal for absolute beginners starting their Japanese journey ✨.
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },

      {
        regex: /(what is jlpt n4|jlpt n4 level|explain jlpt n4|n4|jlpt n4)/i,
        response: (
          <span>
            📗 <strong>JLPT N4</strong> is the **upper-beginner level**. <br />
            <br />
            ✅ Covers: ~1,500 vocabulary words, ~300 kanji. <br />✅ Focus:
            Everyday conversations, short passages, simple grammar. <br />
            ✅ Example: Talking about plans, shopping, school life. <br />
            <br />
            Great for learners with ~6–9 months of study.
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },

      {
        regex: /(what is jlpt n3|jlpt n3 level|explain jlpt n3|n3|jlpt n3)/i,
        response: (
          <span>
            📒 <strong>JLPT N3</strong> is the **intermediate level**. <br />
            <br />
            ✅ Covers: ~3,750 vocabulary words, ~650 kanji. <br />
            ✅ Focus: More complex grammar, essays, workplace Japanese. <br />
            ✅ Example: Reading ads, short essays, listening to normal-speed
            speech. <br />
            <br />
            It bridges the gap between beginner and advanced levels.
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },

      {
        regex: /(what is jlpt n2|jlpt n2 level|explain jlpt n2|n2|jlpt n2)/i,
        response: (
          <span>
            📕 <strong>JLPT N2</strong> is the **upper-intermediate level**.{" "}
            <br />
            <br />
            ✅ Covers: ~6,000 vocabulary words, ~1,000 kanji. <br />✅ Focus:
            Reading newspapers, following TV/news, business Japanese. <br />
            ✅ Example: Discussing opinions, understanding formal speech. <br />
            <br />
            Often required for jobs or university studies in Japan 🎓.
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },

      {
        regex: /(what is jlpt n1|jlpt n1 level|explain jlpt n1|n1|jlpt n1)/i,
        response: (
          <span>
            📖 <strong>JLPT N1</strong> is the **highest and most advanced
            level** of the Japanese Language Proficiency Test. <br />
            <br />
            ✅ Covers: ~10,000+ vocabulary words, ~2,000+ kanji. <br />
            ✅ Focus: Complex texts, academic articles, advanced business
            discussions. <br />
            ✅ Example: Reading editorials, understanding debates, specialized
            topics. <br />
            <br />
            Passing N1 shows **near-native fluency** 🌟, often required for
            professional roles in Japan.
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },
      {
        regex:
          /(traditions|japanese traditions|traditional|tradition|know about traditions|cultural practices|japanese customs|social norms|cultural norms|local customs|traditional practices|way of life)/i,
        response: (
          <span>
            Japan is deeply rooted in tradition, blending history with modern
            life. Key customs include the <b>tea ceremony</b> (a graceful art of
            hospitality),
            <b>hanami</b> (cherry blossom viewing in spring), colorful{" "}
            <b>matsuri</b> (seasonal festivals filled with music and dance), and
            wearing the elegant <b>kimono</b> during special occasions. Everyday
            traditions like bowing to greet others, removing shoes before
            entering homes, and practicing respect and harmony (<i>wa</i>) also
            reflect the cultural soul of Japan.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(etiquette|etiquettes|japanese etiquette|customs to follow|manners in japan|dos and don'ts|social etiquette|good manners|cultural rules|what is polite|impolite)/i,
        response: (
          <span>
            Always bow when greeting, remove shoes before entering homes, avoid
            loud talking on trains, and handle money with both hands.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(famous festivals|festival|festivals|festivals in japan|matsuri|japanese celebrations|what festivals|any festivals|tell me about festivals|japanese festival|cultural events|local festivals|annual events)/i,
        response: (
          <span>
            Japan celebrates vibrant festivals 🎉 throughout the year, blending
            tradition and culture. Some must-see ones include:
            <br />
            <br />
            <strong>Hanami (Cherry Blossom Festival, March–April):</strong>{" "}
            People gather under blooming cherry trees to enjoy picnics and
            admire the blossoms 🌸.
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
            Each festival offers a unique way to experience Japan’s culture,
            food, and community spirit! 🇯🇵✨
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      // Famous Places in Tokyo
      {
        regex:
          /(tokyo|famous places in tokyo|spots|places in tokyo|famous places|tourists spots|tokyo attractions|tokyo sightseeing|what to see in tokyo|best places in tokyo|tokyo tourist spots|tokyo landmarks|things to do in tokyo)/i,
        response: (
          <span>
            <b>Top places to visit in Tokyo:</b>
            <br />
            🗼 <b>Tokyo Tower & Skytree</b> – amazing skyline views
            <br />
            ⛩️ <b>Sensō-ji Temple</b> – Tokyo’s oldest temple
            <br />
            🌆 <b>Shibuya Crossing</b> – busiest pedestrian crossing
            <br />
            🏙️ <b>Shinjuku Gyoen</b> – a peaceful green escape
            <br />
            🎌 <b>Akihabara</b> – anime & gaming paradise
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // Famous Places in Kyoto
      {
        regex:
          /(kyoto|famous places in kyoto|kyoto attractions|kyoto sightseeing|what to see in kyoto|best places in kyoto|kyoto tourist spots|kyoto landmarks|things to do in kyoto)/i,
        response: (
          <span>
            <b>Must-visit places in Kyoto:</b>
            <br />
            ⛩️ <b>Fushimi Inari Taisha</b> – red torii gates
            <br />
            🌸 <b>Kiyomizu-dera Temple</b> – stunning hillside temple
            <br />
            🌿 <b>Arashiyama Bamboo Grove</b> – magical forest walk
            <br />
            🏯 <b>Kinkaku-ji (Golden Pavilion)</b> – shimmering gold temple
            <br />
            🏮 <b>Gion District</b> – geisha culture hub
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // Famous Places in Osaka
      {
        regex:
          /(osaka|famous places in osaka|osaka attractions|osaka sightseeing|what to see in osaka|best places in osaka|osaka tourist spots|osaka landmarks|things to do in osaka)/i,
        response: (
          <span>
            <b>Highlights of Osaka:</b>
            <br />
            🏯 <b>Osaka Castle</b> – iconic landmark
            <br />
            🎡 <b>Umeda Sky Building</b> – futuristic views
            <br />
            🐠 <b>Osaka Aquarium Kaiyukan</b> – giant marine displays
            <br />
            🍜 <b>Dotonbori</b> – neon lights & street food
            <br />
            🎢 <b>Universal Studios Japan</b> – theme park fun
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // Famous Places in Nara
      {
        regex:
          /(nara|famous places in nara|nara attractions|nara sightseeing|what to see in nara|best places in nara|nara tourist spots|nara landmarks|things to do in nara)/i,
        response: (
          <span>
            <b>Top attractions in Nara:</b>
            <br />
            🦌 <b>Nara Park</b> – friendly free-roaming deer
            <br />
            🏯 <b>Tōdai-ji Temple</b> – Great Buddha statue
            <br />
            🌸 <b>Kasuga Taisha</b> – lantern-lined Shinto shrine
            <br />
            🌿 <b>Isuien Garden</b> – traditional Japanese garden
            <br />
            🏮 <b>Naramachi</b> – old merchant district
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // Famous Places in Hiroshima
      {
        regex:
          /(hiroshima|famous places in hiroshima|hiroshima attractions|hiroshima sightseeing|what to see in hiroshima|best places in hiroshima|hiroshima tourist spots|hiroshima landmarks|things to do in hiroshima)/i,
        response: (
          <span>
            <b>Must-see in Hiroshima:</b>
            <br />
            🕊️ <b>Peace Memorial Park & Atomic Dome</b>
            <br />
            🏯 <b>Hiroshima Castle</b> – reconstructed landmark
            <br />
            🌸 <b>Shukkeien Garden</b> – scenic Japanese garden
            <br />
            ⛩️ <b>Itsukushima Shrine</b> – floating torii on Miyajima
            <br />
            🍁 <b>Miyajima Island</b> – hiking & cultural sites
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // Famous Places in Sapporo
      {
        regex:
          /(sapporo|famous places in sapporo|sapporo attractions|sapporo sightseeing|what to see in sapporo|best places in sapporo|sapporo tourist spots|sapporo landmarks|things to do in sapporo)/i,
        response: (
          <span>
            <b>Top spots in Sapporo:</b>
            <br />
            ❄️ <b>Sapporo Snow Festival</b> – winter ice sculptures
            <br />
            🍺 <b>Sapporo Beer Museum</b>
            <br />
            🌸 <b>Odori Park</b> – seasonal flower displays
            <br />
            🏔️ <b>Mount Moiwa</b> – night city views
            <br />
            🏯 <b>Hokkaido Shrine</b> – Shinto landmark
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // Famous Places in Okinawa
      {
        regex:
          /(okinawa|famous places in okinawa|okinawa attractions|okinawa sightseeing|what to see in okinawa|best places in okinawa|okinawa tourist spots|okinawa landmarks|things to do in okinawa)/i,
        response: (
          <span>
            <b>Best places in Okinawa:</b>
            <br />
            🏖️ <b>Okinawa Beaches</b> – turquoise waters
            <br />
            🏯 <b>Shuri Castle</b> – Ryukyu Kingdom heritage
            <br />
            🐠 <b>Okinawa Churaumi Aquarium</b> – whale sharks
            <br />
            🌺 <b>Okinawa World</b> – cultural village
            <br />
            🏝️ <b>Kerama Islands</b> – diving paradise
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // Famous Places in Yokohama
      {
        regex:
          /(yokohama|famous places in yokohama|yokohama attractions|yokohama sightseeing|what to see in yokohama|best places in yokohama|yokohama tourist spots|yokohama landmarks|things to do in yokohama)/i,
        response: (
          <span>
            <b>Top attractions in Yokohama:</b>
            <br />
            🎡 <b>Cosmo Clock 21</b> – giant Ferris wheel
            <br />
            🏙️ <b>Minato Mirai 21</b> – futuristic waterfront
            <br />
            🌊 <b>Yamashita Park</b> – seaside stroll
            <br />
            🏮 <b>Yokohama Chinatown</b> – largest in Japan
            <br />
            🐠 <b>Cup Noodles Museum</b> – fun & interactive
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(beginner in japanese|guide|guide to learn|what to learn|learn|hiragana|katakana|kanji|what is hiragana|what is katakana|what is kanji|how to learn japanese|how to start|how to learn|learn japanese|japanese|beginner|beginners|japanese for beginners|how to start learning japanese|japanese for beginners|learn japanese step by step|first step to learn japanese|japanese basics|how can i learn japanese|where to start japanese|starting japanese language|japanese language beginner guide|japanese learning tips|start japanese from zero|learn nihongo|basic japanese phrases)/i,
        response: (
          <span>
            Starting Japanese 🇯🇵 as a beginner can feel exciting! Here’s a
            simple roadmap:
            <br />
            <br />
            <strong>1. Learn Hiragana & Katakana 📝</strong> – These are the two
            phonetic scripts, the foundation of Japanese reading and writing.
            <br />
            <strong>2. Basic Vocabulary & Phrases 🗣️</strong> – Start with
            greetings (こんにちは, ありがとう, すみません) and daily words.
            <br />
            <strong>3. Grammar Basics 📘</strong> – Learn simple sentence
            structure (Subject + Object + Verb). Example: 私は学生です (I am a
            student).
            <br />
            <strong>4. Listening Practice 🎧</strong> – Watch anime, dramas, or
            YouTube channels for beginners to get used to natural pronunciation.
            <br />
            <strong>5. Speak from Day 1 🗨️</strong> – Try language exchange apps
            or practice with friends.
            <br />
            <strong>6. Kanji (Chinese Characters) 🔡</strong> – Slowly introduce
            yourself to kanji (start with numbers, days, common words).
            <br />
            <br />
            Consistency is the key 🔑. Even 20 minutes daily can bring big
            progress!
          </span>
        ),
        action: () => setCurrentTopic("learning"),
      },
      {
        regex:
          /(groups for indians|indian community|whatsapp (group|link)|community group|indians in japan group|indian expat group|connect with indians|indian social group|whatsapp community)/i,
        response: (
          <span>
            Yes 🇮🇳🇯🇵! We run India–Japan WhatsApp Groups where you can connect
            with learners, travelers, and expats. You can find the links on our{" "}
            <Link to="/contact" className="text-blue-500 hover:underline">
              Contact
            </Link>{" "}
            page.
          </span>
        ),
        action: () => setCurrentTopic("connect"),
      },
      {
        regex:
          /(connect with others|how to connect|community connect|meet people|socialize|find friends|networking|join community|get involved)/i,
        response: (
          <span>
            You can join our WhatsApp groups, participate in discussion forums
            (coming soon!), and attend live Q&A sessions with tutors and
            experts. Check the{" "}
            <Link to="/contact" className="text-blue-500 hover:underline">
              Contact
            </Link>{" "}
            page for more details.
          </span>
        ),
        action: () => setCurrentTopic("connect"),
      },
      {
        regex:
          /(join webinars|webinars|live q&a|live sessions|online events|virtual events|live classes|expert sessions|q&a sessions)/i,
        response: (
          <span>
            Yes, we host live Q&A and webinars on Japanese learning and travel.
            Keep an eye on our announcements for the next session!
          </span>
        ),
        action: () => setCurrentTopic("connect"),
      },
      {
        regex:
          /(indians in japan|indian living in japan|life of indians in japan|indian expats|indians working in japan|indian students in japan|indian culture in japan|indian community stories|experiences of indians)/i,
        response: (
          <span>
            We have a special section dedicated to the stories and experiences
            of Indians living in Japan. You can find it here:{" "}
            <Link
              to="/indians-in-japan"
              className="text-blue-500 hover:underline"
            >
              Indians in Japan
            </Link>
            .
          </span>
        ),
        action: () => setCurrentTopic("connect"),
      },
      {
        regex:
          /(weather|joke|movie|song|music|lyrics|poem|story|sports?|cricket|football|soccer|basketball|tennis|hockey|volleyball|rugby|golf|chess|game|games|play|ps5|xbox|nintendo|politics?|election|minister|prime minister|president|government|news|breaking news|headline|stocks?|shares?|sensex|nifty|bitcoin|crypto|ethereum|dogecoin|nft|trading|forex|money|dollar|euro|bank|loan|insurance|finance|investment|mutual fund|stock market|astrology|horoscope|zodiac|star sign|capricorn|aries|virgo|leo|pisces|aquarius|scorpio|taurus|sagittarius|cancer|gemini|love|relationship|dating|girlfriend|boyfriend|marriage|divorce|family|kids|baby|parenting|fashion|style|clothes|shoes|dress|makeup|beauty|skincare|hair|nails|shopping|amazon|flipkart|ebay|walmart|food delivery|zomato|swiggy|ubereats|dominos|pizza hut|mcdonald|kfc|burger king|starbucks|coffee|tea|cola|pepsi|coke|wine|beer|alcohol|party|holiday (?!in japan)|travel (?!japan)|trip (?!japan)|flights (?!japan)|hotel (?!japan)|car rental|uber|ola|taxi|train (?!japan)|bus (?!japan)|maps?|directions?|gps|location|where am i|capital of (?!japan)|country|continent|world map|earth|universe|space|nasa|isro|elon musk|tesla|spacex|apple|google|microsoft|meta|facebook|instagram|whatsapp|twitter|tiktok|youtube|linkedin|snapchat|reddit|netflix|prime video|hotstar|disney|hbo|max|cartoon|anime (?!japan)|kdrama|hollywood|bollywood|actor|actress|celebrity|singer|rapper|band|concert|festival (?!japan)|holiday (?!japan)|school|college|university (?!japan)|exam|test|result|marks|gpa|iq|mathematics|algebra|geometry|physics|chemistry|biology|science (?!japan)|history (?!japan)|geography (?!japan)|computer|coding help|python|java|javascript|react|node|html|css|project|assignment|interview|job (?!japan)|career (?!japan)|resume|cv|cover letter|salary|package|hike|promotion|boss|office|meeting|company|startup|business|startup funding|venture capital|startup idea|startup plan|meaning of life|who are you bot|who created you|openai|chatgpt|ai|artificial intelligence)/i,
        response: (
          <span>
            I'm designed to help with questions about Japan and the Nihongo
            Journey website. Please ask me something related to Japanese
            language, travel, or culture! 😊
          </span>
        ),
      },
      {
        regex: /learn|course/i,
        response: (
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
        ),
        action: () => setCurrentTopic("learn"),
      },
      {
        regex: /travel guide|travel guides|travel|destination/i,
        response: (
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
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex: /places|areas/i,
        response: (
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
            pages. You can also ask me about a specific city like Tokyo or
            Kyoto.
          </span>
        ),
        action: () => setCurrentTopic("places"),
      },
      {
        regex: /connect|community/i,
        response: (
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
        ),
        action: () => setCurrentTopic("connect"),
      },
      {
        regex:
          /(who created|creator|developer|made by|who made this|raj soni|rajsoni|soni|founder|owner|who built this)/i,
        response: (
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
              {links.connect.portfolio.name}
            </a>
          </span>
        ),
      },
    ];

    for (const item of responseMap) {
      if (item.regex.test(lowerInput)) {
        if (item.action) {
          item.action();
        }
        return item.response;
      }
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
  const enhanceAIResponse = (aiText: string, userInput: string) => {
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
          className="fixed bottom-24 right-4 md:right-6 w-[calc(100vw-2rem)] max-w-sm md:max-w-md h-[70vh] max-h-[800px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col font-sans"
        >
          {/* Header */}
          <div className="bg-gray-100 px-4 py-3 rounded-t-2xl flex justify-between items-center flex-shrink-0 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <img src="/Bot.png" alt="Bot" className="w-8 h-8 rounded-full" />
              <h3 className="text-gray-800 font-semibold text-base">
                Nihongo Assistant
              </h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-200 rounded-full transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2.5 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <img
                    src="/Bot.png"
                    alt="Bot"
                    className="w-6 h-6 rounded-full self-start"
                  />
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white rounded-br-none"
                      : "bg-gray-200 text-black rounded-bl-none"
                  }`}
                >
                  <div className="text-xs whitespace-pre-wrap">
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-gray-100 border-t border-gray-200 flex-shrink-0 rounded-b-2xl">
            <div className="flex justify-center gap-2 mb-2.5">
              {currentSuggestions.map((suggestion, index) => (
                <button
                  key={suggestion.label}
                  onClick={() => handleSuggestionClick(suggestion, index)}
                  className="px-3 py-1.5 text-[11px] font-medium text-black bg-cyan-200 rounded-full hover:bg-cyan-300 transition-colors shadow-sm whitespace-nowrap"
                >
                  {suggestion.label}
                </button>
              ))}
            </div>
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                className="w-full p-3 pr-12 rounded-full bg-gray-200 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Type a message..."
              />
              <button
                onClick={() => handleSend()}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors disabled:opacity-50"
                disabled={!input.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Chatbot;
