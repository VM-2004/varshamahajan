import { motion } from 'framer-motion';
import {
  HeartIcon,
  CodeBracketIcon,
  ArrowTopRightOnSquareIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: 'github',
      href: 'https://github.com/VM-2004',
      label: 'GitHub',
      color: 'hover:text-gray-300',
      iconUrl: 'https://img.icons8.com/ios-glyphs/30/ffffff/github.png'
    },
    {
      icon: 'linkedin',
      href: 'https://www.linkedin.com/in/varsha-mahajan-fsd/',
      label: 'LinkedIn',
      color: 'hover:text-blue-400',
      iconUrl: 'https://img.icons8.com/ios-glyphs/30/ffffff/linkedin.png'
    },
    {
      icon: 'twitter',
      href: '#',
      label: 'Twitter',
      color: 'hover:text-blue-300',
      iconUrl: 'https://img.icons8.com/ios-glyphs/30/ffffff/twitterx--v1.png'
    },
    {
      icon: 'instagram',
      href: '#',
      label: 'Instagram',
      color: 'hover:text-pink-400',
      iconUrl: 'https://img.icons8.com/ios-glyphs/30/ffffff/instagram-new.png'
    }
  ];

  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Resume', href: '/resume' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  const contactInfo = [
    { icon: EnvelopeIcon, text: 'varshapramodmahajan2004@gmail.com', href: 'mailto:varshapramodmahajan2004@gmail.com' },
    { icon: PhoneIcon, text: '+91 76669 42110', href: 'tel:+917666942110' },
    { icon: MapPinIcon, text: 'India', href: '#' }
  ];

  const techStack = ['React', 'Spring Boot', 'Tailwind', 'Java', 'TypeScript', 'MongoDB'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100
      }
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-zinc-950 to-black border-t border-white/5 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.2) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />

        {/* Gradient Orbs */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-4 gap-10 py-16 border-b border-white/5"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent mb-4">
              Varsha Mahajan
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4">
              Java Full Stack Developer passionate about building scalable, beautiful web applications with Spring Boot and React ecosystem.
            </p>

            {/* Social Links with Icons8 */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 bg-zinc-800/50 rounded-lg border border-zinc-700/50 text-zinc-400 ${social.color} transition-all duration-300 hover:border-violet-500/50 hover:bg-zinc-800 group`}
                  aria-label={social.label}
                >
                  <img
                    src={social.iconUrl}
                    alt={social.label}
                    className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="col-span-1">
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-violet-500 to-emerald-500 rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-violet-400 transition-colors duration-300 flex items-center gap-2 text-sm"
                  >
                    <ArrowTopRightOnSquareIcon className="w-3 h-3" />
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="col-span-1">
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-violet-500 to-emerald-500 rounded-full" />
              Contact
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-zinc-400 hover:text-violet-400 transition-colors duration-300 flex items-center gap-3 text-sm group"
                    >
                      <item.icon className="w-4 h-4 text-zinc-500 group-hover:text-violet-400 transition-colors" />
                      <span className="break-all">{item.text}</span>
                    </a>
                  ) : (
                    <span className="text-zinc-400 flex items-center gap-3 text-sm">
                      <item.icon className="w-4 h-4 text-zinc-500" />
                      {item.text}
                    </span>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Tech Stack */}
          <motion.div variants={itemVariants} className="col-span-1">
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-gradient-to-b from-violet-500 to-emerald-500 rounded-full" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-3 py-1 text-xs bg-zinc-800/50 rounded-lg text-zinc-400 border border-zinc-700/50 hover:border-violet-500/50 hover:text-violet-400 transition-all duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="py-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          {/* Copyright */}
          <div className="text-sm text-zinc-500 flex items-center gap-2 flex-wrap justify-center">
            <span>© {currentYear} Varsha Mahajan</span>
            <span className="w-1 h-1 bg-zinc-600 rounded-full" />
            <span className="flex items-center gap-1">
              Built with <HeartIcon className="w-3 h-3 text-red-400" /> using
            </span>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <motion.a
              href="https://react.dev"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="text-xs text-zinc-500 hover:text-violet-400 transition-colors flex items-center gap-1"
            >
              <CodeBracketIcon className="w-3 h-3" />
              React
            </motion.a>
            <span className="text-zinc-700">•</span>
            <motion.a
              href="https://vitejs.dev"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="text-xs text-zinc-500 hover:text-violet-400 transition-colors"
            >
              Vite
            </motion.a>
            <span className="text-zinc-700">•</span>
            <motion.a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="text-xs text-zinc-500 hover:text-violet-400 transition-colors"
            >
              Tailwind
            </motion.a>
            <span className="text-zinc-700">•</span>
            <motion.span
              whileHover={{ y: -2 }}
              className="text-xs text-zinc-500 hover:text-violet-400 transition-colors cursor-default"
            >
              ☕ Coffee
            </motion.span>
          </div>

          {/* Hosting Info */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xs text-zinc-600 flex items-center gap-2"
          >
            <span>Proudly hosted on</span>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-400 hover:text-violet-300 transition-colors font-medium"
            >
              Vercel
            </a>
            <span>•</span>
            <a
              href="https://netlify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              Netlify
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Bottom Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent"
      />
    </footer>
  );
}