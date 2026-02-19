import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  Bars3Icon,
  HomeIcon,
  UserIcon,
  CodeBracketIcon,
  BriefcaseIcon,
  FolderIcon,
  EnvelopeIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ scrollTo, onChatOpen }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const isResumePage = location.pathname === '/resume';

  // Theme toggle function
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Handle scroll effects (only on home page)
  useEffect(() => {
    if (isResumePage) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = links.map(l => l.id);
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isResumePage]);

  // Update scrolled state on resume page
  useEffect(() => {
    if (isResumePage) {
      const handleScroll = () => {
        setScrolled(window.scrollY > 20);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isResumePage]);

  const links = [
    { label: 'Home', id: 'hero', icon: HomeIcon, path: '/' },
    { label: 'About', id: 'about', icon: UserIcon, path: '/' },
    { label: 'Skills', id: 'skills', icon: CodeBracketIcon, path: '/' },
    { label: 'Resume', id: 'resume', icon: DocumentTextIcon, path: '/resume' },
    { label: 'Projects', id: 'projects', icon: FolderIcon, path: '/' },
    { label: 'Contact', id: 'contact', icon: EnvelopeIcon, path: '/' },
  ];

  const handleLinkClick = (link) => {
    if (link.path === '/resume') {
      // Navigate to resume page (handled by Link component)
      setMobileOpen(false);
    } else {
      scrollTo(link.id);
      setMobileOpen(false);
      setActiveSection(link.id);
    }
  };

  const isActiveLink = (link) => {
    if (link.path === '/resume') {
      return isResumePage;
    }
    return !isResumePage && activeSection === link.id;
  };

  // Animation variants
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100
      }
    }
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.4,
        ease: "easeOut",
        staggerChildren: 0.05
      }
    }
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        damping: 12
      }
    }
  };

  const themeVariants = {
    dark: { rotate: 0 },
    light: { rotate: 180 }
  };

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? isDarkMode
            ? 'bg-zinc-900/95 backdrop-blur-lg shadow-lg shadow-black/10'
            : 'bg-white/95 backdrop-blur-lg shadow-lg shadow-black/5'
          : isDarkMode
            ? 'bg-transparent'
            : 'bg-transparent'
        } border-b ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cursor-pointer"
          onClick={() => {
            if (isResumePage) {
              window.location.href = '/';
            } else {
              scrollTo('hero');
            }
          }}
        >
          <span className={`text-2xl sm:text-3xl font-bold tracking-tighter ${isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
            Varsha<span className="text-violet-500">.</span>
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = isActiveLink(link);

            return (
              <Link
                key={link.id}
                to={link.path}
                onClick={() => handleLinkClick(link)}
                className={`relative px-3 lg:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 group ${isDarkMode
                    ? isActive
                      ? 'text-violet-400'
                      : 'text-gray-300 hover:text-white'
                    : isActive
                      ? 'text-violet-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
              >
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2"
                >
                  <Icon className={`w-4 h-4 transition-transform group-hover:rotate-3 ${isActive && 'text-violet-500'
                    }`} />
                  {link.label}
                </motion.div>

                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${isDarkMode
                ? 'bg-zinc-800 hover:bg-zinc-700 text-yellow-400'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            whileHover={{ scale: 1.05, rotate: 15 }}
            whileTap={{ scale: 0.95 }}
            animate={isDarkMode ? 'dark' : 'light'}
            variants={themeVariants}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isDarkMode ? 'dark' : 'light'}
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isDarkMode ? (
                  <SunIcon className="w-5 h-5" />
                ) : (
                  <MoonIcon className="w-5 h-5" />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.button>

          {/* Chat Button */}
          <motion.button
            onClick={onChatOpen}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${isDarkMode
                ? 'bg-violet-600 hover:bg-violet-500'
                : 'bg-violet-500 hover:bg-violet-600'
              }`}
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChatBubbleLeftRightIcon className="w-5 h-5 text-white" />
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${isDarkMode
                ? 'bg-zinc-800 hover:bg-zinc-700'
                : 'bg-gray-100 hover:bg-gray-200'
              }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <XMarkIcon className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Bars3Icon className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className={`md:hidden overflow-hidden ${isDarkMode ? 'bg-zinc-900' : 'bg-white'
              } border-t ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}
          >
            <div className="flex flex-col py-4 px-4 gap-2">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = isActiveLink(link);

                return (
                  <Link
                    key={link.id}
                    to={link.path}
                    onClick={() => handleLinkClick(link)}
                  >
                    <motion.div
                      variants={mobileItemVariants}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 ${isDarkMode
                          ? isActive
                            ? 'bg-violet-600/20 text-violet-400'
                            : 'text-gray-300 hover:bg-zinc-800'
                          : isActive
                            ? 'bg-violet-100 text-violet-600'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive && 'text-violet-500'}`} />
                      <span className="font-medium">{link.label}</span>

                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-auto w-2 h-2 rounded-full bg-violet-500"
                        />
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      {!isResumePage && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) }}
          transition={{ duration: 0.1 }}
        />
      )}
    </motion.nav>
  );
}