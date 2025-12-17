import React, { useState, useRef, useEffect } from "react";
import { Send, X } from "lucide-react";
import { sendMessageToAgent } from "../lib/chatService";

const AIBot = () => {
  const [messages, setMessages] = useState<{ role: string; text: string }[]>(
    []
  );
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatWindowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        chatWindowRef.current &&
        !chatWindowRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const AGENT_URL =
    (import.meta.env as unknown as Record<string, string | undefined>)
      .VITE_AGENT_URL || "https://production-adk-agent-rlqebqdtba-ew.a.run.app";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Show thinking indicator
    setMessages((prev) => [...prev, { role: "assistant", text: "..." }]);

    try {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), 15000); // 15 second timeout

      const botResponse = await sendMessageToAgent(input, AGENT_URL);

      clearTimeout(id);

      // Replace "thinking" message with actual response
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = {
          role: "assistant",
          text: botResponse || "Sorry, I couldn't get a response.",
        };
        return newMessages;
      });
    } catch (error) {
      console.error("Failed to send message:", error);
      const errorText =
        error instanceof Error ? error.message : "An unknown error occurred.";
      // Replace "thinking" message with error message
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = {
          role: "assistant",
          text: `Error: ${errorText}`,
        };
        return newMessages;
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-20 left-7 sm:bottom-28 sm:left-7 sm:right-auto z-50">
      {isOpen ? (
        <div
          ref={chatWindowRef}
          className="w-[90vw] max-w-md sm:w-96 h-[58vh] sm:h-[32rem] bg-white rounded-2xl shadow-2xl flex flex-col font-sans"
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-2 flex justify-between items-center rounded-t-2xl shadow-md">
            <div className="flex items-center gap-2">
              <img
                src="/AI_Bot.png"
                alt="Bot"
                className="w-6 h-6 rounded-full"
              />{" "}
              <br />
              <h3 className="font-bold text-lg tracking-wide">AI Assistant</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={async () => {
                  // Debug/test connection
                  setMessages((prev) => [
                    ...prev,
                    { role: "system", text: "Testing connection..." },
                  ]);
                  try {
                    const res = await sendMessageToAgent("ping", AGENT_URL);
                    setMessages((prev) => {
                      const newMessages = [...prev];
                      newMessages[newMessages.length - 1] = {
                        role: "system",
                        text: `Success: ${res}`,
                      };
                      return newMessages;
                    });
                  } catch (err) {
                    const msg =
                      err instanceof Error ? err.message : String(err);
                    setMessages((prev) => {
                      const newMessages = [...prev];
                      newMessages[newMessages.length - 1] = {
                        role: "system",
                        text: `Error: ${msg}`,
                      };
                      return newMessages;
                    });
                  }
                }}
                className="text-gray-200 hover:text-white text-sm px-3 py-1 rounded-md border border-white/20 mr-2"
              >
                Test
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-white transition-colors"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-2 sm:p-3 overflow-y-auto bg-gray-100">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 mb-3 ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {m.role === "assistant" && (
                  <img
                    src="/AI_Bot_Image.png"
                    alt="Bot"
                    className="w-7 h-7 rounded-full shadow-sm border-2 border-blue-200"
                  />
                )}
                <div
                  className={`max-w-[85%] p-1.5 sm:p-2 rounded-lg shadow-sm ${
                    m.role === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 rounded-bl-none"
                  }`}
                >
                  {m.text === "..." ? (
                    <div className="flex items-center justify-center gap-1.5 py-1">
                      <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    </div>
                  ) : (
                    <p className="text-sm leading-normal">{m.text}</p>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-2 sm:p-3 border-t border-gray-200 bg-white rounded-b-2xl flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything..."
              className="flex-1 px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white p-1.5 sm:p-2.5 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
              disabled={!input.trim()}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-gray-800 text-white p-1 rounded-full shadow-lg hover:bg-gray-500 transition-transform transform hover:scale-110"
          >
            <img
              src="/AI_Bot.png"
              alt="AI Bot"
              className="w-10 h-10 rounded-full"
            />
          </button>
          <span className="text-[10px] md:text-xs font-medium text-white bg-black/60 backdrop-blur-sm border border-white/20 px-1.5 py-0.5 rounded-md shadow-md">
            AI Bot
          </span>
        </div>
      )}
    </div>
  );
};

export default AIBot;
