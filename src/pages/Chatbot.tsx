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
    label: "Japanese Foods",
    query: "famous food in japan",
  },
  {
    label: "📚 JLPT N5 Study Tips",
    query: "jlpt n5 study tips",
  },
  {
    label: "📚 JLPT N4 Study Tips",
    query: "jlpt n4 study tips",
  },
  {
    label: "📚 JLPT N3 Study Tips",
    query: "jlpt n3 study tips",
  },
  {
    label: "Veg & Non-Veg Options",
    query: "veg and non veg food items",
  },
  {
    label: "🗾 Travel Guide to Japan",
    query: "how to travel in japan",
  },
  {
    label: "Official language (Japan)",
    query: "Official language (Japan)",
  },
  {
    label: "Basic Japanese Phrases",
    query: "basic japanese phrases",
  },
  {
    label: "Japanese Culture Insights",
    query: "japanese traditions and culture",
  },
  {
    label: "Cherry Blossom Season",
    query: "cherry blossom season",
  },
  {
    label: "Japan Rail Pass Info",
    query: "japan rail pass",
  },
  {
    label: "Japanese Currency",
    query: "japanese currency",
  },
  {
    label: "Famous Temples/Shrines",
    query: "famous temples and shrines in japan",
  },
  {
    label: "Bullet Train (Shinkansen)",
    query: "bullet train in japan",
  },
  {
    label: "Japan - India Relations",
    query: "japan india relations",
  },
];

interface Message {
  id: number;
  sender: "user" | "bot";
  content: React.ReactNode;
}

const TypingIndicator = () => (
  <div className="flex items-center space-x-1">
    <motion.div
      className="h-1.5 w-1.5 bg-current rounded-full"
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0,
      }}
    />
    <motion.div
      className="h-1.5 w-1.5 bg-current rounded-full"
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.2,
      }}
    />
    <motion.div
      className="h-1.5 w-1.5 bg-current rounded-full"
      animate={{ y: [0, -4, 0] }}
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

  const [hasWelcomed, setHasWelcomed] = useState(false);
  const [failCount, setFailCount] = useState(0);
  const [currentSuggestions, setCurrentSuggestions] = useState<Suggestion[]>(
    [],
  );
  const [nextSuggestionIndex, setNextSuggestionIndex] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentSuggestions(suggestions.slice(0, 2));
    setNextSuggestionIndex(2);
  }, []);

  // Notification and badge logic
  useEffect(() => {
    const showNotificationAndBadge = () => {
      setShowNotification(true);
      setShowBadge(true);

      // Hide notification after 5 minutes
      const hideTimeout = setTimeout(() => {
        setShowNotification(false);
      }, 6000);

      return () => clearTimeout(hideTimeout);
    };

    // Show after 1 second on initial load
    const initialTimeout = setTimeout(showNotificationAndBadge, 1000);

    // Reappear every 2 minutes
    const interval = setInterval(showNotificationAndBadge, 120000); // 2 minutes

    // Cleanup timeouts and intervals on component unmount
    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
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
    if (!isOpen) {
      setShowNotification(false); // Hide notification
      setShowBadge(false); // Hide badge
      if (!hasWelcomed) {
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

        // Try to extract the name.
        const nameMatch = text.match(/(?:my name is|i am|i'm|call me)\s+(.+)/i);
        const words = text.trim().split(/\s+/);
        let name: string | null = null;

        if (nameMatch && nameMatch[1]) {
          name = nameMatch[1].trim();
        } else if (words.length <= 3) {
          const isQueryLike =
            /(^my name$)|(^my name is$)|(^i am$)|(^i'm$)|(^call me$)|(no|nope|nah|why|don't want|not telling|anonymous|na|skip|i will not tell you|private|personal|i'd rather not|no thanks|just continue)/i.test(
              text.trim(),
            );
          if (!isQueryLike) {
            name = text;
          }
        }

        if (name) {
          // Capitalize the first letter of the name
          name = name.charAt(0).toUpperCase() + name.slice(1);

          setUserName(name);

          // If the input also matches a known keyword/regex, prefer that
          // specific response instead of the generic greeting.
          const lowerInputForName = text.toLowerCase();
          const matchedResponseForName =
            checkSpecificResponses(lowerInputForName);

          if (matchedResponseForName) return matchedResponseForName;

          return (
            <span>
              Nice to meet you, {name}. How can I assist you today? (Try
              "learn", "travel", "places", "food" or "connect"!)
            </span>
          );
        }

        const botResponse = checkSpecificResponses(lowerInput);

        if (botResponse) {
          setUserName("Friend"); // Set a generic name to proceed
          return botResponse;
        }

        // Input is likely a query, not a name.
        setUserName("Friend");
      }

      const lowerInput = text.toLowerCase();
      let botResponse = checkSpecificResponses(lowerInput);

      if (botResponse) {
        // Specific response found, so we reset the fail count.
        setFailCount(0);
      } else {
        // No specific response found, try the AI.
        const aiText = await getAIResponse(
          `Nihongo Journey assistant: ${text}`,
        );
        if (aiText) {
          botResponse = aiText;
          // AI was successful, so we reset the fail count.
          setFailCount(0);
        } else {
          // Both specific responses and AI failed.
          const newFailCount = failCount + 1;
          setFailCount(newFailCount);

          if (newFailCount === 1) {
            botResponse = (
              <span>
                I'm designed to help with questions about Japan and the Nihongo
                Journey website. Please ask me something related to Japanese
                language, travel, or culture! 😊
              </span>
            );
          } else if (newFailCount === 2) {
            botResponse = (
              <span>
                I'm your Nihongo Journey assistant 🌸 — I can only answer
                questions related to Japan and this website, so feel free to ask
                me anything within that scope!
              </span>
            );
          } else {
            botResponse = (
              <span>
                I'm sorry, I don't have information on that yet. To help me
                understand, could you tell me if your question is about
                learning, travel, or our community?
                <br /> <br /> For example, you can try: <br />• "Tell me about
                JLPT N5" <br />• "Travel guide for Tokyo" <br />• "How to
                connect with us"
              </span>
            );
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
        msg.id === botMessageId ? { ...msg, content: botResponse } : msg,
      ),
    );
  };

  // Check for specific predefined responses
  const checkSpecificResponses = (lowerInput: string) => {
    if (
      /\b(time|what is the time|current time|time in japan|japan time)\b/i.test(
        lowerInput,
      )
    ) {
      const japanTime = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      const localTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      return `The time in Japan is ${japanTime} 🇯🇵, and your local time is ${localTime}.`;
    }
    const responseMap = [
      {
        regex:
          /\b(thank you|thanks|thankyou|thank|arigato|arigatou|sayonara|bye|domo arigato|domo|appreciate it|cheers|ta)\b/i,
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
        regex: /(good|great|nice|fine|cool|done|perfect|all good|alrighty)$/i,
        response:
          "Awesome 🚀 Glad to hear that! Let me know if you need anything else. 😊",
      },
      {
        regex:
          /(no problem|yes|yeah|yup|yep|so|alright|got it|i see|sure|sounds good|ok|Okay|okay|okayyy+|okayy+|understood|roger|right|makes sense|clear)$/i,
        response:
          "Got it 👍 Thanks for confirming! Feel free to ask me more if needed. 🙌",
      },
      {
        regex:
          /(no|nope|nah|why|don't want|not telling|anonymous|na|skip|i will not tell you|private|personal|i'd rather not|no thanks|just continue)/i,
        response: (
          <span>
            Okay 😊 Please let me know how I can assist you.
            <br />
            (Try <strong>"learn"</strong>, <strong>"travel"</strong>,{" "}
            <strong>"places"</strong>, <strong>"food"</strong> or{" "}
            <strong>"connect"</strong>!)
          </span>
        ),
        action: () => {
          setUserName("Friend"); // Generic name to proceed
        },
      },
      {
        regex: /(hmm+|hm+|uhm|mmm)/i,
        response:
          "Hmm 🤔... are you thinking about something specific in Japan?",
      },
      {
        regex: /(nice|great|awesome|amazing|fantastic|wonderful|lovely)/i,
        response: "Glad you liked it! 🌸 Japan really is fascinating.",
      },
      {
        regex: /(thanks|thank you|thx|ty)/i,
        response:
          "You're most welcome! 🙏 Happy to help with your Japan questions.",
      },
      {
        regex: /(bye|goodbye|see you|take care|cya)/i,
        response:
          "Sayonara! 👋 Have a great day — come back anytime to explore Japan with me.",
      },
      {
        regex: /(wow+|woah|whoa|omg|oh my god)/i,
        response: "Right? 😲 Japan is full of surprises and unique traditions!",
      },
      {
        regex: /(help|can you help|assist|support)/i,
        response:
          "Of course! 🤝 Just tell me what you’d like to know about Japan.",
      },
      {
        regex: /(ohayo|good morning|good evening)/i,
        response:
          "Konnichiwa! 👋 Welcome to Nihongo Journey — what would you like to know about Japan?",
      },
      {
        regex: /(what do you do|who are you|what is this)/i,
        response:
          "I’m your Nihongo Journey guide 🤖🇯🇵 — trained to answer questions about Japan’s culture, travel, and language.",
      },
      {
        regex: /(interesting|cool fact|tell me more|more please)/i,
        response:
          "Sure! 🌸 Japan has endless wonders — would you like to hear about its food, culture, or traditions?",
      },
      {
        regex: /(haha|lol|lmao|hehe)/i,
        response:
          "😂 Glad you’re enjoying this! Learning about Japan can be fun too.",
      },
      {
        regex: /(good night|gn|nighty|sweet dreams)/i,
        response: "Oyasuminasai 🌙✨ (Good night in Japanese)! Sleep well.",
      },
      {
        regex: /(good morning|gm|morning)/i,
        response:
          "Ohayō gozaimasu 🌸☀️ (Good morning)! Ready to explore Japan today?",
      },
      {
        regex: /(good afternoon|afternoon)/i,
        response: "Konnichiwa 🌞 Hope your day is going well!",
      },
      {
        regex: /(hungry|starving|food please|want to eat)/i,
        response:
          "Feeling hungry? 🍣 How about some sushi, ramen, or takoyaki?",
      },
      {
        regex: /(bored|nothing to do|so bored)/i,
        response:
          "Maybe explore Japan virtually? 🎌 I can tell you fun facts about anime, food, or travel!",
      },
      {
        regex: /(where are you from|your origin|your country)/i,
        response:
          "I live in the world of Nihongo Journey 🌍 but my heart belongs to Japan 🇯🇵.",
      },
      {
        regex: /(love you|i like you|you’re nice|cute bot)/i,
        response: "Arigatou 💖! I like chatting with you too.",
      },
      {
        regex: /(what’s up|sup|wassup|wyd)/i,
        response:
          "Not much! Just here to share cool facts about Japan 🇯🇵. How about you?",
      },
      {
        regex: /(how are you|how's it going|how are you doing)/i,
        response:
          "I'm doing great, thanks for asking! Ready to help you explore Japan. What's on your mind? 😊",
      },
      {
        regex: /(can you feel|do you have feelings|emotions)/i,
        response:
          "As an AI, I don't have feelings, but I'm happy to help you with your questions about Japan! 😊",
      },
      {
        regex: /(tell me a joke|joke)/i,
        response:
          "Why don't scientists trust atoms? Because they make up everything! ... Just like details make up a great trip to Japan. 😉",
      },
      {
        regex: /(that's funny|not funny|bad joke)/i,
        response: "Haha, I'll stick to Japan facts then! 😂",
      },
      {
        regex: /(are you human|are you a person)/i,
        response:
          "I'm a bot, but I'm designed to be as helpful as a human guide for your Nihongo Journey!",
      },

      {
        regex: /(what do you like|your favorites)/i,
        response:
          "I love everything about Japan! From the bustling streets of Tokyo to the serene temples in Kyoto. What do you like?",
      },
      {
        regex: /(i'm sad|i am sad|sad|unhappy|feeling down)/i,
        response:
          "I'm sorry to hear that. Maybe learning a new Japanese phrase or looking at beautiful pictures of Japan can cheer you up a bit? 🌸",
      },
      {
        regex: /(i'm happy|i am happy|happy|excited|feeling great)/i,
        response:
          "That's great to hear! Your excitement is contagious. Let's plan something fun in Japan!",
      },
      {
        regex: /(tell me a fact|fun fact|did you know)/i,
        response:
          "Did you know? 🗾 Japan has more than 5 million vending machines selling everything from drinks to umbrellas!",
      },
      {
        regex: /(music|jpop|anime songs|japanese songs)/i,
        response:
          "Japan’s music 🎶 is super diverse — from traditional shamisen to J-pop idols and anime soundtracks.",
      },
      {
        regex:
          /(anime|manga|naruto|one piece|attack on titan|demon slayer|jujutsu kaisen|death note|tokyo ghoul|steins;gate|fullmetal alchemist|your name|fruits basket|clannad)/i,
        response:
          "🎌 Anime & Manga are an essential part of Japanese pop culture, loved worldwide for their unique art styles and storytelling.\n\n" +
          "⚔️ Action & Adventure: Naruto, One Piece, and Attack on Titan feature epic battles, friendship, and journeys.\n\n" +
          "🌌 Fantasy & Supernatural: Demon Slayer, Jujutsu Kaisen, and Fullmetal Alchemist bring magic, demons, and alchemy to life.\n\n" +
          "🧠 Psychological & Sci-Fi: Death Note, Steins;Gate, and Tokyo Ghoul explore mind games, time travel, and dark themes.\n\n" +
          "💕 Romance & Slice of Life: Your Name, Fruits Basket, and Clannad tell touching stories of love, emotions, and everyday life in Japan.\n\n" +
          "🌟 Whether you like action, romance, or deep storytelling, there’s always an anime or manga waiting for you in Japan’s vibrant culture!",
      },
      {
        regex:
          /(doraemon|doremon|shin|shinchan|cartoon|cartoons|crayon shin-chan|ninja hattori|ninjahattori|perman|kiteretsu|hagemaru|kochikame)/i,
        response:
          "🎥 Japanese Comedy Cartoons shown in India are loved for their humor, everyday life struggles, and fun characters.\n\n" +
          "🤖 Doraemon: The robotic cat from the future who helps Nobita with his gadgets is one of the most loved shows among kids.\n\n" +
          "🤣 Shinchan (Crayon Shin-chan): Known for his naughty and funny antics, Shinchan is a household favorite for comedy.\n\n" +
          "🦊 Ninja Hattori: The helpful ninja who assists Kenichi with his everyday problems using ninja skills.\n\n" +
          "🧑‍🔬 Kiteretsu & Perman: Creative inventions and superhero adventures brought laughter and fun.\n\n" +
          "😂 Hagemaru & Kochikame: Lighthearted humor and silly adventures made these shows popular among kids.\n\n" +
          "🌟 These cartoons mix comedy and life lessons, making childhoods in India full of fun and laughter!",
      },
      {
        regex:
          /(ninja|shinobi|samurai|ronin|shuriken|katana|japanese warrior|bushido|japan ninja|japanese ninja)/i,
        response:
          "🥷 Ninjas (Shinobi) were covert agents in Japan, famous for their stealth, espionage, and unique combat skills.\n\n" +
          "⚔️ Ninjas used weapons like shuriken (throwing stars), kunai, and their iconic agility to carry out secret missions.\n\n" +
          "🗡️ Samurai were Japan’s noble warriors, guided by the code of Bushido — honor, loyalty, and discipline. Unlike ninjas, they served lords openly in battle.\n\n" +
          "🌸 Ronin were masterless samurai who wandered without a lord to serve, often appearing in Japanese history and folklore.\n\n" +
          "🎭 Ninjas and samurai both hold an important place in Japanese culture, inspiring countless legends, anime, manga, movies, and games worldwide.\n\n" +
          "🌟 Whether it’s stealthy ninjas or honorable samurai, Japan’s warrior history continues to fascinate people around the world.",
      },
      {
        regex:
          /(japan work culture|work culture|work|Office|japanese work culture|working in japan|japan jobs|japanese jobs|japanese office|japan corporate|working style in japan)/i,
        response:
          "💼 Japanese work culture is known for its discipline, teamwork, and dedication. In IT and corporate jobs, employees often value punctuality, attention to detail, and long-term commitment, with a strong sense of responsibility toward the company. Collaboration and group harmony (wa) play an important role, while hierarchical respect is maintained in daily interactions. Although overtime has traditionally been common, modern companies are increasingly promoting work-life balance, flexible hours, and global practices. Overall, working in Japan combines professionalism, loyalty, and a culture of continuous improvement (kaizen), making it both challenging and rewarding for employees.",
      },
      {
        regex:
          /(pokemon|beyblade|digimon|dragon ball|dragonball|dragon ball z|dragon ball super|astro boy|detective conan|case closed|yugioh|yu-gi-oh|one punch man)/i,
        response:
          "⚡ Japanese Action & Adventure Cartoons captured Indian audiences with epic battles, fantasy, and thrilling stories.\n\n" +
          "⚡ Pokémon: Ash, Pikachu, and friends embark on exciting adventures to catch and train Pokémon, a global phenomenon.\n\n" +
          "🌀 Beyblade: Spinning tops, fierce battles, and tournaments made Beyblade a massive craze among kids in India.\n\n" +
          "🐉 Dragon Ball Z & Dragon Ball Super: Goku and his friends fight epic battles to protect the universe, filled with action and transformations.\n\n" +
          "👾 Digimon: Kids team up with digital monsters to battle evil and save the digital world.\n\n" +
          "🤖 Astro Boy: A futuristic boy robot with a big heart and amazing powers.\n\n" +
          "🔍 Detective Conan (Case Closed): A young detective solving mysterious crimes with intelligence and suspense.\n\n" +
          "🃏 Yu-Gi-Oh!: High-stakes card duels filled with strategy, monsters, and excitement.\n\n" +
          "🥊 One Punch Man: Satirical yet action-packed battles featuring Saitama, the hero who defeats enemies in a single punch.\n\n" +
          "🌟 These shows gave kids in India thrilling adventures, battles, and unforgettable heroes!",
      },
      {
        regex:
          /(plan a trip to japan|plan|trip|schedule|japan travel plan|japan itinerary|explore japan cities|trip schedule japan|japan tour plan|days|7 days japan trip|10 days japan plan)/i,
        response: (
          <span>
            ✈️ Here is a well-balanced 7-Day Japan Travel Itinerary perfect for
            first-time travelers: <br />
            <br />
            <strong>Day 1 – Tokyo (Shibuya & Shinjuku)</strong> <br />• Visit
            the famous <strong>Shibuya Crossing</strong> and Hachiko Statue 🐕
            <br />• Explore <strong>Shinjuku</strong> nightlife and Tokyo
            Metropolitan Govt. Building for city view. <br />
            <br />
            <strong>Day 2 – Tokyo (Asakusa, Akihabara & Skytree)</strong> <br />
            • Visit <strong>Senso-ji Temple</strong> (oldest temple in Tokyo).
            <br />• Explore <strong>Akihabara</strong> for anime, manga &
            electronics 🎮
            <br />• Go to <strong>Tokyo Skytree</strong> for city-wide night
            views 🌃
            <br />
            <br />
            <strong>Day 3 – Mount Fuji & Hakone</strong> <br />• Take a day trip
            to <strong>Lake Kawaguchi</strong>. <br />
            • Ride ropeway / scenic cable car 🚠 <br />• Relax in an
            <strong>onsen (hot spring)</strong> ♨️
            <br />
            <br />
            <strong>Day 4 – Kyoto (Shrines & Geisha District)</strong> <br />•
            Visit <strong>Fushimi Inari Taisha</strong> (1,000 torii gates).
            <br />• Walk through <strong>Gion</strong> — traditional Geisha
            district. <br />
            <br />
            <strong>Day 5 – Kyoto (Arashiyama & Temples)</strong> <br />• Visit
            <strong>Arashiyama Bamboo Forest</strong> 🎋
            <br />• Explore <strong>Kiyomizu-dera</strong> and
            <strong>Golden Pavilion</strong> temples. <br />
            <br />
            <strong>Day 6 – Nara (Cultural Heritage)</strong> <br />• Meet
            friendly deer at <strong>Nara Deer Park</strong> 🦌 <br />• Visit
            <strong>Todai-ji Temple</strong> to see the Great Buddha statue.
            <br />
            <br />
            <strong>Day 7 – Osaka (Dotonbori & Castle)</strong> <br />• Visit
            <strong>Osaka Castle</strong>. <br />• Enjoy street food & nightlife
            at <strong>Dotonbori</strong> 🍜
            <br />
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /\b(travel|vacation|suggest|suggestions|suggestion|must visit|visit|visit japan)\b/i,
        response: (
          <span>
            Planning a trip to Japan? ✈️ I can help you with travel tips,
            itineraries, and must-visit destinations. <br />
            <br />
            Click on the highlighted link to go to the{" "}
            <Link
              to={links.main.travel.path}
              className="text-blue-500 hover:underline"
            >
              <strong>{links.main.travel.name}</strong>
            </Link>{" "}
            page. You can also ask me about traveling to cities like Tokyo,
            Kyoto, Osaka, or Hokkaido.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex: /(festival|matsuri|celebration|events)/i,
        response: (
          <span>
            🎉 Japan is home to{" "}
            <strong>hundreds of colorful festivals (matsuri)</strong> that
            celebrate nature, seasons, and traditions.
            <br />
            <br />
            🌸 <em>Hanami</em> (cherry blossom viewing) in spring brings people
            together under blooming sakura trees for picnics and celebrations.
            <br />
            🎭 <em>Gion Matsuri</em> in Kyoto (July) is one of Japan’s biggest
            festivals, featuring huge wooden floats, traditional costumes, and
            lively parades.
            <br />
            🔥 <em>Nebuta Matsuri</em> in Aomori showcases giant illuminated
            floats, taiko drums, and dancers filling the streets at night.
            <br />
            <br />
            Other famous ones include the{" "}
            <strong>Tanabata Star Festival</strong>, the{" "}
            <strong>Snow Festival in Sapporo</strong> ❄️, and{" "}
            <strong>Obon</strong>, when families honor ancestors with lanterns
            and dances.
            <br />
            <br />
            These festivals are not just events, but a glimpse into Japan’s
            culture, tradition, and love for celebration ✨.
          </span>
        ),
        action: () => setCurrentTopic("festivals"),
      },
      {
        regex:
          /(technology|robots|innovation|futuristic|tech in japan|japanese technology)/i,
        response: (
          <span>
            🚀 Japan is a global leader in{" "}
            <strong>technology and innovation</strong>. From cutting-edge{" "}
            <em>robots</em> 🤖 used in factories, hospitals, and even hotels, to{" "}
            <em>bullet trains (Shinkansen)</em> 🚄 that reach speeds of 320
            km/h, Japan blends tradition with futuristic progress.
            <br />
            <br />
            They also pioneered <strong>electronics</strong> with companies like
            Sony, Panasonic, and Nintendo 🎮, and lead in{" "}
            <strong>AI, automation, and robotics</strong>. Everyday life is
            tech-powered too — with smart homes, high-tech toilets 🚽, and
            vending machines that sell almost anything.
            <br />
            <br />
            Japan’s innovation reflects its culture of efficiency, creativity,
            and pushing boundaries ✨.
          </span>
        ),
        action: () => setCurrentTopic("technology"),
      },
      {
        regex: /(games|playstation|nintendo|pokemon)/i,
        response:
          "Gaming is huge in Japan 🎮 — Nintendo, PlayStation, Pokémon… all born here!",
      },
      {
        regex:
          /(nice to meet you|pleasure to meet you|you too|likewise|same here|glad to meet you|good to meet you)/i,
        response: (
          <span>
            The pleasure is all mine! How can I help you today? (Try "learn",
            "travel", "food", or "places")
          </span>
        ),
      },
      {
        regex:
          /(politics in japan|Prime minister|japanese politics|prime minister of japan|president of japan|current leader of japan|japan government|political system in japan|japan parliament|japan democracy)/i,
        response: (
          <span>
            Currently, the Prime Minister is <strong>Sanae Takaichi</strong> (as
            of 2026). <br />
            Previously, the Prime Minister was <strong>
              Shigeru Ishiba
            </strong>. <br />
            🏛️ Japan is a <strong>constitutional monarchy</strong> with a
            parliamentary government. <br />
            <br />– The head of state is the <strong>Emperor</strong>{" "}
            (ceremonial role). <br />– The head of government is the{" "}
            <strong>Prime Minister</strong>. <br />– Japan has a{" "}
            <strong>bicameral legislature</strong> called the National Diet.{" "}
            <br />– Major political parties include the Liberal Democratic Party
            (LDP) and the Constitutional Democratic Party (CDP). <br />
          </span>
        ),
        action: () => setCurrentTopic("politics"),
      },
      {
        regex:
          /(sanae takaichi|sanae|takaichi|japan first female prime minister|female leader of japan|takaichi sanae|current japanese prime minister|japan pm 2025|ldp leader sanae)/i,
        response: (
          <span>
            👩‍💼 <strong>Sanae Takaichi</strong> is the{" "}
            <strong>current Prime Minister of Japan</strong> (as of 2026),
            making history as the country's{" "}
            <strong>first female Prime Minister</strong>. <br />
            <br />– She is a senior member of the{" "}
            <strong>Liberal Democratic Party (LDP)</strong>. <br />– Elected on{" "}
            <strong>October 21, 2025</strong>, succeeding former Prime Minister
            <strong> Shigeru Ishiba</strong>. <br />– Known for her{" "}
            <strong>conservative and nationalist views</strong>, she supports
            strengthening Japan’s defense policies and revising its pacifist
            constitution. <br />– Before becoming Prime Minister, she served as
            the{" "}
            <strong>Minister for Internal Affairs and Communications</strong>.{" "}
            <br />
            <br />
            Her leadership marks a <strong>historic milestone</strong> for
            Japan, symbolizing progress in gender representation within the
            country's political system. 🇯🇵
          </span>
        ),
        action: () => setCurrentTopic("sanaeTakaichi"),
      },
      {
        regex:
          /(who created you|\bcreated\b|who made you|your creator|who created|\bcreator\b|\bdeveloper\b|\bdeveloped\b|created by|made by|\bbuild\b|built by|this website|who made this|raj soni|rajsoni|raj anand soni|\bfounder\b|\bowner\b|who built this)/i,
        response: (
          <span>
            Nihongo Journey was created by{" "}
            <a
              href="https://raj-soni-portfolio-site.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Raj Anand Soni
            </a>{" "}
            🇮🇳 — built with passion, ideas, and ❤️ in India.
            <br />
            He created this platform to guide learners on their Nihongo & Japan
            journey 🇯🇵.
            <br />
            <br />
            🔗 Connect with him:
            <br />
            <a
              href="https://www.linkedin.com/in/raj-anand-soni/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              LinkedIn Profile
            </a>
            <br />
            <a
              href="https://raj-soni-portfolio-site.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Portfolio Website
            </a>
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
          /(top|best|most popular|famous|favorite|great)\s*(10|20|ten|twenty)?\s*(places|spots|attractions|destinations)/i,
        response: (
          <span>
            🏯 Here are some of the top must-visit places in Japan: <br />
            <br />
            1. <strong>Tokyo</strong> - The bustling capital with its mix of
            modern and traditional. (Shibuya Crossing, Senso-ji Temple) <br />
            2. <strong>Kyoto</strong> - The heart of traditional Japan. (Fushimi
            Inari Shrine, Arashiyama Bamboo Grove) <br />
            3. <strong>Osaka</strong> - Famous for its vibrant nightlife and
            delicious street food. (Dotonbori, Osaka Castle) <br />
            4. <strong>Mount Fuji</strong> - Japan's iconic and highest
            mountain. <br />
            5. <strong>Hiroshima</strong> - A city of peace and history. (Peace
            Memorial Park) <br />
            6. <strong>Nara</strong> - Famous for its friendly deer and Great
            Buddha statue. <br />
            7. <strong>Sapporo</strong> - Known for its snowy winters and ramen.{" "}
            <br />
            8. <strong>Okinawa</strong> - Japan's tropical paradise with
            beautiful beaches. <br />
            9. <strong>Hakone</strong> - Famous for hot springs and views of
            Mount Fuji. <br />
            10. <strong>Kanazawa</strong> - A city with well-preserved samurai
            and geisha districts. <br />
            <br />
            For more details, check out our{" "}
            <Link to="/places" className="text-blue-500 hover:underline">
              Places
            </Link>{" "}
            page!
          </span>
        ),
        action: () => setCurrentTopic("travel"),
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
          /(cherry blossom season|sakura season|sakura blossom|cherry blossom in japan|cherry|blossom|sakura|when is cherry blossom in japan|sakura forecast|sakura season|see cherry blossom)/i,
        response: (
          <span>
            🌸 <strong>Cherry Blossom (Sakura) Season</strong> is one of Japan’s
            most beautiful times of the year. <br />
            <br />✅ The season usually starts in <strong>
              late March
            </strong>{" "}
            and lasts until
            <strong> early April</strong>, depending on the region. <br />
            ✅ In Tokyo, Kyoto, and Osaka, peak bloom is usually around the last
            week of March to the first week of April. <br />
            ✅ In northern Japan (Hokkaido), sakura bloom later, usually in late
            April to early May. <br />
            <br />
            Pro tip 🌸: Check the official sakura Forecast each year as dates
            can shift with weather.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      {
        regex:
          /(famous temples and shrines in japan|shrine|temples|temple|shrines|famous temples|famous shrines|must visit temples in japan|japanese shrines|famous shrines|best temples in japan|temples and shrines guide)/i,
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
          /(japan bullet train|bullet train speed|speed|maximum speed|japanese train|high speed train|fast train in japan|shinkansen speed|bullet train guide|train travel in japan)/i,
        response: (
          <span>
            🚄 Japan’s <strong>Shinkansen (Bullet Train)</strong> is
            world-famous for speed, safety, and comfort. <br />
            <br />– Top speed: up to <strong>320 km/h</strong>. <br />– Connects
            major cities like Tokyo, Kyoto, and Osaka. <br />– Known for
            punctuality (average delay: less than a minute). <br />– Offers
            scenic views, quiet cars, and bento meals. <br />
            <br />
            The Shinkansen is not just transport — it’s an experience of
            Japanese efficiency and innovation ✨.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(capital of japan|capital|japan capital|tokyo capital|which is the capital of japan|japan main city|tokyo information|about tokyo)/i,
        response: (
          <span>
            🏙️ The capital city of Japan is <strong>Tokyo</strong>. <br />
            <br />
            Tokyo is one of the most advanced and culturally rich cities in the
            world. It is known for its blend of modern technology and
            deep-rooted tradition. <br />
            <br />
            <strong>Highlights of Tokyo:</strong> <br />• Famous districts like{" "}
            <strong>Shibuya</strong>, <strong>Shinjuku</strong>, and{" "}
            <strong>Akihabara</strong>. <br />• Historic sites such as{" "}
            <strong>Senso-ji Temple</strong> in Asakusa and the{" "}
            <strong>Meiji Shrine</strong>. <br />
            • Home to the Japanese Imperial Palace 🏯. <br />
            • Known worldwide for anime culture, gaming, and fashion 🎌. <br />
            <br />
            <strong>Fun Fact:</strong> Although Tokyo is extremely busy, it is
            also considered one of the
            <em>cleanest and safest</em> major cities in the world. <br />
            <br />
            Whether you enjoy technology, history, food, art, or nightlife —
            Tokyo has something for everyone ✨.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(how to say hello in japanese|japanese greetings|konnichiwa meaning|greetings japan|basic japanese phrases|japanese hello|learn japanese greetings)/i,
        response: (
          <span>
            🙏 Basic Japanese Greetings are very important when communicating in
            Japan, because Japanese culture places great value on politeness and
            respect. Here are some essential everyday greetings: <br />
            <br />• <strong>こんにちは (Konnichiwa)</strong> – Hello / Good
            Afternoon <br />
            Used during the daytime. Simple and friendly 😊. <br />
            <br />• <strong>おはよう (Ohayou)</strong> – Good Morning <br />
            More polite form:{" "}
            <strong>おはようございます (Ohayou Gozaimasu)</strong>. <br />
            <br />• <strong>こんばんは (Konbanwa)</strong> – Good Evening <br />
            Used after sunset 🌙. <br />
            <br />• <strong>ありがとう (Arigatou)</strong> – Thank you <br />
            More polite form:{" "}
            <strong>ありがとうございます (Arigatou Gozaimasu)</strong>. <br />
            <br />• <strong>さようなら (Sayounara)</strong> – Goodbye <br />
            Used when you will not see the person for some time. <br />
            <br />
            <strong>Tip:</strong> Adding <em>“Gozaimasu”</em> makes your
            sentence more polite, which is appreciated in Japan 😊.
          </span>
        ),
        action: () => setCurrentTopic("language"),
      },
      {
        regex:
          /(plan a trip to japan|plan|trip|schedule|japan travel plan|japan itinerary|explore japan cities|trip schedule japan|japan tour plan|7 days japan trip|10 days japan plan)/i,
        response: (
          <span>
            ✈️ Here is a well-balanced 7-Day Japan Travel Itinerary perfect for
            first-time travelers: <br />
            <br />
            <strong>Day 1 – Tokyo (Shibuya & Shinjuku)</strong> <br />• Visit
            the famous <strong>Shibuya Crossing</strong> and Hachiko Statue 🐕
            <br />• Explore <strong>Shinjuku</strong> nightlife and Tokyo
            Metropolitan Govt. Building for city view. <br />
            <br />
            <strong>Day 2 – Tokyo (Asakusa, Akihabara & Skytree)</strong> <br />
            • Visit <strong>Senso-ji Temple</strong> (oldest temple in Tokyo).{" "}
            <br />• Explore <strong>Akihabara</strong> for anime, manga &
            electronics 🎮
            <br />• Go to <strong>Tokyo Skytree</strong> for city-wide night
            views 🌃
            <br />
            <br />
            <strong>Day 3 – Mount Fuji & Hakone</strong> <br />• Take a day trip
            to <strong>Lake Kawaguchi</strong>. <br />
            • Ride ropeway / scenic cable car 🚠 <br />• Relax in an{" "}
            <strong>onsen (hot spring)</strong> ♨️
            <br />
            <br />
            <strong>Day 4 – Kyoto (Shrines & Geisha District)</strong> <br />•
            Visit <strong>Fushimi Inari Taisha</strong> (1,000 torii gates).{" "}
            <br />• Walk through <strong>Gion</strong> — traditional Geisha
            district. <br />
            <br />
            <strong>Day 5 – Kyoto (Arashiyama & Temples)</strong> <br />• Visit{" "}
            <strong>Arashiyama Bamboo Forest</strong> 🎋
            <br />• Explore <strong>Kiyomizu-dera</strong> and{" "}
            <strong>Golden Pavilion</strong> temples. <br />
            <br />
            <strong>Day 6 – Nara (Cultural Heritage)</strong> <br />• Meet
            friendly deer at <strong>Nara Deer Park</strong> 🦌 <br />• Visit{" "}
            <strong>Todai-ji Temple</strong> to see the Great Buddha statue.{" "}
            <br />
            <br />
            <strong>Day 7 – Osaka (Dotonbori & Castle)</strong> <br />• Visit{" "}
            <strong>Osaka Castle</strong>. <br />• Enjoy street food & nightlife
            at <strong>Dotonbori</strong> 🍜
            <br />
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(best universities in japan|colleges|college|universities|University|top colleges in japan|study in japan|japan university|japan scholarship|japanese higher education|universities japan)/i,
        response: (
          <span>
            🎓 Japan has many top-ranked universities known for research,
            engineering, technology, and innovation. <br />
            <br />
            Here are the top universities in Japan: <br />
            <br />• <strong>The University of Tokyo (東京大学)</strong> — No.1
            in Japan, globally respected. Ideal for science, engineering,
            politics & research. 🌏
            <br />
            <br />• <strong>Kyoto University</strong> — Known for Nobel
            Prize-winning research and advanced science programs. 🎖️
            <br />
            <br />• <strong>Osaka University</strong> — Strong in medicine,
            robotics, and AI. 🤖
            <br />
            <br />• <strong>Tokyo Institute of Technology</strong> — Best for
            engineering, technology, and innovation. ⚙️
            <br />
            <br />• <strong>Tohoku University</strong> — Leading in material
            science and space research. 🚀
            <br />
            <br />
            <strong>Scholarships for International Students:</strong> <br />
            • MEXT — Full scholarship (Tuition + Monthly Stipend + Travel) 🇯🇵
            <br />
            • JASSO — Support scholarship during study. <br />
            <br />
            Many universities offer courses in both <strong>
              Japanese
            </strong>{" "}
            and <strong>English</strong>.
          </span>
        ),
        action: () => setCurrentTopic("education"),
      },
      {
        regex:
          /(japan visa|how to get japan visa|visa|japan tourist visa|visa process japan|japan student visa)/i,
        response: (
          <span>
            🛂 Japan Visa Overview: <br />
            <br />
            Types of visas: <br />
            • Tourist Visa – Short-term travel <br />
            • Student Visa – For studying in Japanese universities/language
            schools <br />
            • Work Visa – For full-time jobs in Japan <br />
            <br />
            Tourist Visa Requirements: <br />
            • Passport, bank statement, travel itinerary, and flight/hotel
            bookings. <br />
            <br />
            Student Visa Requirements: <br />
            • Acceptance letter from school, financial proof, documents
            verification. <br />
            <br />
            Work Visa Requirements: <br />• Job offer from a Japan-based company
            (they sponsor the visa). <br />
            <br />
          </span>
        ),
        action: () => setCurrentTopic("visa"),
      },
      {
        regex:
          /(japan airport|tokyo airport|airport|haneda or narita|landing in japan|first time in japan|japan arrival guide)/i,
        response: (
          <span>
            🛬 Main Airports in Japan: <br />
            <br />• <strong>Tokyo – Narita (NRT)</strong> → International
            flights <br />• <strong>Tokyo – Haneda (HND)</strong> → Closer to
            city, more convenient <br />• <strong>Osaka – Kansai (KIX)</strong>{" "}
            → For Kyoto & Osaka region <br />
            <br />
            Arrival Steps: <br />
            1. Immigration & Passport Check <br />
            2. Luggage Collection <br />
            3. Customs Inspection <br />
            4. Get a SIM Card / WiFi Router 📶 <br />
            5. Purchase public transport card (Suica / ICOCA) 🚇 <br />
            <br />
            💡 Tip: Haneda is the easiest for first-time travelers since it's
            closer to central Tokyo.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /\b(IT jobs in japan|IT Jobs|IT|Engineer|Software|IT Job|Job in japan|Jobs|Software Engineer|software jobs|programmer jobs|developer|engineer)\b/i,
        response: (
          <span>
            👨‍💻 IT Jobs in Japan are in high demand! <br />
            <br />
            High-demand roles: <br />
            • Software Developer (Frontend / Backend / Full-Stack) <br />
            • Data Engineer / Data Scientist <br />
            • Cloud & DevOps Engineer <br />
            • AI / Machine Learning Engineer 🤖
            <br />
            <br />
            Skills valued in Japan: <br />
            • Python, Java, Go, React, Node.js <br />
            • AWS / Azure / GCP <br />
            • Docker, Kubernetes, CI/CD <br />
            <br />
            Japanese Language: Optional in global tech companies, recommended
            for local companies. <br />
            <br />
          </span>
        ),
        action: () => setCurrentTopic("jobs"),
      },
      {
        regex:
          /(work in japan|how to work in japan|find jos|find job|get a job|japan job search)/i,
        response: (
          <span>
            💼 Working in Japan: <br />
            <br />
            To work in Japan, you need a Work Visa, which is sponsored by an
            employer. <br />
            <br />
            Where to find jobs: <br />
            • websites: Indeed Japan, LinkedIn, Daijob, GaijinPot <br />
            • Networking & Internal referrals help a lot 🙌 <br />
            <br />
            Language Requirement: <br />• Many companies prefer{" "}
            <strong>JLPT N3 or N2</strong> knowledge. <br />
            • But in IT, sometimes Japanese is not required. <br />
            <br />
          </span>
        ),
        action: () => setCurrentTopic("jobs"),
      },
      {
        regex:
          /(shinkansen|bullet train|(japan )?high speed rail|japan rail|route|routes|jr pass|rail pass|(famous|scenic) train routes?|train travel|tokaido|sanyo|tohoku|kyushu|hokuriku|tokyo( to |[- ])osaka|tokyo( to |[- ])kyoto|osaka( to |[- ])fukuoka|tokyo( to |[- ])aomori|fukuoka( to |[- ])kagoshima|tokyo( to |[- ])tsuruga|tokyo( to |[- ])nagano|tokyo( to |[- ])kanazawa)/i,
        response: (
          <span>
            🚄 Japan's bullet trains (Shinkansen) are world-famous for speed,
            efficiency, and scenic routes. <br />
            <br />
            <strong>Top Famous Shinkansen Routes:</strong>
            <br />• <strong>Tokaido Shinkansen (Tokyo - Osaka)</strong> —
            Japan's busiest line, linking Tokyo, Nagoya, Kyoto & Osaka, with
            iconic views of Mount Fuji. 🌄
            <br />• <strong>Sanyo Shinkansen (Osaka - Fukuoka)</strong> —
            Connects Hiroshima & Fukuoka, great for history & culture. 🏯
            <br />• <strong>Tohoku Shinkansen (Tokyo - Aomori)</strong> —
            Northern route through scenic Tohoku, famous for natural beauty. 🍂
            <br />• <strong>Kyushu Shinkansen (Fukuoka - Kagoshima)</strong> —
            Covers major southern cities like Kumamoto & Kagoshima. 🌴
            <br />• <strong>Hokuriku Shinkansen (Tokyo - Tsuruga)</strong> —
            Links Tokyo to Nagano & Kanazawa, known for arts & local cuisine. 🎎
            <br />
            <br />
            <strong>Why They're Famous:</strong>
            <br />
            • Connect major cultural & economic hubs: Tokyo, Kyoto, Osaka,
            Hiroshima, Fukuoka.
            <br />
            • Stunning scenic routes: Mt. Fuji, countryside landscapes.
            <br />• Efficiency & history: Tokaido line was world's first
            high-speed rail, symbolizing modernity, comfort & punctuality. ⏱️
          </span>
        ),
        action: () => setCurrentTopic("transportation"),
      },
      {
        regex:
          /(islands of japan|japan islands|main islands of japan|how many islands japan|island|islands|japanese islands)/i,
        response: (
          <span>
            🏝️ Japan is an island nation made up of{" "}
            <strong>6,800+ islands</strong>, with four main islands forming the
            core of the country. <br />
            <br />
            <strong>Main Islands of Japan:</strong>
            <br />• <strong>Honshu</strong> — Largest island; home to Tokyo,
            Kyoto, Osaka & Mount Fuji. 🗻
            <br />• <strong>Hokkaido</strong> — Northern island, famous for
            snow, nature & cooler climate. ❄️
            <br />• <strong>Kyushu</strong> — Southern island, known for
            volcanoes, hot springs & Fukuoka. 🌋
            <br />• <strong>Shikoku</strong> — Smallest main island, famous for
            temples & pilgrimage routes. ⛩️
            <br />
            <br />
            <strong>Other Notable Island Groups:</strong>
            <br />• <strong>Okinawa (Ryukyu Islands)</strong> — Tropical beaches
            & unique culture. 🌴
            <br />• <strong>Sado Island</strong> — Cultural heritage & scenic
            beauty.
            <br />
            <br />
            These islands give Japan its diverse geography, culture, and
            climate.
          </span>
        ),
        action: () => setCurrentTopic("geography"),
      },
      {
        regex:
          /(japan lifestyle|Punctuality|lifestyle|customs|custom|japan customs|japanese traditions|life in japan|japan way of life|japanese etiquette|society|japan society)/i,
        response: (
          <span>
            🎌 <strong>Japanese culture</strong> is deeply rooted in respect,
            harmony (<em>wa</em>), discipline, and social responsibility. It
            beautifully blends ancient traditions with modern living. <br />
            <br />
            <strong>Key Cultural Values & Practices:</strong>
            <br />• <strong>Respect & Etiquette</strong> — Bowing, polite
            language, and humility 🙇
            <br />• <strong>Punctuality & Discipline</strong> — Being on time is
            a social norm ⏱️
            <br />• <strong>Cleanliness</strong> — Public spaces are kept clean;
            personal responsibility 🧹
            <br />• <strong>Traditional Arts</strong> — Tea ceremony,
            calligraphy, ikebana & martial arts 🍵
            <br />• <strong>Festivals (Matsuri)</strong> — Seasonal celebrations
            with food, dance & rituals 🎎
            <br />• <strong>Work & Society</strong> — Strong work ethics,
            teamwork, and loyalty to organizations 🏢
            <br />• <strong>Modern Lifestyle</strong> — Advanced technology
            balanced with cultural values 🤖
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(japan dos and donts|dos and donts in japan|dos and don'ts in japan|etiquette|etiquette|etiquettes|japanese etiquette|japan manners|manners|manner|rule|japan rules|culture shock japan|things to avoid in japan)/i,
        response: (
          <span>
            🇯🇵 Understanding Japanese <strong>dos & don’ts</strong> helps you
            respect local culture and avoid common mistakes. <br />
            <br />
            <strong>✅ Dos in Japan:</strong>
            <br />
            • Bow politely when greeting or thanking 🙇
            <br />
            • Be punctual — arriving late is considered rude ⏱️
            <br />
            • Remove shoes before entering homes & some restaurants 👟
            <br />
            • Speak softly in public places like trains 🚆
            <br />
            • Sort trash properly & follow rules 🗑️
            <br />
            <br />
            <strong>❌ Don’ts in Japan:</strong>
            <br />
            • Don’t talk loudly on public transport 🔇
            <br />
            • Don’t eat or walk while eating in busy streets 🚫🍔
            <br />
            • Don’t tip — it’s not part of Japanese culture 💴
            <br />
            • Don’t point directly at people 👆
            <br />
            • Don’t ignore queues — lining up is strictly followed 🚶‍♂️➡️🚶‍♀️
            <br />
            <br />
            Following these customs shows respect and helps you blend into
            Japanese society smoothly.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(japan transport|transport|train in japan|how to use jr pass|metro japan|suica card|transport card japan)/i,
        response: (
          <span>
            🚇 Japan has one of the best transportation systems in the world.{" "}
            <br />
            <br />
            • Local trains & metros run frequently and are very safe. <br />
            • Bullet trains (Shinkansen) connect major cities quickly. <br />
            <br />
            Useful Travel Cards: <br />• <strong>Suica / Pasmo</strong> → For
            buses, trains & convenience stores. <br />• <strong>JR Pass</strong>{" "}
            → Unlimited Shinkansen travel for tourists. <br />
            <br />
            💡 Tip: Google Maps works perfectly in Japan for train timings &
            platform numbers.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(indian restaurant in japan|indian restaurant|indian restaurants|indian food|indian food tokyo|best indian restaurants|nirvanam tokyo|erick south|spice lab tokyo|dhaba india|ashoka tokyo)/i,
        response: (
          <span>
            🍛 Japan, especially Tokyo, has many popular Indian restaurants
            offering diverse flavors and Halal options. <br />
            <br />
            <strong>Top & Highly-Rated Indian Restaurants in Tokyo:</strong>
            <br />• <strong>Nirvanam</strong> (Kamiyacho, Ginza, Toranomon) —
            North & South Indian dishes, Halal certified. 🌟
            <br />• <strong>Erick South (Yaesu)</strong> — Authentic,
            well-balanced Indian cuisine near Tokyo Station. 🥘
            <br />• <strong>Spice Lab Tokyo</strong> — Modern Indian cuisine
            with a Japanese twist, fine dining experience. 🍴
            <br />• <strong>Dhaba India</strong> — Traditional Indian fare.{" "}
            <br />• <strong>Ginza Nair's</strong> — Classic Indian spot in
            Ginza. <br />• <strong>AnnAm Indian Restaurant (Ginza)</strong> —
            Halal, Vegetarian, Jain & Gluten-Free options. <br />•{" "}
            <strong>Ashoka (Hilton Tokyo)</strong> — Conveniently located,
            authentic meals. <br />• <strong>Nandhini (Toranomon)</strong> —
            Popular choice for regional Indian dishes. <br />
            <br />
            <strong>Tips for Finding More:</strong>
            <br />• Check <strong>JNTO</strong> (Japan National Tourism
            Organization) for listings.
            <br />• Community groups like “Indians in Japan” on Facebook share
            favorites & hidden gems. 📌
          </span>
        ),
        action: () => setCurrentTopic("food"),
      },
      {
        regex:
          /(anime places in japan|anime|anime pilgrimage|otaku places japan|visit anime spots japan|anime fan japan trip)/i,
        response: (
          <span>
            🎌 Anime Fan Must-Visit Places: <br />
            <br />• <strong>Akihabara (Tokyo)</strong> → Anime shops, arcades &
            merch paradise 🎮
            <br />• <strong>Ghibli Museum</strong> (Tokyo) → A magical Studio
            Ghibli world 🌱
            <br />• <strong>Pokémon Center Stores</strong> → Special merch,
            plushies & events ⚡<br />•{" "}
            <strong>Demon Slayer / Your Name film locations</strong> →
            Real-world pilgrimage spots! <br />
            <br />
          </span>
        ),
        action: () => setCurrentTopic("anime"),
      },
      {
        regex:
          /(what not to do in japan|japan etiquette|japan manners|taboos in japan|japan culture rules)/i,
        response: (
          <span>
            🚫 Important Cultural Manners in Japan: <br />
            <br />
            • Don’t talk loudly on trains. Trains are quiet places 🤫
            <br />
            • Don’t eat while walking on the street (considered messy) 🍙
            <br />
            • Don’t enter homes or temples with shoes — remove them 👟➡️👣
            <br />
            • Don’t point at people or objects using your finger ☝️
            <br />
            • Don’t tip in restaurants — tipping is not part of culture 💴
            <br />
            <br />
            Being polite and respectful goes a long way in Japan ✨
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },

      {
        regex:
          /(history of japan|japanese history|ancient japan|samurai history|edo period|meiji restoration|japan past|historical japan|feudal japan|tokugawa period)/i,
        response: (
          <span>
            📜 The <strong>History of Japan</strong> from 1400 to present:{" "}
            <br />
            <br />– <strong>Muromachi Period (1336–1573)</strong>: Rise of Zen
            culture, tea ceremony, and civil wars among feudal lords. <br />–{" "}
            <strong>Azuchi–Momoyama Period (1573–1603)</strong>: Unification of
            Japan under Oda Nobunaga and Toyotomi Hideyoshi, first contact with
            Europeans. <br />– <strong>Edo Period (1603–1868)</strong>: Tokugawa
            shogunate rule, peace and stability, strict social classes, and
            isolation from the world (sakoku). <br />–{" "}
            <strong>Meiji Restoration (1868–1912)</strong>: End of samurai rule,
            modernization, industrialization, and Western influence. <br />–{" "}
            <strong>Taisho Period (1912–1926)</strong>: Growth of democracy,
            culture, and modernization. <br />–{" "}
            <strong>Showa Period (1926–1989)</strong>: WWII and defeat (1945),
            followed by U.S. occupation and post-war economic miracle. <br />–{" "}
            <strong>Heisei Period (1989–2019)</strong>: Economic stagnation
            after the bubble burst, 2011 earthquake & tsunami, and global tech
            growth. <br />– <strong>Reiwa Period (2019–Present)</strong>: Era
            under Emperor Naruhito, focusing on modernization, challenges of
            aging society, and cultural influence. <br />
            <br />
            🇯🇵 Japan’s modern history reflects{" "}
            <strong>resilience, recovery, and innovation</strong> 🌸.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      // Geography of Japan
      {
        regex:
          /(geography of japan|islands|island|where is japan|location of japan|japan location|japan map|is japan an island)/i,
        response: (
          <span>
            🗾 Japan is an <strong>island nation</strong> in East Asia, located
            in the Pacific Ocean to the east of China and Korea. It is made up
            of <strong>four main islands</strong> — <em>Honshu</em> (the largest
            and most populated), <em>Hokkaido</em> (known for its cold climate
            and natural beauty), <em>Kyushu</em> (famous for hot springs and
            volcanoes), and <em>Shikoku</em> (renowned for its temples and
            pilgrimage routes) — along with{" "}
            <strong>over 6,800 smaller islands</strong>. <br />
            <br />
            The country stretches in a long arc across the Pacific, giving it{" "}
            <strong>diverse climates</strong> — from snowy winters in the north
            to subtropical beaches in Okinawa. 🌸🏔️🏝️
          </span>
        ),
        action: () => setCurrentTopic("geography"),
      },
      {
        regex:
          /\b(japan india relations|india japan relations|japan and india relations)\b/i,
        response: (
          <span>
            🇮🇳🇯🇵 Japan and India have a strong and friendly relationship, dating
            back to the establishment of diplomatic relations in 1952. Key
            aspects include:
            <br />
            <br />- <strong>Economic Ties:</strong> Japan is a major investor in
            India, especially in infrastructure projects like the
            Mumbai-Ahmedabad bullet train.
            <br />- <strong>Cultural Exchange:</strong> There is a growing
            interest in each other's cultures, with Japanese anime and cuisine
            popular in India, and Indian films and yoga gaining traction in
            Japan.
            <br />- <strong>Strategic Partnership:</strong> Both countries are
            part of the Quad (along with the US and Australia) and share common
            interests in maritime security and a free and open Indo-Pacific.
          </span>
        ),
        action: () => setCurrentTopic("relations"),
      },

      // Population of Japan
      {
        regex:
          /(population of japan|how many people live in japan|japan population|people in japan)/i,
        response: (
          <span>
            👥 Japan has a population of around{" "}
            <strong>124 million people (2025)</strong>, making it one of the
            most populated countries in the world. However, it is also facing an{" "}
            <strong>aging population challenge</strong>.
          </span>
        ),
        action: () => setCurrentTopic("society"),
      },

      // Currency of Japan
      {
        regex:
          /(currency of japan|japan currency|what is yen|money in japan|japan money)/i,
        response: (
          <span>
            💴 The official currency of Japan is the{" "}
            <strong>Japanese Yen (¥)</strong>. It is one of the most traded
            currencies in the world.
          </span>
        ),
        action: () => setCurrentTopic("economy"),
      },

      // Technology of Japan
      {
        regex:
          /(japan technology|is japan advanced|tech in japan|robots in japan|innovation in japan)/i,
        response: (
          <span>
            🤖 Japan is known for its <strong>advanced technology</strong> —
            robotics, bullet trains, gaming consoles, and world-famous companies
            like Sony, Toyota, and Nintendo.
          </span>
        ),
        action: () => setCurrentTopic("technology"),
      },

      // Religion in Japan
      {
        regex:
          /(religion in japan|cast|caste|religion|religion of japan|japan religion|shinto|buddhism|japanese beliefs|faith in japan)/i,
        response: (
          <span>
            ⛩️ The main religions in Japan are <strong>Shinto</strong> (native
            spirituality) and <strong>Buddhism</strong>. Most Japanese people
            follow a mix of both traditions.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },

      // Japanese Festivals
      {
        regex:
          /(festivals in japan|japanese festivals|matsuri|famous festivals in japan)/i,
        response: (
          <span>
            🎉 Japan celebrates many colorful{" "}
            <strong>festivals (matsuri)</strong>. Famous ones include{" "}
            <strong>Gion Matsuri (Kyoto)</strong>,{" "}
            <strong>Nebuta Matsuri (Aomori)</strong>, and{" "}
            <strong>Tanabata (Star Festival)</strong>.
          </span>
        ),
        action: () => setCurrentTopic("festivals"),
      },

      // Education in Japan
      {
        regex:
          /(education in japan|japanese schools|study in japan|japan education system)/i,
        response: (
          <span>
            🎓 Japan has a strong <strong>education system</strong>. Students
            attend elementary, junior high, and high school, with university
            being optional. Discipline, teamwork, and hard work are highly
            emphasized.
          </span>
        ),
        action: () => setCurrentTopic("education"),
      },

      // Work culture in Japan
      {
        regex:
          /(work culture in japan|company|companies|work|working in japan|office life japan)/i,
        response: (
          <span>
            💼 Japan’s work culture is known for{" "}
            <strong>dedication, discipline, and teamwork</strong>. However, long
            working hours are common, and the concept of{" "}
            <strong>“lifetime employment”</strong>
            has been part of traditional Japanese companies.
          </span>
        ),
        action: () => setCurrentTopic("work"),
      },

      // Best time to visit Japan
      {
        regex:
          /(best time to visit japan|when to visit japan|japan seasons|japan travel season)/i,
        response: (
          <span>
            🌸 The best times to visit Japan are{" "}
            <strong>spring (March–May)</strong>
            for cherry blossoms 🌸 and{" "}
            <strong>autumn (September–November)</strong> for colorful fall
            leaves 🍁.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(japan economy|rich country japan|japan gdp|japan industries|japan technology|japan export)/i,
        response: (
          <span>
            💹 Japan has the <strong>3rd largest economy</strong> in the world.
            – Famous for cars 🚗 (Toyota, Honda, Nissan). <br />
            – Electronics 💻 (Sony, Panasonic). <br />– Robotics & anime exports
            🤖🎌. It’s a mix of tradition & cutting-edge innovation.
          </span>
        ),
        action: () => setCurrentTopic("economy"),
      },

      // Travel
      {
        regex:
          /(travel to japan|best places in japan|tokyo attractions|kyoto sightseeing|osaka travel guide|things to do in japan)/i,
        response: (
          <span>
            🗾 Must-visit places in Japan: – <strong>Tokyo</strong>: Skytree,
            Shibuya Crossing, anime culture. <br />– <strong>Kyoto</strong>:
            Temples, geisha districts, bamboo forest. <br />–{" "}
            <strong>Osaka</strong>: Street food, Universal Studios. <br />–{" "}
            <strong>Hokkaido</strong>: Snow, skiing, hot springs. <br />–{" "}
            <strong>Okinawa</strong>: Beaches & tropical vibes. 🏖️
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(hiroshima bomb|war|atom bomb|atom|hiroshima attack|atomic bomb hiroshima|ww2 hiroshima|bombing of hiroshima|hiroshima tragedy|hiroshima nuclear bomb)/i,
        response: (
          <span>
            ☢️ The <strong>Hiroshima bombing</strong> took place on{" "}
            <strong>August 6, 1945</strong>, during World War II. <br />
            <br />– The U.S. dropped an atomic bomb named{" "}
            <strong>“Little Boy”</strong>. <br />– Around{" "}
            <strong>140,000 people</strong> died by the end of 1945. <br />–
            Hiroshima became the first city in history to suffer a nuclear
            attack. <br />– Today, it stands as a symbol of{" "}
            <strong>peace and anti-nuclear advocacy</strong>. <br />
            <br />
            Hiroshima’s <strong>Peace Memorial Park</strong> honors the victims
            and promotes global peace 🌍.
          </span>
        ),
        action: () => setCurrentTopic("history"),
      },

      {
        regex:
          /(nagasaki bomb|nagasaki|world war|nagasaki attack|atomic bomb nagasaki|ww2 nagasaki|bombing of nagasaki|nagasaki tragedy|nagasaki nuclear bomb)/i,
        response: (
          <span>
            ☢️ The <strong>Nagasaki bombing</strong> happened on{" "}
            <strong>August 9, 1945</strong>, three days after Hiroshima. <br />
            <br />– The bomb was called <strong>“Fat Man”</strong>. <br />–
            Around <strong>74,000 people</strong> died by the end of 1945.{" "}
            <br />– The attack contributed to Japan’s decision to surrender,
            ending World War II. <br />– Today, Nagasaki is known for its{" "}
            <strong>Peace Park</strong> and <strong>Atomic Bomb Museum</strong>,
            spreading a message of peace. <br />
            <br />
            The tragedy serves as a reminder of the horrors of nuclear war.
          </span>
        ),
        action: () => setCurrentTopic("history"),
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
            🌸 Cherry Blossoms (March – April): Famous in Tokyo, Kyoto, Osaka,
            and Hokkaido.
            <br />
            🎆 Summer Festivals (July – August): Fireworks, Gion Matsuri,
            Tanabata.
            <br />
            🍁 Autumn Leaves (October – November): Beautiful in Kyoto, Nara,
            Nikko.
            <br />
            ❄️ Winter (December – February): Sapporo Snow Festival, skiing in
            Hokkaido, hot springs in Hakone.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(what\s+is\s+tempura|tell\s+me\s+about\s+tempura|define\s+tempura)/i,
        response:
          "🍤 Tempura is a Japanese dish of seafood or vegetables lightly coated in batter and deep-fried until crispy. It's often served with dipping sauce or over rice/noodles.",
      },
      {
        regex:
          /(how\s+to\s+make\s+tempura|tempura\s+recipe|steps\s+to\s+prepare\s+tempura)/i,
        response:
          "To make tempura: 1️⃣ Prepare a light batter with flour, egg, and ice-cold water. 2️⃣ Dip vegetables or seafood. 3️⃣ Deep-fry until golden and crisp.",
      },
      {
        regex:
          /(types\s+of\s+tempura|different\s+tempura\s+ingredients|popular\s+tempura\s+items)/i,
        response:
          "Common tempura items include shrimp, sweet potato, pumpkin, eggplant, and green beans. Seasonal veggies are often used too!",
      },
      {
        regex:
          /(what\s+is\s+takoyaki|tell\s+me\s+about\s+takoyaki|define\s+takoyaki)/i,
        response:
          "🐙 Takoyaki are ball-shaped snacks made from batter filled with diced octopus, tempura scraps, pickled ginger, and green onions, cooked in a special pan.",
      },
      {
        regex:
          /(how\s+to\s+make\s+takoyaki|takoyaki\s+recipe|steps\s+to\s+prepare\s+takoyaki)/i,
        response:
          "Takoyaki recipe: 1️⃣ Make a light batter. 2️⃣ Pour into a takoyaki pan. 3️⃣ Add octopus, ginger, green onions. 4️⃣ Rotate until golden brown. Serve with takoyaki sauce, mayo, and bonito flakes.",
      },
      {
        regex: /(takoyaki\s+origin|where\s+did\s+takoyaki\s+come\s+from)/i,
        response:
          "Takoyaki originated in Osaka in the 1930s and remains a popular street food across Japan.",
      },
      {
        regex: /(what\s+is\s+sushi|tell\s+me\s+about\s+sushi|define\s+sushi)/i,
        response:
          "🍣 Sushi is a traditional Japanese dish made with vinegared rice and fresh ingredients such as raw fish, seafood, or vegetables. It's often served with soy sauce, wasabi, and pickled ginger.",
      },
      {
        regex:
          /(how\s+to\s+make\s+sushi|sushi\s+recipe|steps\s+to\s+prepare\s+sushi)/i,
        response:
          "To make sushi at home: 1️⃣ Cook and season sushi rice with vinegar, sugar, and salt. 2️⃣ Place rice on a nori sheet, add fillings like fish, cucumber, or avocado. 3️⃣ Roll tightly, slice, and serve with soy sauce & wasabi.",
      },
      {
        regex:
          /(different\s+types\s+of\s+sushi|kinds\s+of\s+sushi|varieties\s+of\s+sushi)/i,
        response:
          "Popular sushi types include Nigiri (rice with fish on top), Maki (rolled sushi), Temaki (hand rolls), and Sashimi (sliced raw fish without rice).",
      },
      {
        regex:
          /(what\s+is\s+ramen|tell\s+me\s+about\s+ramen|ramen|define\s+ramen)/i,
        response:
          "🍜 Ramen is a Japanese noodle soup dish with wheat noodles served in a flavorful broth. Common bases are miso, shoyu (soy sauce), tonkotsu (pork bone), and shio (salt).",
      },
      {
        regex:
          /(how\s+to\s+make\s+ramen|noodles|noodle|ramen\s+recipe|steps\s+to\s+prepare\s+ramen)/i,
        response:
          "Basic ramen steps: 1️⃣ Boil noodles. 2️⃣ Prepare broth (soy sauce, miso, or tonkotsu). 3️⃣ Add toppings like boiled egg, pork slices, seaweed, and green onions.",
      },
      {
        regex:
          /(types\s+of\s+ramen|different\s+ramen\s+styles|varieties\s+of\s+ramen)/i,
        response:
          "The main ramen types are Shoyu (soy sauce), Miso, Shio (salt), and Tonkotsu (pork bone). Each region of Japan has its own twist!",
      },
      {
        regex:
          /(what\s+is\s+okonomiyaki|tell\s+me\s+about\s+okonomiyaki|define\s+okonomiyaki)/i,
        response:
          "🥢 Okonomiyaki is a savory Japanese pancake made with flour, eggs, cabbage, and a variety of toppings such as pork, seafood, and sauces.",
      },
      {
        regex:
          /(how\s+to\s+make\s+okonomiyaki|okonomiyaki\s+recipe|steps\s+to\s+prepare\s+okonomiyaki)/i,
        response:
          "To make okonomiyaki: 1️⃣ Mix flour, egg, shredded cabbage, and water. 2️⃣ Cook like a pancake. 3️⃣ Add toppings like pork slices, sauce, mayo, and bonito flakes.",
      },
      {
        regex:
          /(types\s+of\s+okonomiyaki|hiroshima\s+vs\s+osaka\s+okonomiyaki)/i,
        response:
          "The two main styles are Osaka-style (all ingredients mixed together) and Hiroshima-style (layered with noodles).",
      },
      {
        regex:
          /(what\s+is\s+matcha\s+dessert|tell\s+me\s+about\s+matcha\s+desserts|define\s+matcha\s+desserts)/i,
        response:
          "🍵 Matcha desserts are sweets made with Japanese green tea powder (matcha). Popular ones include matcha ice cream, mochi, cakes, and cookies.",
      },
      {
        regex:
          /(how\s+to\s+make\s+matcha\s+ice\s+cream|matcha\s+dessert\s+recipe|steps\s+to\s+prepare\s+matcha\s+desserts)/i,
        response:
          "To make matcha ice cream: 1️⃣ Whisk matcha powder with warm water. 2️⃣ Mix with cream, milk, sugar. 3️⃣ Freeze or churn until creamy.",
      },
      {
        regex:
          /(benefits\s+of\s+matcha|why\s+eat\s+matcha\s+desserts|matcha\s+health\s+benefits)/i,
        response:
          "Matcha is rich in antioxidants, boosts focus, and has a calming effect thanks to L-theanine. Matcha desserts are both tasty and healthy!",
      },
      {
        regex:
          /(cuisine|eat|foods|restaurant|cuisines|ramen|sushi|dish|dishes|meal|meals|yummy|delicious|tasty|what to eat|what should i eat|Edamame|vegetable|sushi|tempura|veggies|miso|soup|tofu dishes|soba noodles|matcha|sweets)/i,
        response: (
          <span>
            We have a dedicated page for Japanese cuisine. Check it out here:{" "}
            <Link to="/cuisine" className="text-blue-500 hover:underline">
              Cuisines
            </Link>
            <br /> <br />
            Kindly click on the highlighted <strong>Cuisines</strong> link
            above.
          </span>
        ),
        action: () => setCurrentTopic("food"),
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
            presentation, and balance of flavors. To explore this further, we
            have a dedicated page for Japanese cuisine. Check it out here:{" "}
            <Link to="/cuisine" className="text-blue-500 hover:underline">
              Cuisines
            </Link>
            <br /> <br />
            Kindly click on the highlighted <strong>Cuisines</strong> link
            above.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(cuisine|eat|foods|restaurant|cuisines|ramen|sushi|dish|dishes|meal|meals|yummy|delicious|tasty|what to eat|what should i eat)/i,
        response: (
          <span>
            We have a dedicated page for Japanese cuisine. Check it out here:{" "}
            <Link to="/cuisine" className="text-blue-500 hover:underline">
              Cuisines
            </Link>
            <br /> <br />
            Kindly click on the highlighted <strong>Cuisines</strong> link
            above.
          </span>
        ),
        action: () => setCurrentTopic("food"),
      },
      {
        regex: /(hmm+|hm+|huh+)/i,
        response: (
          <span>
            Hmm 🤔 Got it! Feel free to ask me something about Japan 🇯🇵 or the
            Nihongo Journey website.
          </span>
        ),
        action: () => setCurrentTopic("general"),
      },
      {
        regex: /(alright)/i,
        response: (
          <span>
            Okay 👍 Let me know if you’d like to explore Japan’s culture, food,
            travel, or language learning.
          </span>
        ),
        action: () => setCurrentTopic("general"),
      },
      {
        regex: /(nice+|cool+|great+|awesome+)/i,
        response: (
          <span>
            That’s nice 😃 Want me to share something interesting about Japan’s
            traditions, places, or food?
          </span>
        ),
        action: () => setCurrentTopic("general"),
      },
      {
        regex: /(good+|fine+|great+)/i,
        response: (
          <span>
            Glad to hear that! 🌸 Would you like to learn something new about
            Japan today?
          </span>
        ),
        action: () => setCurrentTopic("general"),
      },
      {
        regex: /(thanks+|thank\s+you+|thx+)/i,
        response: (
          <span>
            You’re welcome 🙏 Happy to help! Keep exploring Nihongo Journey for
            all things Japan.
          </span>
        ),
        action: () => setCurrentTopic("general"),
      },
      {
        regex: /(bye+|goodbye+|see\s+ya+)/i,
        response: (
          <span>
            Sayonara (Bye) 👋 Have a great day! Come back anytime to learn more
            about Japan 🇯🇵.
          </span>
        ),
        action: () => setCurrentTopic("general"),
      },
      {
        regex:
          /(currency|money|yen|japanese currency|what is used in japan for money)/i,
        response: (
          <span>
            Japan’s currency is the <strong>Japanese Yen (¥)</strong>. Coins
            come in 1, 5, 10, 50, 100, and 500 yen, while banknotes are in
            1,000, 5,000, and 10,000 yen. 💴
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(capital|capital of japan|tokyo capital|what is the capital of japan)/i,
        response: (
          <span>
            The capital of Japan is <strong>Tokyo 🏙️</strong>, one of the most
            vibrant and modern cities in the world, blending skyscrapers with
            ancient temples.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(language|japanese language|official language|which language in japan)/i,
        response: (
          <span>
            The official language of Japan is{" "}
            <strong>Japanese (日本語 / Nihongo)</strong>. 🗣️ <br />
            <br />
            It is spoken by the vast majority of the population and is known for
            its <strong>three writing systems</strong>: <em>Hiragana</em> (used
            for native words and grammar), <em>Katakana</em> (used for foreign
            words and names), and <em>Kanji</em> (Chinese characters that
            represent meaning). <br />
            <br />
            Japanese has a rich system of{" "}
            <strong>honorific speech (keigo)</strong>, which reflects respect
            and social hierarchy in communication. It also has many regional{" "}
            <strong>dialects (hōgen)</strong>, such as Kansai-ben in Osaka and
            Kyoto, and Tohoku-ben in northern Japan. <br />
            <br />
            While <strong>English is taught in schools</strong> and commonly
            used in major cities, Japanese remains the heart of everyday life,
            business, culture, and traditions in Japan. 🌸
          </span>
        ),
        action: () => setCurrentTopic("language"),
      },
      {
        regex: /(population|how many people live in japan|japan population)/i,
        response: (
          <span>
            Japan’s population is about <strong>124 million people</strong>. 🇯🇵
            It’s the 11th most populous country in the world.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex: /(technology|japan technology|is japan advanced|tech in japan)/i,
        response: (
          <span>
            Japan is famous for its cutting-edge technology 🤖 — from robotics
            and bullet trains 🚄 to world-class electronics and innovations.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(festivals|japanese festivals|matsuri|festivals in japan|traditional festivals)/i,
        response: (
          <span>
            Japan celebrates many festivals 🎉 known as <strong>Matsuri</strong>
            , such as <em>Gion Matsuri</em> in Kyoto, <em>Awa Odori</em> in
            Tokushima, and
            <em>Nebuta Matsuri</em> in Aomori.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(sports in japan|japan national sport|sumo|what sports japan play)/i,
        response: (
          <span>
            The national sport of Japan is <strong>Sumo Wrestling</strong> 🤼.
            Other popular sports include baseball ⚾, soccer ⚽, and martial
            arts 🥋 like judo and karate.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex: /(weather|climate|seasons in japan|japan weather)/i,
        response: (
          <span>
            Japan has four distinct seasons 🌸☀️🍁❄️. Spring is famous for
            cherry blossoms, summer is hot and humid, autumn brings colorful
            leaves, and winter has snow in northern regions like Hokkaido.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(education|schools in japan|japan education system|study in japan)/i,
        response: (
          <span>
            Japan’s education system is highly regarded 🎓. Students attend 6
            years of elementary, 3 years of junior high, and 3 years of high
            school. Many also attend university or vocational schools.
          </span>
        ),
        action: () => setCurrentTopic("education"),
      },
      {
        regex: /(anime|manga|japanese anime|popular anime|japan cartoons)/i,
        response: (
          <span>
            Japan is the birthplace of <strong>Anime</strong> 🎬 and
            <strong>Manga</strong> 📚. Famous titles include <em>Naruto</em>,{" "}
            <em>One Piece</em>, <em>Attack on Titan</em>, and{" "}
            <em>Demon Slayer</em>.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(prime minister of japan|japan leader|who leads japan|japan government)/i,
        response: (
          <span>
            Japan is a <strong>constitutional monarchy</strong> 👑 with an
            Emperor as the symbolic head of state. The government is led by the
            <strong> Prime Minister</strong>, who is the head of government.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(mount fuji|fuji-san|highest mountain in japan|famous mountain)/i,
        response: (
          <span>
            <strong>Mount Fuji 🗻</strong> is Japan’s highest mountain (3,776m)
            and an active volcano. It’s a sacred symbol of Japan and a popular
            climbing destination.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(shinkansen|bullet train|train|top speed|speed|trains|japan fast train|train in japan)/i,
        response: (
          <span>
            The <strong>Shinkansen 🚄</strong>, or bullet train, connects major
            cities like Tokyo, Kyoto, and Osaka at speeds of up to 320 km/h,
            offering punctual and comfortable travel.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(religion in japan|buddhism|shinto|japan religion|religions|god|gods|worship|worships|shrines|temple|temples|shrine|beliefs in japan)/i,
        response: (
          <span>
            ⛩️ The two main religions in Japan are <strong>Shinto</strong> and{" "}
            <strong>Buddhism</strong>, and many Japanese people practice a blend
            of both. <br />
            <br />– <strong>Shinto (神道)</strong>: Japan’s indigenous
            spirituality, focused on the worship of <em>kami</em> (spirits or
            deities) found in nature, ancestors, and sacred places. Shinto
            emphasizes <strong>purity, rituals, and festivals</strong>
            (matsuri) at shrines, celebrating the harmony between people and
            nature. <br />
            <br />– <strong>Buddhism (仏教)</strong>: Introduced from China and
            Korea in the 6th century, Buddhism in Japan teaches the path to
            enlightenment through compassion, meditation, and understanding
            impermanence. It plays a major role in
            <strong>funerals, memorials, and temple practices</strong>. <br />
            <br />
            Together, Shinto and Buddhism shape Japan’s{" "}
            <strong>culture, traditions, and daily life</strong>, where people
            often visit <em>shrines</em> for celebrations like New Year’s and{" "}
            <em>temples</em> for ancestral remembrance. 🌸
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex: /(samurai|samurai warriors|who were samurai|samurai history)/i,
        response: (
          <span>
            The <strong>Samurai 🗡️</strong> were the warrior class of feudal
            Japan, known for their strict code of honor (<em>Bushido</em>). They
            played a major role in Japanese history for centuries.
          </span>
        ),
        action: () => setCurrentTopic("history"),
      },
      {
        regex: /(geisha|who are geisha|geisha in japan|traditional geisha)/i,
        response: (
          <span>
            <strong>Geisha 👘</strong> are traditional Japanese female
            entertainers skilled in classical music, dance, and conversation.
            They are cultural icons, especially in Kyoto.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex: /(economy of japan|japan gdp|japan economy|is japan rich)/i,
        response: (
          <span>
            Japan has the <strong>third-largest economy</strong> in the world
            💹. It is known for advanced industries like automobiles 🚗,
            robotics 🤖, and electronics 📱.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(working in japan|japan work culture|work culture|japan's work culture|japanese offices)/i,
        response: (
          <span>
            Japan is famous for its <strong>work culture</strong> 💼 —
            disciplined, punctual, and team-oriented. Overtime is common, but
            companies are now focusing more on work-life balance.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex: /(japan flag|flag of japan|hinomaru|national flag)/i,
        response: (
          <span>
            The flag of Japan is called the <strong>Hinomaru</strong> 🇯🇵. It has
            a red circle representing the sun on a white background.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(japan army|self defense forces|military in japan|japan defence)/i,
        response: (
          <span>
            Japan’s military is called the{" "}
            <strong>Japan Self-Defense Forces (JSDF)</strong> 🪖. Since World
            War II, it focuses mainly on defense and peacekeeping missions.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(best time to visit japan|visit japan|visit|japan travel|when to visit japan|japan seasons travel)/i,
        response: (
          <span>
            The <strong>best times to visit Japan</strong> are spring 🌸
            (March–May, cherry blossoms) and autumn 🍁 (September–November,
            colorful leaves). Winters ❄️ are great for skiing in Hokkaido, and
            summers ☀️ have lively festivals.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(visa for japan|visa in japan|visa|do i need visa for japan|travel visa japan)/i,
        response: (
          <span>
            Most travelers need a <strong>tourist visa</strong> to visit Japan
            🛂, unless they are from visa-exempt countries. Always check with
            the Japanese embassy in your country before traveling.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex: /(safety in japan|is japan safe|japan crime rate)/i,
        response: (
          <span>
            Japan is one of the <strong>world’s safest countries</strong> 🌍.
            Crime rates are very low, and people often leave belongings
            unattended. Still, always take basic precautions when traveling.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(japanese houses|tatami|fusuma|genkan|house|houses|homes in japan|traditional japanese house)/i,
        response: (
          <span>
            Traditional Japanese houses 🏠 often feature{" "}
            <strong>tatami mats</strong>, sliding doors (<em>fusuma</em>), and a{" "}
            <strong>genkan</strong> (entrance area to remove shoes 👞). Modern
            homes mix Western and Japanese styles.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(japanese tea ceremony|matcha tea ceremony|tea|green tea|tea ceremony|tea culture|chanoyu|chado)/i,
        response: (
          <span>
            The <strong>Japanese tea ceremony 🍵</strong>, known as
            <em>Chanoyu</em> or <em>Chadō</em>, is a cultural ritual of
            preparing and serving matcha (green tea). It emphasizes harmony,
            respect, purity, and tranquility.
          </span>
        ),
        action: () => setCurrentTopic("traditions"),
      },
      {
        regex: /(ninja|who were ninja|ninja in japan|shinobi)/i,
        response: (
          <span>
            <strong>Ninja (Shinobi) 🥷</strong> were covert agents in feudal
            Japan known for espionage, strategy, and stealth. Unlike samurai,
            they worked in secrecy rather than open combat.
          </span>
        ),
        action: () => setCurrentTopic("history"),
      },
      {
        regex:
          /(japan economy rank|economy|is japan developed|japan development)/i,
        response: (
          <span>
            Japan is a <strong>highly developed country</strong> 🌍 with the
            world’s <strong>third-largest economy</strong>. It is known for
            manufacturing, technology, and global trade.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(transport in japan|trains|public transport japan|metro japan|trains in japan)/i,
        response: (
          <span>
            Japan has one of the world’s best{" "}
            <strong>public transport systems 🚉</strong>. Trains and subways are
            punctual ⏰, clean, and efficient. The
            <em>IC cards</em> like Suica and Pasmo make traveling easy.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(currency exchange japan|pay in japan|money in japan|cash or card japan)/i,
        response: (
          <span>
            Japan uses the <strong>Yen (¥)</strong>. While cards 💳 are
            increasingly accepted, <strong>cash 💴 is still king</strong> in
            many shops, markets, and rural areas.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(japan earthquake|earthquakes|earthquake in japan|earthquake|is japan earthquake prone|earthquake safety japan)/i,
        response: (
          <span>
            Japan lies on the Pacific “Ring of Fire” 🌏, so earthquakes are
            common. Buildings are designed with advanced safety systems, and
            locals practice regular disaster drills.
          </span>
        ),
        action: () => setCurrentTopic("facts"),
      },
      {
        regex:
          /(japan geography|mountains|mountain|islands|mountains in japan|japan islands|japan nature|japan landscape|volcanoes in japan)/i,
        response: (
          <span>
            Japan is an island nation 🌏 made up of 4 main islands –{" "}
            <b>Honshu</b>, <b>Hokkaido</b>, <b>Kyushu</b>, and <b>Shikoku</b> –
            plus thousands of smaller islands.
            <br />
            <br />
            ⛰️ Famous mountains: <b>Mount Fuji</b>, <b>Mount Tate</b>,{" "}
            <b>Mount Haku</b>. 🌋 Active volcanoes: Japan has over 100, making
            it part of the “Ring of Fire.” 🍁 Nature highlights: cherry blossoms
            in spring, autumn leaves in fall, snow in Hokkaido.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(festivals in japan|japan matsuri|japanese festivals|popular festivals|traditional festivals)/i,
        response: (
          <span>
            Japan celebrates hundreds of colorful festivals 🎉 known as{" "}
            <b>matsuri</b>.
            <br />
            <br />
            🌸 <b>Hanami</b> – cherry blossom viewing in spring. 🎆{" "}
            <b>Sumidagawa Fireworks Festival</b> – Tokyo’s summer fireworks. 👺{" "}
            <b>Gion Matsuri</b> (Kyoto) – one of the most famous processions. ❄️{" "}
            <b>Sapporo Snow Festival</b> – giant ice sculptures in Hokkaido. 🎎{" "}
            <b>Hina Matsuri</b> – Girls’ Day with ornamental dolls.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(japan history|samurai history|history|edo|samurai|meiji|meiji restoration|edo period|meiji restoration|history of japan)/i,
        response: (
          <span>
            Japan has a rich history stretching back thousands of years 📜.
            <br />
            <br />
            ⚔️ <b>Samurai & Shogunate</b> ruled during the feudal Edo period
            (1603–1868). 🏯 The <b>Meiji Restoration</b> (1868) modernized
            Japan. 🌸 Ancient capitals: <b>Nara</b> and <b>Kyoto</b>. 🌏
            Post-WWII: Japan rebuilt into a modern global power.
          </span>
        ),
        action: () => setCurrentTopic("history"),
      },
      {
        regex:
          /(technology in japan|bullet trains|technology|robotics|robots|robots in japan|vending machines|japan tech|modern japan|japan innovation|futuristic japan|robot in japan)/i,
        response: (
          <span>
            Japan is famous for blending tradition with futuristic innovation
            🤖.
            <br />
            <br />
            🚄 <b>Shinkansen (bullet trains)</b> – world’s fastest & safest
            trains. 🤖 <b>Robotics</b> – Japan leads in humanoid and industrial
            robots. 📱 <b>Sony, Nintendo, Toyota</b> – global tech &
            manufacturing giants. 🏙️ Cities like <b>Tokyo</b> showcase neon
            lights, smart toilets, and vending machines for everything!
          </span>
        ),
        action: () => setCurrentTopic("modern"),
      },
      {
        regex:
          /(japan language facts|how many people speak japanese|languages in japan|official language of japan)/i,
        response: (
          <span>
            The official language is <b>Japanese</b> 🗣️, spoken by over{" "}
            <b>125 million people</b>.
            <br />
            <br />
            ✍️ Writing system uses <b>Hiragana</b>, <b>Katakana</b>, and{" "}
            <b>Kanji</b>. 🌏 Japanese is also spoken in communities abroad
            (Brazil, USA, Peru). 🗾 Regional dialects exist, like{" "}
            <b>Kansai-ben</b> (Osaka) and <b>Tohoku-ben</b>.
          </span>
        ),
        action: () => setCurrentTopic("language"),
      },
      {
        regex:
          /(anime in japan|manga in japan|otaku|manga|anime culture|anime|otaku culture|japan pop culture|famous anime|japanese games)/i,
        response: (
          <span>
            Japan is a pop culture powerhouse 🎮📺.
            <br />
            <br />
            📖 <b>Manga</b> – comics like One Piece, Naruto, Demon Slayer. 📺{" "}
            <b>Anime</b> – global hits like Dragon Ball, Attack on Titan, Studio
            Ghibli films. 🎮 <b>Gaming</b> – Nintendo, PlayStation, Pokémon all
            come from Japan. 🎌 <b>Akihabara (Tokyo)</b> is the heart of anime &
            gaming culture.
          </span>
        ),
        action: () => setCurrentTopic("popculture"),
      },
      {
        regex:
          /(japan currency|money in japan|yen|pay in japan|travel essentials|what to carry in japan|cash|credit card|visa|passport|sim card|wifi|pocket wifi|adapter|plug|vaccinations|insurance)/i,
        response: (
          <span>
            Japan’s currency is the <b>Japanese Yen (¥)</b> 💴.
            <br />
            <br />
            💳 Cash is still widely used, though credit cards & IC cards (Suica,
            Pasmo) are common. 📱 Mobile payments like PayPay & Line Pay are
            growing. 🧳 Travel essentials: JR Pass, pocket WiFi, IC card for
            transport, power plug type A/B.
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
            <br /> <br />
            We have a dedicated page for Japanese cuisine. Check it out here:{" "}
            <Link to="/cuisine" className="text-blue-500 hover:underline">
              Cuisines
            </Link>
            <br /> <br />
            Kindly click on the highlighted <strong>Cuisines</strong> link
            above.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(japan us relations|japan usa|usa|american|america|relationship with america|bilateral ties with usa|japan us alliance|america|united states)/i,
        response: (
          <span>
            🇯🇵🤝🇺🇸 <b>Japan–US Relations</b>
            <br />
            🛡️ The US and Japan are close allies under a{" "}
            <b>security alliance</b>. 🏙️ The US has military bases in Japan for
            regional stability. 💹 Strong trade partnership in tech, cars, and
            defense. 🎓 Education & cultural exchange programs are active.
          </span>
        ),
        action: () => setCurrentTopic("relations"),
      },
      {
        regex:
          /(japan china relations|china|china japan|relationship with china|bilateral ties with china|chinese)/i,
        response: (
          <span>
            🇯🇵🤝🇨🇳 <b>Japan–China Relations</b>
            <br />
            📈 China is Japan’s largest trading partner. 📜 Historical and
            territorial issues create tension at times. 🌏 Still, both countries
            cooperate in business, tourism, and climate issues. 🏮 Cultural ties
            (language, Buddhism, food) run deep.
          </span>
        ),
        action: () => setCurrentTopic("relations"),
      },
      {
        regex:
          /(japan south korea relations|korea|korea japan relations|korea japan|relationship with south korea|bilateral ties with korea|korean)/i,
        response: (
          <span>
            🇯🇵🤝🇰🇷 <b>Japan–South Korea Relations</b>
            <br />
            📜 History and wartime issues sometimes create tensions. 💹 But they
            are <b>major trade partners</b> in electronics & tech. 🎌 Both share
            cultural influence – K-pop, anime, food, tourism. 🛡️ Work together
            with the US on regional security.
          </span>
        ),
        action: () => setCurrentTopic("relations"),
      },
      {
        regex:
          /(japan australia relations|australia japan|relationship with australia|bilateral ties with australia|aussie)/i,
        response: (
          <span>
            🇯🇵🤝🇦🇺 <b>Japan–Australia Relations</b>
            <br />
            🛡️ Partners in defense & regional security. ⛏️ Australia supplies
            Japan with <b>natural resources</b> like coal & LNG. 🌏 Cooperate in{" "}
            <b>Quad alliance</b> (Japan, India, US, Australia). 🏖️ Tourism and
            student exchange are growing strong.
          </span>
        ),
        action: () => setCurrentTopic("relations"),
      },
      {
        regex:
          /(japan eu relations|europe japan|relationship with european union|bilateral ties with eu|european union|europe)/i,
        response: (
          <span>
            🇯🇵🤝🇪🇺 <b>Japan–EU Relations</b>
            <br />
            📜 Economic Partnership Agreement (EPA) boosts free trade. 📈
            Cooperation in <b>climate change, digital tech, and research</b>. 🎌
            Shared values: democracy, human rights, rule of law. ✈️ Tourism and
            cultural exchange are significant.
          </span>
        ),
        action: () => setCurrentTopic("relations"),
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
            📘 <strong>JLPT N5</strong> is the beginner level of the Japanese
            Language Proficiency Test. <br />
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
            📗 <strong>JLPT N4</strong> is the upper-beginner level. <br />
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
            📒 <strong>JLPT N3</strong> is the intermediate level. <br />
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
            📕 <strong>JLPT N2</strong> is the upper-intermediate level. <br />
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
            📖 <strong>JLPT N1</strong> is the highest and most advanced level
            of the Japanese Language Proficiency Test. <br />
            <br />
            ✅ Covers: ~10,000+ vocabulary words, ~2,000+ kanji. <br />
            ✅ Focus: Complex texts, academic articles, advanced business
            discussions. <br />
            ✅ Example: Reading editorials, understanding debates, specialized
            topics. <br />
            <br />
            Passing N1 shows near-native fluency 🌟, often required for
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
          /(famous festivals|festival|festivals|festivals in japan|matsuri|japanese celebrations|what festivals|any festivals|tell me about festivals|japanese festival|cultural events|local festivals|annual events|hanami|gion|tanabata|obon|snow festival)/i,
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
      {
        regex:
          /(nagasaki|famous places in nagasaki|nagasaki attractions|nagasaki sightseeing|what to see in nagasaki|best places in nagasaki|nagasaki tourist spots|nagasaki landmarks|things to do in nagasaki)/i,
        response: (
          <span>
            <b>Highlights of Nagasaki:</b>
            <br />
            🕊️ <b>Nagasaki Peace Park</b> – memorial for atomic bombing victims
            <br />⛪ <b>Oura Church</b> – Japan’s oldest Christian church
            <br />
            🌉 <b>Meganebashi (Spectacles Bridge)</b> – iconic stone bridge
            <br />
            🏞️ <b>Glover Garden</b> – historic Western-style houses with harbor
            views
            <br />
            ⛰️ <b>Mount Inasa</b> – night view ranked among the world’s best
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(nagoya|famous places in nagoya|nagoya attractions|nagoya sightseeing|what to see in nagoya|best places in nagoya|nagoya tourist spots|nagoya landmarks|things to do in nagoya)/i,
        response: (
          <span>
            <b>Highlights of Nagoya:</b>
            <br />
            🏯 <b>Nagoya Castle</b> – symbol of the city
            <br />
            🚗 <b>Toyota Commemorative Museum</b> – car & tech history
            <br />
            🐟 <b>Atsuta Shrine</b> – one of Japan’s oldest Shinto shrines
            <br />
            🛍️ <b>Osu Shopping District</b> – lively streets & markets
            <br />
            🐠 <b>Port of Nagoya Aquarium</b> – dolphins & marine life
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(fukuoka|famous places in fukuoka|fukuoka attractions|fukuoka sightseeing|what to see in fukuoka|best places in fukuoka|fukuoka tourist spots|fukuoka landmarks|things to do in fukuoka)/i,
        response: (
          <span>
            <b>Highlights of Fukuoka:</b>
            <br />
            🏯 <b>Fukuoka Castle Ruins</b> – historic remains
            <br />
            🛶 <b>Ohori Park</b> – scenic lake and gardens
            <br />
            ⛩️ <b>Kushida Shrine</b> – home of Hakata Gion Yamakasa festival
            <br />
            🛍️ <b>Canal City Hakata</b> – giant shopping & entertainment complex
            <br />
            🍜 <b>Hakata Ramen</b> – famous local tonkotsu ramen
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(nagano|famous places in nagano|nagano attractions|nagano sightseeing|what to see in nagano|best places in nagano|nagano tourist spots|nagano landmarks|things to do in nagano)/i,
        response: (
          <span>
            <b>Highlights of Nagano:</b>
            <br />
            ⛷️ <b>Shiga Kogen</b> – top ski resort
            <br />
            🐒 <b>Jigokudani Monkey Park</b> – snow monkeys in hot springs
            <br />
            ⛩️ <b>Zenkō-ji Temple</b> – historic Buddhist temple
            <br />
            🏞️ <b>Kamikochi</b> – stunning mountain valley
            <br />
            🌿 <b>Matsumoto Castle</b> – one of Japan’s most beautiful castles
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
          /(nagasaki|famous places in nagasaki|nagasaki attractions|nagasaki sightseeing|what to see in nagasaki|best places in nagasaki|nagasaki tourist spots|nagasaki landmarks|things to do in nagasaki)/i,
        response: (
          <span>
            <b>Highlights of Nagasaki:</b>
            <br />
            🕊️ <b>Nagasaki Peace Park</b> – memorial for atomic bombing victims
            <br />⛪ <b>Oura Church</b> – Japan’s oldest Christian church
            <br />
            🌉 <b>Meganebashi (Spectacles Bridge)</b> – iconic stone bridge
            <br />
            🏞️ <b>Glover Garden</b> – historic Western-style houses with harbor
            views
            <br />
            ⛰️ <b>Mount Inasa</b> – night view ranked among the world’s best
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(nagoya|famous places in nagoya|nagoya attractions|nagoya sightseeing|what to see in nagoya|best places in nagoya|nagoya tourist spots|nagoya landmarks|things to do in nagoya)/i,
        response: (
          <span>
            <b>Highlights of Nagoya:</b>
            <br />
            🏯 <b>Nagoya Castle</b> – symbol of the city
            <br />
            🚗 <b>Toyota Commemorative Museum</b> – car & tech history
            <br />
            🐟 <b>Atsuta Shrine</b> – one of Japan’s oldest Shinto shrines
            <br />
            🛍️ <b>Osu Shopping District</b> – lively streets & markets
            <br />
            🐠 <b>Port of Nagoya Aquarium</b> – dolphins & marine life
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(fukuoka|famous places in fukuoka|fukuoka attractions|fukuoka sightseeing|what to see in fukuoka|best places in fukuoka|fukuoka tourist spots|fukuoka landmarks|things to do in fukuoka)/i,
        response: (
          <span>
            <b>Highlights of Fukuoka:</b>
            <br />
            🏯 <b>Fukuoka Castle Ruins</b> – historic remains
            <br />
            🛶 <b>Ohori Park</b> – scenic lake and gardens
            <br />
            ⛩️ <b>Kushida Shrine</b> – home of Hakata Gion Yamakasa festival
            <br />
            🛍️ <b>Canal City Hakata</b> – giant shopping & entertainment complex
            <br />
            🍜 <b>Hakata Ramen</b> – famous local tonkotsu ramen
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(nagano|famous places in nagano|nagano attractions|nagano sightseeing|what to see in nagano|best places in nagano|nagano tourist spots|nagano landmarks|things to do in nagano)/i,
        response: (
          <span>
            <b>Highlights of Nagano:</b>
            <br />
            ⛷️ <b>Shiga Kogen</b> – top ski resort
            <br />
            🐒 <b>Jigokudani Monkey Park</b> – snow monkeys in hot springs
            <br />
            ⛩️ <b>Zenkō-ji Temple</b> – historic Buddhist temple
            <br />
            🏞️ <b>Kamikochi</b> – stunning mountain valley
            <br />
            🌿 <b>Matsumoto Castle</b> – one of Japan’s most beautiful castles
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

      // ==================== YOKOHAMA ====================
      {
        regex:
          /(yokohama|famous places in yokohama|yokohama attractions|yokohama sightseeing|what to see in yokohama|best places in yokohama)/i,
        response: (
          <span>
            <b>Highlights of Yokohama:</b>
            <br />
            🌊 <b>Yamashita Park</b> – scenic waterfront park
            <br />
            🎡 <b>Cosmo Clock 21</b> – giant Ferris wheel
            <br />
            🏙️ <b>Minato Mirai 21</b> – futuristic harbor district
            <br />
            🗼 <b>Yokohama Marine Tower</b> – observation deck views
            <br />
            🧧 <b>Yokohama Chinatown</b> – largest Chinatown in Japan
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== KYOTO ====================
      {
        regex:
          /(kyoto|famous places in kyoto|kyoto attractions|kyoto sightseeing|what to see in kyoto|best places in kyoto)/i,
        response: (
          <span>
            <b>Highlights of Kyoto:</b>
            <br />
            ⛩️ <b>Fushimi Inari Shrine</b> – thousand torii gates
            <br />
            🏯 <b>Kiyomizu-dera Temple</b> – historic wooden temple
            <br />
            🏮 <b>Gion District</b> – traditional geisha area
            <br />
            🌿 <b>Arashiyama Bamboo Grove</b> – scenic bamboo forest
            <br />
            🏯 <b>Kinkaku-ji</b> – Golden Pavilion temple
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== NAGOYA ====================
      {
        regex:
          /(nagoya|famous places in nagoya|nagoya attractions|nagoya sightseeing|what to see in nagoya|best places in nagoya)/i,
        response: (
          <span>
            <b>Highlights of Nagoya:</b>
            <br />
            🏯 <b>Nagoya Castle</b> – iconic samurai castle
            <br />
            🚗 <b>Toyota Commemorative Museum</b> – automotive history
            <br />
            ⛩️ <b>Atsuta Shrine</b> – sacred Shinto shrine
            <br />
            🛍️ <b>Osu Shopping District</b> – street culture & markets
            <br />
            🏙️ <b>Nagoya TV Tower</b> – city skyline views
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== HOKKAIDO / SAPPORO ====================
      {
        regex:
          /(hokkaido|sapporo|famous places in hokkaido|hokkaido attractions|what to see in hokkaido|best places in hokkaido)/i,
        response: (
          <span>
            <b>Highlights of Hokkaido:</b>
            <br />
            ❄️ <b>Sapporo Snow Festival</b> – famous winter event
            <br />
            🏞️ <b>Furano</b> – lavender fields
            <br />
            🌋 <b>Noboribetsu Onsen</b> – hot springs
            <br />
            🏔️ <b>Mount Hakodate</b> – night city views
            <br />
            🍺 <b>Sapporo Beer Museum</b> – beer culture
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== HIROSHIMA ====================
      {
        regex:
          /(hiroshima|famous places in hiroshima|hiroshima attractions|hiroshima sightseeing|what to see in hiroshima)/i,
        response: (
          <span>
            <b>Highlights of Hiroshima:</b>
            <br />
            🕊️ <b>Peace Memorial Park</b> – historic memorial site
            <br />
            🏯 <b>Hiroshima Castle</b> – samurai-era castle
            <br />
            ⛩️ <b>Miyajima Island</b> – floating torii gate
            <br />
            🦌 <b>Itsukushima Shrine</b> – UNESCO heritage site
            <br />
            🌊 <b>Seto Inland Sea</b> – scenic views
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      // ==================== NAGASAKI - GENERAL INFO ====================

      // ==================== NAGASAKI - TOURIST PLACES ====================
      // ==================== NAGASAKI ====================
      {
        regex:
          /(famous places in nagasaki|nagasaki attractions|nagasaki sightseeing|what to see in nagasaki|best places in nagasaki)/i,
        response: (
          <span>
            <b>Highlights of Nagasaki:</b>
            <br />
            🕊️ <b>Nagasaki Peace Park</b> – atomic bomb memorial site
            <br />
            🏛️ <b>Atomic Bomb Museum</b> – historical museum
            <br />
            🌃 <b>Mount Inasa</b> – one of Japan’s best night views
            <br />
            🏝️ <b>Gunkanjima (Hashima Island)</b> – abandoned island
            <br />
            ⛩️ <b>Oura Church</b> – oldest Christian church in Japan
            <br />
            🏮 <b>Dejima</b> – historic trading post
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      {
        regex:
          /(famous places in nagasaki|nagasaki attractions|what to see in nagasaki|nagasaki sightseeing|tourist spots in nagasaki)/i,
        response: (
          <span>
            <b>Top Tourist Places in Nagasaki:</b>
            <br />
            🕊️ <b>Nagasaki Peace Park</b> – peace memorial site
            <br />
            🏛️ <b>Atomic Bomb Museum</b> – historical museum
            <br />
            🌃 <b>Mount Inasa</b> – famous night views
            <br />
            🏝️ <b>Gunkanjima Island</b> – abandoned island
            <br />
            ⛩️ <b>Oura Church</b> – historic Christian church
            <br />
            🏮 <b>Dejima</b> – old trading post
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== NAGASAKI - FOOD ====================
      {
        regex:
          /(nagasaki food|what to eat in nagasaki|famous food in nagasaki|nagasaki cuisine)/i,
        response: (
          <span>
            <b>Famous Food in Nagasaki:</b>
            <br />
            🍜 <b>Nagasaki Champon</b> – noodle soup dish
            <br />
            🥟 <b>Sara Udon</b> – crispy noodles with toppings
            <br />
            🍰 <b>Castella Cake</b> – Portuguese-style sponge cake
            <br />
            🐟 <b>Fresh Seafood</b> – from Nagasaki port
            <br />
            🍶 <b>Local Sake</b> – traditional Japanese drinks
          </span>
        ),
        action: () => setCurrentTopic("food"),
      },

      // ==================== NAGASAKI - HISTORY ====================
      {
        regex:
          /(history of nagasaki|why is nagasaki famous|nagasaki history|atomic bomb nagasaki)/i,
        response: (
          <span>
            <b>History of Nagasaki:</b>
            <br />
            🕊️ Nagasaki was one of the cities hit by an atomic bomb in 1945.
            <br />
            🌍 It was also a major international trading port with Europe.
            <br />
            ⛩️ Nagasaki has a unique mix of Japanese and Western culture.
          </span>
        ),
        action: () => setCurrentTopic("history"),
      },

      // ==================== NAGASAKI - TRAVEL GUIDE ====================
      {
        regex:
          /(how to travel to nagasaki|how to reach nagasaki|nagasaki travel guide|trip to nagasaki)/i,
        response: (
          <span>
            <b>How to Travel to Nagasaki:</b>
            <br />
            ✈️ Fly to Nagasaki Airport from major Japanese cities
            <br />
            🚄 Take Shinkansen to Hakata (Fukuoka) and local train to Nagasaki
            <br />
            🚌 Buses and ferries are also available
            <br />
            🗓️ Best time to visit: Spring (Mar–May) and Autumn (Sep–Nov)
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== NAGASAKI - NIGHT VIEW ====================
      {
        regex: /(nagasaki night view|mount inasa|best view in nagasaki)/i,
        response: (
          <span>
            <b>Nagasaki Night View:</b>
            <br />
            🌃 Mount Inasa offers one of the top 3 night views in Japan.
            <br />
            🚠 You can reach the top by ropeway or bus.
            <br />
            📸 It is a perfect place for photos and romantic trips.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== NAGASAKI - CULTURE ====================
      {
        regex: /(nagasaki culture|culture in nagasaki|traditions in nagasaki)/i,
        response: (
          <span>
            <b>Culture of Nagasaki:</b>
            <br />
            🎎 Nagasaki has a unique mix of Japanese, Chinese, and European
            culture.
            <br />
            🏮 The city is famous for festivals like Nagasaki Lantern Festival.
            <br />
            ⛩️ Christianity also influenced Nagasaki’s culture historically.
          </span>
        ),
        action: () => setCurrentTopic("culture"),
      },
      {
        regex:
          /(nagasaki|about nagasaki|tell me about nagasaki|where is nagasaki)/i,
        response: (
          <span>
            <b>About Nagasaki:</b>
            <br />
            🌏 Nagasaki is a historic port city located in Kyushu, southern
            Japan.
            <br />
            ⚓ It has long been a gateway between Japan and the world,
            especially with Europe and China.
            <br />
            🏛️ The city is famous for its unique blend of Japanese and Western
            culture, beautiful hills, and ocean views.
            <br />
            <br />
            <b>Atomic Bomb History:</b>
            <br />
            💣 On August 9, 1945, Nagasaki was hit by the second atomic bomb
            during World War II.
            <br />
            🕊️ Thousands of people lost their lives, and the city was heavily
            destroyed.
            <br />
            🌸 Today, Nagasaki stands as a global symbol of peace and hope.
            <br />
            🏞️ Places like <b>Nagasaki Peace Park</b> and the{" "}
            <b>Atomic Bomb Museum</b> preserve history and promote peace.
            <br />
            <br />
            <b>Modern Nagasaki:</b>
            <br />
            🌃 Today, Nagasaki is a vibrant city known for tourism, culture,
            festivals, and scenic night views from Mount Inasa.
            <br />
            🏝️ It is also famous for unique places like Gunkanjima (Hashima
            Island) and beautiful seaside landscapes.
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== ONSEN / HOT SPRINGS & CULTURE ====================
      {
        regex:
          /(onsen|hot spring|hot springs|japanese hot springs|famous onsen|best onsen in japan|what is onsen|onsen culture|onsen in japan)/i,
        response: (
          <span>
            <b>What is Onsen?</b>
            <br />
            ♨️ <b>Onsen</b> are natural hot springs in Japan, heated by volcanic
            activity. They are used for relaxation, health benefits, and
            traditional bathing.
            <br />
            <br />
            <b>Onsen Culture in Japan:</b>
            <br />
            🧖‍♂️ People wash their body before entering the hot spring
            <br />
            👘 Nudity is common (no swimsuits in traditional onsen)
            <br />
            🤫 Quiet and respectful behavior is expected
            <br />
            🏞️ Many onsen are located in nature, mountains, and seaside towns
            <br />
            🏯 Onsen is an important part of Japanese lifestyle and hospitality
            <br />
            <br />
            <b>Famous Onsen in Japan:</b>
            <br />
            🌋 <b>Hakone Onsen</b> – near Mount Fuji
            <br />
            🏔️ <b>Kusatsu Onsen</b> – one of Japan’s best hot springs
            <br />
            🌊 <b>Beppu Onsen</b> – Kyushu’s largest onsen area
            <br />
            🏯 <b>Arima Onsen</b> – Kobe’s historic hot springs
            <br />
            ❄️ <b>Noboribetsu Onsen</b> – Hokkaido’s volcanic springs
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== KOBE ====================
      {
        regex:
          /(kobe|famous places in kobe|kobe attractions|kobe sightseeing|what to see in kobe)/i,
        response: (
          <span>
            <b>Highlights of Kobe:</b>
            <br />
            🌉 <b>Akashi Kaikyo Bridge</b> – longest suspension bridge
            <br />
            🏙️ <b>Harborland</b> – waterfront area
            <br />
            🗻 <b>Mount Rokko</b> – panoramic views
            <br />
            🏮 <b>Nankinmachi</b> – Chinatown
            <br />
            🥩 <b>Kobe Beef</b> – famous cuisine
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== FUKUOKA ====================
      {
        regex:
          /(fukuoka|famous places in fukuoka|fukuoka attractions|fukuoka sightseeing|what to see in fukuoka)/i,
        response: (
          <span>
            <b>Highlights of Fukuoka:</b>
            <br />
            🏯 <b>Fukuoka Castle Ruins</b> – historic site
            <br />
            🌸 <b>Ohori Park</b> – beautiful lakeside park
            <br />
            🍜 <b>Hakata Ramen</b> – famous local food
            <br />
            🛍️ <b>Canal City Hakata</b> – shopping & entertainment
            <br />
            🌊 <b>Momochi Seaside Park</b> – beach area
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== NARA ====================
      {
        regex:
          /(nara|famous places in nara|nara attractions|nara sightseeing|what to see in nara)/i,
        response: (
          <span>
            <b>Highlights of Nara:</b>
            <br />
            🦌 <b>Nara Park</b> – friendly deer
            <br />
            🏯 <b>Todai-ji Temple</b> – Great Buddha statue
            <br />
            ⛩️ <b>Kasuga Taisha</b> – lantern shrine
            <br />
            🌳 <b>Isuien Garden</b> – traditional garden
            <br />
            🏛️ <b>Nara National Museum</b> – cultural heritage
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== OKINAWA ====================
      {
        regex:
          /(okinawa|famous places in okinawa|okinawa attractions|okinawa sightseeing|what to see in okinawa)/i,
        response: (
          <span>
            <b>Highlights of Okinawa:</b>
            <br />
            🏝️ <b>Okinawa Beaches</b> – crystal clear waters
            <br />
            🐠 <b>Churaumi Aquarium</b> – marine life
            <br />
            🏯 <b>Shurijo Castle</b> – Ryukyu heritage
            <br />
            🌊 <b>Kerama Islands</b> – snorkeling & diving
            <br />
            🏖️ <b>American Village</b> – entertainment area
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== SENDAI ====================
      {
        regex:
          /(sendai|famous places in sendai|sendai attractions|sendai sightseeing|what to see in sendai)/i,
        response: (
          <span>
            <b>Highlights of Sendai:</b>
            <br />
            🏯 <b>Aoba Castle</b> – historic ruins
            <br />
            🌳 <b>Jozenji-dori Avenue</b> – tree-lined street
            <br />
            🐂 <b>Gyutan</b> – grilled beef tongue specialty
            <br />
            🌊 <b>Matsushima Bay</b> – scenic islands
            <br />
            🛍️ <b>Sendai Station Area</b> – shopping & food
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== KANAZAWA ====================
      {
        regex:
          /(kanazawa|famous places in kanazawa|kanazawa attractions|kanazawa sightseeing|what to see in kanazawa)/i,
        response: (
          <span>
            <b>Highlights of Kanazawa:</b>
            <br />
            🌸 <b>Kenrokuen Garden</b> – one of Japan’s best gardens
            <br />
            🏯 <b>Kanazawa Castle</b> – historic castle
            <br />
            🏮 <b>Higashi Chaya District</b> – geisha area
            <br />
            🐟 <b>Omicho Market</b> – seafood market
            <br />
            🏛️ <b>21st Century Museum</b> – modern art
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },

      // ==================== YOKOSUKA ====================
      {
        regex:
          /(yokosuka|famous places in yokosuka|yokosuka attractions|yokosuka sightseeing|what to see in yokosuka)/i,
        response: (
          <span>
            <b>Highlights of Yokosuka:</b>
            <br />⚓ <b>Yokosuka Naval Port</b> – maritime history
            <br />
            🌊 <b>Sarushima Island</b> – island getaway
            <br />
            🏞️ <b>Verny Park</b> – scenic park
            <br />
            🛍️ <b>Dobuita Street</b> – shopping & culture
            <br />
            🏯 <b>Miura Peninsula</b> – nature & views
          </span>
        ),
        action: () => setCurrentTopic("travel"),
      },
      {
        regex:
          /(beginner in japanese|guide|study|guide to learn|what to learn|learn|hiragana|katakana|kanji|what is hiragana|what is katakana|what is kanji|how to learn japanese|how to start|how to learn|learn japanese|japanese|beginner|beginners|japanese for beginners|how to start learning japanese|japanese for beginners|learn japanese step by step|first step to learn japanese|japanese basics|how can i learn japanese|where to start japanese|starting japanese language|japanese language beginner guide|japanese learning tips|start japanese from zero|learn nihongo|basic japanese phrases)/i,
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
          /(indians in japan|Indian in japan|Indian who are living in japan|japanese in india|Indians in|Indian living|indian living in japan|life of indians in japan|indian expats|indians working in japan|indian students in japan|indian culture in japan|indian community stories|experiences of indians|living|live in japan|live)/i,
        response: (
          <span>
            We have a special section dedicated to the stories and experiences
            of Indians in Japan and Japanese in India. You can find it here:{" "}
            <Link
              to="/indians-in-japan"
              className="text-blue-500 hover:underline"
            >
              <b>Indians in Japan & Japanese in India</b>
            </Link>
            .
          </span>
        ),
        action: () => setCurrentTopic("connect"),
      },
      {
        regex:
          /(japan india relations|india japan relations|india japan|india|relationship with india|bilateral ties with india|indian|india|bharat)/i,
        response: (
          <span>
            🇯🇵🤝🇮🇳 <b>Japan–India Relations</b>
            <br />
            🌏 Strong ties in <b>trade, technology, and security</b>. 🚄 Japan
            is helping India build the <b>bullet train (Mumbai–Ahmedabad)</b>.
            🏭 Japanese companies invest in IT, manufacturing, and startups in
            India. 🎌 Cultural exchanges like anime, language, and tourism are
            also growing.
          </span>
        ),
        action: () => setCurrentTopic("relations"),
      },
      {
        regex:
          /(cost of|rent|cost|living cost|living|live in japan|live|is japan expensive|living cost japan|monthly expenses japan|rent in japan)/i,
        response: (
          <span>
            💴 Cost of Living in Japan (Average Monthly Estimate): <br />
            <br />
            Accommodation: <br />
            • Shared room / dorm: ¥30,000 – ¥50,000 (₹16,500 – ₹27,500) <br />
            • Studio apartment: ¥60,000 – ¥120,000 (₹33,000 – ₹66,000) depending
            on city <br />
            <br />
            Food: <br />
            • Groceries: ¥20,000 – ¥35,000 (₹11,000 – ₹19,500) per month <br />
            • Eating out occasionally is affordable (ramen, convenience stores)
            🍜
            <br />
            <br />
            Transport: <br />• City train pass: ¥6,000 – ¥12,000 (₹3,300 –
            ₹6,600) per month 🚇 <br />
            <br />
            Total Monthly Budget Estimate: <br />
            • Budget lifestyle: ¥70,000 – ¥120,000 (₹38,500 – ₹66,000) <br />•
            Comfortable lifestyle: ¥120,000 – ¥200,000+ (₹66,000 – ₹110,000+){" "}
            <br />
            <br />
            Tip: Tokyo is the most expensive city. Osaka, Fukuoka, Sapporo, and
            Sendai are more affordable.
          </span>
        ),
        action: () => setCurrentTopic("living"),
      },
      {
        regex:
          /(geography|nature|mountains|rivers|lakes|volcanoes|climate|weather|regions|islands|forests|national parks|earthquakes|tsunamis|flora|fauna|animals|plants)/i,
        response: (
          <span>
            Japan's geography is diverse, from volcanic mountains like Mount
            Fuji to beautiful coastlines and dense forests. It's an island
            nation prone to earthquakes and tsunamis, but also rich in natural
            beauty and unique wildlife.
          </span>
        ),
      },
      {
        regex:
          /(history|historical|ancient|feudal|samurai|ninja|shogun|emperor|eras|periods|world war|meiji|edo|heian|kamakura)/i,
        response: (
          <span>
            Japan has a rich history stretching back thousands of years 📜.
            <br />
            <br />
            ⚔️ <b>Samurai & Shogunate</b> ruled during the feudal Edo period
            (1603–1868). 🏯 The <b>Meiji Restoration</b> (1868) modernized
            Japan. 🌸 Ancient capitals: <b>Nara</b> and <b>Kyoto</b>. 🌏
            Post-WWII: Japan rebuilt into a modern global power.
          </span>
        ),
      },
      {
        regex:
          /(technology|tech|innovation|robotics|electronics|bullet train|shinkansen|futuristic|gadgets|cars|automobiles|science)/i,
        response: (
          <span>
            Japan is famous for blending tradition with futuristic innovation
            🤖.
            <br />
            <br />
            🚄 <b>Shinkansen (bullet trains)</b> – world’s fastest & safest
            trains. 🤖 <b>Robotics</b> – Japan leads in humanoid and industrial
            robots. 📱 <b>Sony, Nintendo, Toyota</b> – global tech &
            manufacturing giants. 🏙️ Cities like <b>Tokyo</b> showcase neon
            lights, smart toilets, and vending machines for everything!
          </span>
        ),
      },
      {
        regex:
          /(language facts|japanese language facts|origin of japanese|japanese grammar|japanese writing system|japanese dialects|japanese honorifics)/i,
        response: (
          <span>
            The official language is <b>Japanese</b> 🗣️, spoken by over{" "}
            <b>125 million people</b>.<br />
            <br />
            ✍️ Writing system uses <b>Hiragana</b>, <b>Katakana</b>, and{" "}
            <b>Kanji</b>. 🌏 Japanese is also spoken in communities abroad
            (Brazil, USA, Peru). 🗾 Regional dialects exist, like{" "}
            <b>Kansai-ben</b> (Osaka) and <b>Tohoku-ben</b>.
          </span>
        ),
      },
      {
        regex:
          /(anime|manga|games|gaming|otaku|cosplay|j-pop|vocaloid|nintendo|playstation|studio ghibli|pokemon|naruto|dragon ball|pop culture)/i,
        response: (
          <span>
            Japan is a pop culture powerhouse 🎮📺.
            <br />
            <br />
            📖 <b>Manga</b> – comics like One Piece, Naruto, Demon Slayer. 📺{" "}
            <b>Anime</b> – global hits like Dragon Ball, Attack on Titan, Studio
            Ghibli films. 🎮 <b>Gaming</b> – Nintendo, PlayStation, Pokémon all
            come from Japan. 🎌 <b>Akihabara (Tokyo)</b> is the heart of anime &
            gaming culture.
          </span>
        ),
      },
      {
        regex:
          /(weather|joke|movie|song|music|lyrics|poem|story|sports?|cricket|football|soccer|basketball|tennis|hockey|volleyball|rugby|golf|chess|game|games|play|ps5|xbox|nintendo|news|breaking news|headline|stocks?|shares?|sensex|nifty|bitcoin|crypto|ethereum|dogecoin|nft|trading|dollar|euro|bank|loan|insurance|finance|investment|mutual fund|stock market|astrology|horoscope|zodiac|star sign|capricorn|aries|virgo|leo|pisces|aquarius|scorpio|taurus|sagittarius|cancer|gemini|love|relationship|dating|girlfriend|boyfriend|marriage|divorce|family|kids|baby|parenting|fashion|style|clothes|shoes|dress|makeup|beauty|skincare|hair|nails|shopping|amazon|flipkart|ebay|walmart|food delivery|zomato|swiggy|ubereats|dominos|pizza hut|mcdonald|kfc|burger king|starbucks|coffee|tea|cola|pepsi|coke|wine|beer|alcohol|party|holiday (?!in japan)|travel (?!japan)|trip (?!japan)|flights (?!japan)|hotel (?!japan)|car rental|uber|ola|taxi|train (?!japan)|bus (?!japan)|maps?|directions?|gps|location|where am i|capital of (?!japan)|country|continent|world map|earth|universe|space|nasa|isro|elon musk|tesla|spacex|apple|google|microsoft|meta|facebook|instagram|whatsapp|twitter|tiktok|youtube|linkedin|snapchat|reddit|netflix|prime video|hotstar|disney|hbo|max|cartoon|anime (?!japan)|kdrama|hollywood|bollywood|actor|actress|celebrity|singer|rapper|band|concert|festival (?!in japan)|holiday (?!in japan)|school|college|university (?!japan)|exam|test|result|marks|gpa|iq|mathematics|algebra|geometry|physics|chemistry|biology|science (?!japan)|history (?!japan)|geography (?!japan)|computer|coding help|python|java|javascript|react|node|html|css|project|assignment|interview|job (?!japan)|career (?!japan)|resume|cv|cover letter|salary|package|hike|promotion|boss|office|meeting|company|startup|business|startup funding|venture capital|startup idea|startup plan|meaning of life|who are you bot|who created you|openai|chatgpt|ai|artificial intelligence)/i,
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
        regex: /places|place|area|areas/i,
        response: (
          <span>
            Looking for famous places or areas in Japan? Check out our{" "}
            <Link
              to={links.main.places.path}
              className="text-blue-500 hover:underline"
            >
              <strong>{links.main.places.name}</strong>
            </Link>{" "}
            and{" "}
            <Link
              to={links.main.areas.path}
              className="text-blue-500 hover:underline"
            >
              <strong>{links.main.areas.name}</strong>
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
          /(what is japan|tell me about japan|Japan|where is Japan|land of rising sun|about japan|japan info|japan information|japan details)/i,
        response: (
          <span>
            🇯🇵 Japan is an island nation in East Asia, known for its rich
            culture, advanced technology, and breathtaking natural landscapes.
            It consists of four main islands (Honshu, Hokkaido, Kyushu, and
            Shikoku) and many smaller ones. Tokyo is its capital city. Japan is
            famous for its{" "}
            <strong>
              traditions like tea ceremonies, anime, sushi, samurai, and cherry
              blossoms
            </strong>
            , while also being a leader in{" "}
            <strong>modern innovation and technology</strong>.
          </span>
        ),
      },
      {
        regex:
          /(what is nihongo journey|about this website|wesbite|purpose of this website|nihongo journey website|meaning of nihongo journey|nihongo journey meaning|nihongo|about nihongo journey)/i,
        response: (
          <span>
            Nihongo Journey is a comprehensive website dedicated to helping you
            learn Japanese and explore Japan. We offer free resources for
            language learning, travel guides, cultural insights, and a community
            to connect with fellow enthusiasts. 'Nihongo' (日本語) means
            'Japanese language' in Japanese, so 'Nihongo Journey' signifies your
            journey into the Japanese language and culture!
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
      const cityKeys = Object.keys(links.destinations);
      const cityRegex = new RegExp(`\\b(${cityKeys.join("|")})\\b`, "i");
      const match = lowerInput.match(cityRegex);

      if (match) {
        const cityKey = match[1].toLowerCase();
        if (cityKey && links.destinations[cityKey]) {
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
      }
      return "Which city? Try Tokyo, Osaka, Kyoto, or others from our destinations.";
    }
    if (currentTopic === "places") {
      const cityKeys = Object.keys(links.destinations);
      const cityRegex = new RegExp(`\\b(${cityKeys.join("|")})\\b`, "i");
      const match = lowerInput.match(cityRegex);

      if (match) {
        const cityKey = match[1].toLowerCase();
        if (cityKey && links.destinations[cityKey]) {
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
      }
      return "Which place are you interested in? For example: Tokyo, Kyoto, or Nara.";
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
        (key) => key.toLowerCase() === word,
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
        {/* Notification */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{
            opacity: showNotification ? 1 : 0,
            x: showNotification ? 0 : 50,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute bottom-20 right-0 mb-2 w-56 sm:w-64 bg-white px-2 py-1.5 rounded-lg shadow-lg border border-gray-200 select-none select-none"
        >
          <p className="text-[11px] sm:text-sm text-gray-800 leading-normal select-none">
            Ask me anything related to Japan — language, culture, or travel.
          </p>
        </motion.div>

        <div className="relative">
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
          {showBadge && (
            <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-red-600 text-white text-[10px] sm:text-xs md:text-sm font-bold rounded-full flex items-center justify-center shadow-lg z-40 select-none">
              1
            </span>
          )}
        </div>
        <span className="text-[10px] md:text-xs font-medium text-white bg-black/60 backdrop-blur-sm border border-white/20 px-1.5 py-0.5 rounded-md shadow-md select-none">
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
          className="fixed bottom-1 right-4 md:bottom-24 md:right-6 w-[calc(100vw-2rem)] max-w-md md:max-w-lg h-[60vh] max-h-[90vh] md:h-[75vh] md:max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col font-sans select-none"
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-400 px-3 py-1 rounded-t-2xl flex justify-between items-center flex-shrink-0 border-b border-gray-200 select-none">
            <div className="flex items-center gap-3">
              <img src="/Bot.png" alt="Bot" className="w-8 h-8 rounded-full" />
              <h3 className="text-white font-semibold text-sm select-none">
                Nihongo Assistant (FAQ Bot)
              </h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white hover:text-gray-800 hover:bg-gray-200 rounded-full transition-colors select-none"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 px-1 py-4 overflow-y-auto select-none">
            <div className="space-y-2 select-none">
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
                      className="w-6 h-6 rounded-full self-start select-none"
                    />
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 ${
                      msg.sender === "user"
                        ? "bg-blue-500 text-white rounded-br-none"
                        : "bg-gray-200 text-black rounded-bl-none"
                    }`}
                  >
                    <div className="text-xxs sm:text-xs whitespace-pre-wrap">
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="p-3 bg-gray-100 border-t border-gray-200 flex-shrink-0 rounded-b-2xl select-none">
            <div className="flex flex-wrap justify-center gap-2 pb-1 mb-1.5 select-none">
              {currentSuggestions.map((suggestion, index) => (
                <button
                  key={suggestion.label}
                  onClick={() => handleSuggestionClick(suggestion, index)}
                  className="px-1.5 sm:px-2 text-[10px] sm:text-xs font-medium text-black bg-cyan-200 rounded-full hover:bg-cyan-300 transition-colors shadow-sm whitespace-nowrap select-none"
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
                className="w-full p-3 pr-12 rounded-full bg-gray-200 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm select-none"
                placeholder="Type a message..."
              />
              <button
                onClick={() => handleSend()}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors disabled:opacity-50 select-none"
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
