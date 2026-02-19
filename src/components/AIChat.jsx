import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function AIChat({ isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Your Mistral API key - get from https://console.mistral.ai/
  const MISTRAL_API_KEY = "pwFuWGlWts87xRXGJL4qi2fO8RTLv6zw";

  // Mistral API endpoint
  const API_URL = "https://api.mistral.ai/v1/chat/completions";

  // Initialize chat when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: Date.now(),
          text: "Hi! I'm Varsha's AI assistant powered by Mistral AI 🤖\n\nI can answer questions about:\n• Technical skills & expertise\n• Projects (FIRMS, Authify, Student Portal)\n• Internship experience at SETTribe\n• Education & certifications\n• Freelance work\n• Contact information\n\nWhat would you like to know?",
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
    }
  }, [isOpen]);

  // Scroll to bottom when new messages are added
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input when chat is opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
  }, [isOpen]);

  // Context about Varsha for the AI
  const getSystemPrompt = () => {
    return `You are Varsha's AI assistant. Answer questions based ONLY on this information:

PERSONAL:
- Name: Varsha Mahajan
- Role: Java Full Stack Developer
- Email: varshapramodmahajan2004@gmail.com
- Phone: +91 76669 42110
- Location: India

EDUCATION:
- BCA at Pratap College, Amalner (2022-2025)
- CGPA: 9.48/10.0 (Top performer)
- Led college tech club

EXPERIENCE:
1. Intern at SETTribe (May-Nov 2025)
   - React + Tailwind development
   - Built FIRMS with analytics
   - 40% performance improvement

2. Freelance Full Stack Dev (Jan 2024-Present)
   - 10+ client projects
   - Spring Boot + React
   - 100% satisfaction rate

PROJECTS:
1. FIRMS: React + Spring Boot + MongoDB (Analytics dashboard)
2. Authify: Spring Boot + React + JWT + OAuth2 + MFA
3. Student Portal: React + Node.js + PostgreSQL

SKILLS:
- Frontend: React, TypeScript, Tailwind
- Backend: Java, Spring Boot, REST APIs
- Database: MongoDB, MySQL, PostgreSQL, Redis
- Tools: Git, Docker, AWS, Jira

Keep responses friendly, concise (2-3 lines max), and use emojis. If asked about something not in this info, say: "I don't have that information. Ask me about Varsha's skills, projects, or experience!"`;
  };

  // Handle sending messages
  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      // Prepare conversation history for context
      const conversationHistory = messages.map(msg => ({
        role: msg.sender === "user" ? "user" : "assistant",
        content: msg.text
      }));

      // Add system prompt and current user message
      const apiMessages = [
        { role: "system", content: getSystemPrompt() },
        ...conversationHistory,
        { role: "user", content: inputText }
      ];

      // Call Mistral API
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${MISTRAL_API_KEY}`
        },
        body: JSON.stringify({
          model: "mistral-small-latest", // Options: mistral-small-latest, mistral-medium-latest, mistral-large-latest
          messages: apiMessages,
          temperature: 0.7,
          max_tokens: 300,
          top_p: 0.95
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Mistral API Error:", errorData);
        throw new Error(errorData.error?.message || "Failed to fetch response");
      }

      const data = await response.json();
      const aiResponse = data.choices[0].message.content;

      // Add bot response
      const botMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error);

      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting. Please try again or contact Varsha directly:\n📧 varshapramodmahajan2004@gmail.com\n📱 +91 76669 42110",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Clear chat history
  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now(),
        text: "Chat cleared! How can I help you with Varsha's portfolio?",
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-[100] md:inset-auto md:bottom-6 md:right-6 md:w-96 md:h-[600px] bg-white dark:bg-zinc-900 rounded-none md:rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-800 shadow-2xl flex flex-col"
        >
          {/* Chat header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Varsha's Assistant</h3>
              <p className="text-xs text-indigo-200">Powered by Mistral AI</p>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-indigo-200 hover:text-white p-1"
                onClick={handleClearChat}
                title="Clear chat"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="text-indigo-200 hover:text-white p-1"
                title="Close"
              >
                <XMarkIcon className="h-5 w-5" />
              </motion.button>
            </div>
          </div>

          {/* Messages container */}
          <div
            ref={chatContainerRef}
            className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-zinc-900"
          >
            <div className="space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className={`max-w-xs p-3 rounded-lg ${message.sender === "user"
                        ? "bg-indigo-600 text-white rounded-br-none"
                        : "bg-white dark:bg-zinc-800 text-gray-800 dark:text-zinc-100 border border-gray-200 dark:border-zinc-700 rounded-bl-none"
                      }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${message.sender === "user"
                          ? "text-indigo-200"
                          : "text-gray-500 dark:text-zinc-500"
                        }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg rounded-bl-none p-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Input area */}
          <form
            onSubmit={handleSendMessage}
            className="p-4 border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
          >
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about Varsha's work..."
                className="flex-1 px-4 py-2 bg-gray-100 dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-zinc-500"
                disabled={isLoading}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-2 rounded-xl hover:shadow-lg hover:shadow-indigo-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!inputText.trim() || isLoading}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </motion.button>
            </div>
            <p className="text-center text-[10px] text-gray-500 dark:text-zinc-600 mt-2">
              Powered by Mistral AI • 500K tokens/min free tier
            </p>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}