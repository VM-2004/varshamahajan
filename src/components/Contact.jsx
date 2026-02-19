import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  EnvelopeIcon,
  PhoneIcon,
  CheckCircleIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const formRef = useRef(null);

  const WEB3FORMS_ACCESS_KEY = "d36e842e-b2f1-49f4-b6a0-217ba4c7b306";

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(formRef.current);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setShowModal(true);
        setFormState({ name: '', email: '', message: '' });

        // Auto hide modal after 5 seconds
        setTimeout(() => {
          setShowModal(false);
          setStatus('idle');
        }, 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
        setShowModal(true);
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
      setShowModal(true);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    if (status === 'success') {
      setTimeout(() => setStatus('idle'), 300);
    }
  };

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

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300
      }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.2
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const contactInfo = [
    {
      icon: PhoneIcon,
      label: 'Phone',
      value: '+91 76669 42110',
      href: 'tel:+917666942110',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: EnvelopeIcon,
      label: 'Email',
      value: 'varshapramodmahajan2004@gmail.com',
      href: 'mailto:varshapramodmahajan2004@gmail.com',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: ClockIcon,
      label: 'Response Time',
      value: 'Within 24 hours',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-gradient-to-b from-black to-zinc-900">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.2) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />

        {/* Floating Orbs */}
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-20 -left-20 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="text-violet-400 text-sm tracking-[4px] font-medium inline-block mb-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            05 — LET'S CONNECT
          </motion.span>

          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can work together
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              {/* Glow background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${info.color} rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}
              />

              {info.href ? (
                <a
                  href={info.href}
                  target={info.href.startsWith("mailto:") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="block p-6 bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-800 hover:border-violet-500/50 transition-all duration-300 h-full"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${info.color} bg-opacity-10 p-3 mb-4 flex items-center justify-center`}>
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-sm font-medium text-zinc-400 mb-1.5">{info.label}</h3>
                  <p className="text-white font-medium break-all hyphens-auto" title={info.value}>
                    {info.value}
                  </p>
                </a>
              ) : (
                <div className="p-6 bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-800 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${info.color} bg-opacity-10 p-3 mb-4 flex items-center justify-center`}>
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-sm font-medium text-zinc-400 mb-1.5">{info.label}</h3>
                  <p className="text-white font-medium">{info.value}</p>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative"
        >
          {/* Form Card */}
          <div className="relative bg-zinc-900/50 backdrop-blur-sm rounded-3xl border border-zinc-800 p-8 md:p-10">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-600/10 to-purple-600/10 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-600/10 to-teal-600/10 rounded-full blur-2xl" />

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="relative space-y-6"
            >
              <input
                type="hidden"
                name="access_key"
                value={WEB3FORMS_ACCESS_KEY}
              />
              <input
                type="hidden"
                name="subject"
                value="New Contact Form Submission from Portfolio"
              />
              <input
                type="hidden"
                name="from_name"
                value="Varsha Mahajan Portfolio"
              />

              {/* Name Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-6 py-4 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all duration-300 disabled:opacity-50"
                  placeholder="John Doe"
                />
              </motion.div>

              {/* Email Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-6 py-4 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all duration-300 disabled:opacity-50"
                  placeholder="john@example.com"
                />
              </motion.div>

              {/* Message Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  rows={6}
                  value={formState.message}
                  onChange={handleChange}
                  required
                  disabled={status === 'submitting'}
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-6 py-4 text-white placeholder-zinc-500 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all duration-300 disabled:opacity-50 resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full relative group overflow-hidden"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative px-8 py-5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl font-semibold text-white flex items-center justify-center gap-3">
                      {status === 'submitting' ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <PaperAirplaneIcon className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                          Send Message
                        </>
                      )}
                    </div>
                  </motion.div>
                </button>
              </motion.div>
            </form>
          </div>
        </motion.div>

        {/* Success/Error Modal - Perfectly Centered */}
        <AnimatePresence>
          {showModal && (
            <>
              {/* Modal Overlay */}
              <motion.div
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={closeModal}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
              />

              {/* Modal Container - Perfect Centering */}
              <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
                <motion.div
                  variants={modalVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="w-full max-w-md mx-4 pointer-events-auto"
                >
                  <div className={`relative p-8 rounded-2xl ${status === 'success'
                    ? 'bg-gradient-to-br from-emerald-900/90 to-teal-900/90 border-emerald-500/30'
                    : 'bg-gradient-to-br from-red-900/90 to-orange-900/90 border-red-500/30'
                    } border backdrop-blur-xl`}
                  >
                    {/* Close Button */}
                    <button
                      onClick={closeModal}
                      className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <XMarkIcon className="w-5 h-5 text-zinc-400" />
                    </button>

                    {/* Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.1 }}
                      className={`w-20 h-20 mx-auto mb-6 rounded-full ${status === 'success' ? 'bg-emerald-500/20' : 'bg-red-500/20'
                        } flex items-center justify-center`}
                    >
                      {status === 'success' ? (
                        <CheckCircleIcon className="w-10 h-10 text-emerald-400" />
                      ) : (
                        <ChatBubbleLeftRightIcon className="w-10 h-10 text-red-400" />
                      )}
                    </motion.div>

                    {/* Content */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-center"
                    >
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {status === 'success' ? 'Message Sent!' : 'Oops! Something went wrong'}
                      </h3>

                      <p className={`${status === 'success' ? 'text-emerald-300' : 'text-red-300'
                        } mb-6`}>
                        {status === 'success'
                          ? "Thank you for reaching out! I'll get back to you within 24 hours."
                          : errorMessage || 'Please try again or contact me directly via email/phone.'
                        }
                      </p>

                      {status === 'error' && (
                        <div className="space-y-3">
                          <a
                            href="mailto:varshapramodmahajan2004@gmail.com"
                            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                          >
                            <EnvelopeIcon className="w-4 h-4" />
                            varshapramodmahajan2004@gmail.com
                          </a>
                          <a
                            href="tel:+917666942110"
                            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                          >
                            <PhoneIcon className="w-4 h-4" />
                            +91 76669 42110
                          </a>
                        </div>
                      )}

                      {status === 'success' && (
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 5, ease: "linear" }}
                          className="h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mt-6"
                        />
                      )}
                    </motion.div>

                    {/* Close Button */}
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      onClick={closeModal}
                      className="w-full mt-6 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium transition-colors"
                    >
                      Close
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>

        {/* Alternative Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-zinc-500 text-sm">
            Prefer direct contact? Reach out via{' '}
            <a href="mailto:varshapramodmahajan2004@gmail.com" className="text-violet-400 hover:text-violet-300 transition-colors">
              email
            </a>{' '}
            or{' '}
            <a href="tel:+917666942110" className="text-violet-400 hover:text-violet-300 transition-colors">
              phone
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}