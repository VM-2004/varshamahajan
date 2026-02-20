import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function AIChat({ isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentMenu, setCurrentMenu] = useState('main');
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Main menu options
  const mainMenu = {
    title: "🔍 Please select an option by typing the number:",
    options: [
      { number: 1, text: "Skills & Technologies" },
      { number: 2, text: "Projects" },
      { number: 3, text: "Experience" },
      { number: 4, text: "Education" },
      { number: 5, text: "Contact Information" },
      { number: 6, text: "Certifications" },
      { number: 7, text: "Freelance Work" },
      { number: 8, text: "Resume" },
      { number: 9, text: "About Varsha" },
      { number: 0, text: "Exit / Main Menu" }
    ]
  };

  // Skills submenu
  const skillsMenu = {
    title: "🎯 Select skill category by number:",
    options: [
      { number: 1, text: "Frontend Skills (React, TypeScript, Tailwind)" },
      { number: 2, text: "Backend Skills (Java, Spring Boot)" },
      { number: 3, text: "Database Skills" },
      { number: 4, text: "Tools & DevOps" },
      { number: 5, text: "All Skills" },
      { number: 0, text: "Back to Main Menu" }
    ]
  };

  // Projects submenu
  const projectsMenu = {
    title: "🚀 Select project by number:",
    options: [
      { number: 1, text: "FIRMS - FIR Management System" },
      { number: 2, text: "Authify - Authentication System" },
      { number: 3, text: "Student Portal" },
      { number: 4, text: "All Projects" },
      { number: 0, text: "Back to Main Menu" }
    ]
  };

  // Response database based on number selection
  const getResponseByNumber = (menu, number) => {
    switch (menu) {
      case 'main':
        return handleMainMenu(number);
      case 'skills':
        return handleSkillsMenu(number);
      case 'projects':
        return handleProjectsMenu(number);
      default:
        return mainMenu;
    }
  };

  const handleMainMenu = (num) => {
    switch (num) {
      case 1:
        setCurrentMenu('skills');
        return {
          text: formatMenu(skillsMenu),
          newMenu: 'skills'
        };
      case 2:
        setCurrentMenu('projects');
        return {
          text: formatMenu(projectsMenu),
          newMenu: 'projects'
        };
      case 3:
        return {
          text: "💼 Experience Details:\n\n1. Software Development Intern at SETTribe (May-Nov 2025)\n   • React + Tailwind development\n   • Built FIRMS with analytics dashboard\n   • 40% performance improvement\n\n2. Freelance Full Stack Developer (Jan 2024-Present)\n   • 10+ client projects\n   • Spring Boot + React\n   • 100% client satisfaction rate\n\nType 0 to return to Main Menu",
          newMenu: 'main'
        };
      case 4:
        return {
          text: "📚 Education Details:\n\n1. Bachelor of Computer Applications (BCA)\n2. Pratap College, Amalner (2022-2025)\n3. CGPA: 9.48/10.0\n4. Top performer for 3 consecutive semesters\n5. Led college tech club & organized hackathons\n\nType 0 to return to Main Menu",
          newMenu: 'main'
        };
      case 5:
        return {
          text: "📞 Contact Information:\n\n1. Email: varshapramodmahajan2004@gmail.com\n2. Phone: +91 76669 42110\n3. Location: India\n4. Available for freelance work\n5. Response within 24 hours\n\nType 0 to return to Main Menu",
          newMenu: 'main'
        };
      case 6:
        return {
          text: "🏆 Certifications:\n\n1. Java Developer Certification (GeeksforGeeks, 2024)\n2. Web Developer Certification (GeeksforGeeks, 2024)\n3. Spring Boot Masterclass (Udemy, 2024)\n4. MongoDB Developer Certification (2024)\n\nType 0 to return to Main Menu",
          newMenu: 'main'
        };
      case 7:
        return {
          text: "💻 Freelance Work:\n\n1. Available for freelance projects\n2. 10+ successful client deliveries\n3. 100% satisfaction rate\n4. Full-stack development\n5. Competitive rates\n\nContact via email/phone to discuss your project!\n\nType 0 to return to Main Menu",
          newMenu: 'main'
        };
      case 8:
        return {
          text: "📄 Resume:\n\n1. Download from navbar\n2. Visit Resume section\n3. Complete experience details\n4. Education & certifications\n5. Skills & projects\n\nType 0 to return to Main Menu",
          newMenu: 'main'
        };
      case 9:
        return {
          text: "👩‍💻 About Varsha:\n\n1. Java Full Stack Developer\n2. Passionate about scalable web apps\n3. Strong problem-solving skills\n4. Quick learner & team player\n5. Based in India\n6. Spring Boot + React expert\n\nType 0 to return to Main Menu",
          newMenu: 'main'
        };
      case 0:
        return {
          text: formatMenu(mainMenu),
          newMenu: 'main'
        };
      default:
        return {
          text: "❌ Invalid option. Please type a number from the menu.\n\n" + formatMenu(mainMenu),
          newMenu: 'main'
        };
    }
  };

  const handleSkillsMenu = (num) => {
    switch (num) {
      case 1:
        return {
          text: "🎨 Frontend Skills:\n\n1. React.js with Hooks\n2. TypeScript integration\n3. Tailwind CSS\n4. Responsive design\n5. State management (Context, Redux)\n6. Performance optimization\n\nType 0 for Main Menu, 00 for Skills Menu",
          newMenu: 'skills'
        };
      case 2:
        return {
          text: "☕ Backend Skills:\n\n1. Java (Core & Advanced)\n2. Spring Boot\n3. Spring AI\n4. REST APIs\n5. Microservices\n6. JWT & Security\n7. JPA/Hibernate\n\nType 0 for Main Menu, 00 for Skills Menu",
          newMenu: 'skills'
        };
      case 3:
        return {
          text: "🗄️ Database Skills:\n\n1. MongoDB (NoSQL, Aggregation)\n2. MySQL (Relational)\n3. PostgreSQL (Advanced)\n4. Redis (Caching)\n5. Data modeling\n\nType 0 for Main Menu, 00 for Skills Menu",
          newMenu: 'skills'
        };
      case 4:
        return {
          text: "🛠️ Tools & DevOps:\n\n1. Git & GitHub\n2. Docker\n3. AWS\n4. Jira\n5. Postman\n6. VS Code, IntelliJ IDEA\n\nType 0 for Main Menu, 00 for Skills Menu",
          newMenu: 'skills'
        };
      case 5:
        return {
          text: "🎯 Complete Tech Stack:\n\nFrontend:\n1. React.js\n2. TypeScript\n3. Tailwind CSS\n\nBackend:\n4. Java\n5. Spring Boot\n6. REST APIs\n\nDatabase:\n7. MongoDB\n8. MySQL\n9. PostgreSQL\n10. Redis\n\nTools:\n11. Git, Docker, AWS\n\nType 0 for Main Menu, 00 for Skills Menu",
          newMenu: 'skills'
        };
      case 0:
        setCurrentMenu('main');
        return {
          text: formatMenu(mainMenu),
          newMenu: 'main'
        };
      case 0:
        return {
          text: formatMenu(skillsMenu),
          newMenu: 'skills'
        };
      default:
        return {
          text: "❌ Invalid option. Please type a number from the menu.\n\n" + formatMenu(skillsMenu),
          newMenu: 'skills'
        };
    }
  };

  const handleProjectsMenu = (num) => {
    switch (num) {
      case 1:
        return {
          text: "📊 FIRMS - FIR Management System:\n\n1. React + Spring Boot + MongoDB\n2. Analytics dashboard with Chart.js\n3. Real-time FIR status tracking\n4. Document management system\n5. Role-based access\n6. Automated notifications\n\nType 0 for Main Menu, 00 for Projects Menu",
          newMenu: 'projects'
        };
      case 2:
        return {
          text: "🔐 Authify - Authentication System:\n\n1. Spring Boot + React\n2. JWT authentication\n3. OAuth2 integration (Google, GitHub)\n4. Multi-factor authentication (MFA)\n5. Role-based access control\n6. Redis session management\n\nType 0 for Main Menu, 00 for Projects Menu",
          newMenu: 'projects'
        };
      case 3:
        return {
          text: "📱 Student Portal:\n\n1. React + Node.js + PostgreSQL\n2. Student dashboard\n3. Attendance tracking\n4. Assignment submission\n5. Real-time notifications\n6. Performance analytics\n\nType 0 for Main Menu, 00 for Projects Menu",
          newMenu: 'projects'
        };
      case 4:
        return {
          text: "🚀 All Projects:\n\n1. FIRMS - FIR Management System\n   • React + Spring Boot + MongoDB\n   • Analytics dashboard\n\n2. Authify - Authentication System\n   • Spring Boot + React + JWT\n   • OAuth2 + MFA\n\n3. Student Portal\n   • React + Node.js + PostgreSQL\n   • Attendance & assignments\n\nType 0 for Main Menu, 00 for Projects Menu",
          newMenu: 'projects'
        };
      case 0:
        setCurrentMenu('main');
        return {
          text: formatMenu(mainMenu),
          newMenu: 'main'
        };
      case 0:
        return {
          text: formatMenu(projectsMenu),
          newMenu: 'projects'
        };
      default:
        return {
          text: "❌ Invalid option. Please type a number from the menu.\n\n" + formatMenu(projectsMenu),
          newMenu: 'projects'
        };
    }
  };

  const formatMenu = (menu) => {
    let menuText = menu.title + "\n\n";
    menu.options.forEach(opt => {
      menuText += `${opt.number}. ${opt.text}\n`;
    });
    return menuText;
  };

  // Initialize chat when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: Date.now(),
          text: "👋 Welcome to Varsha's Portfolio Assistant!\n\n" + formatMenu(mainMenu),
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

  // Handle sending messages
  const handleSendMessage = (e) => {
    e?.preventDefault();

    if (!inputText.trim() || isLoading) return;

    const userInput = inputText.trim();

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: userInput,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    // Simulate typing delay
    setTimeout(() => {
      // Check if input is a number
      const num = parseInt(userInput);

      let response;
      if (!isNaN(num)) {
        // Handle menu navigation
        if (userInput === '00') {
          // Go back to current menu
          if (currentMenu === 'skills') {
            response = { text: formatMenu(skillsMenu), newMenu: 'skills' };
          } else if (currentMenu === 'projects') {
            response = { text: formatMenu(projectsMenu), newMenu: 'projects' };
          } else {
            response = { text: formatMenu(mainMenu), newMenu: 'main' };
          }
        } else {
          response = getResponseByNumber(currentMenu, num);
        }
      } else {
        // Handle text input - show main menu
        response = {
          text: "Please type a number from the menu:\n\n" + formatMenu(mainMenu),
          newMenu: 'main'
        };
      }

      if (response.newMenu) {
        setCurrentMenu(response.newMenu);
      }

      const botMessage = {
        id: Date.now() + 1,
        text: response.text,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 600);
  };

  // Clear chat history
  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now(),
        text: "Chat cleared!\n\n" + formatMenu(mainMenu),
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
    setCurrentMenu('main');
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
          <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Varsha's Assistant</h3>
              <p className="text-xs text-violet-200">Number-based FAQ</p>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-violet-200 hover:text-white p-1"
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
                className="text-violet-200 hover:text-white p-1"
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
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className={`max-w-xs p-3 rounded-lg whitespace-pre-line ${message.sender === "user"
                      ? "bg-violet-600 text-white rounded-br-none"
                      : "bg-white dark:bg-zinc-800 text-gray-800 dark:text-zinc-100 border border-gray-200 dark:border-zinc-700 rounded-bl-none"
                      }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${message.sender === "user"
                        ? "text-violet-200"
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
                placeholder="Type a number..."
                className="flex-1 px-4 py-2 bg-gray-100 dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-zinc-500"
                disabled={isLoading}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-violet-600 to-purple-600 text-white p-2 rounded-xl hover:shadow-lg hover:shadow-violet-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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
              Type a number to navigate • 0 = Main Menu • 00 = Back
            </p>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}