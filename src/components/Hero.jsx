import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownIcon, SparklesIcon, CodeBracketIcon } from '@heroicons/react/24/outline';
import { useRef, useEffect, useState } from 'react';

export default function Hero({ scrollTo }) {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) * 0.05,
        y: (e.clientY - window.innerHeight / 2) * 0.05,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      }
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen pt-20 flex items-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20" />

        {/* Animated Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />

        {/* Floating Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-20 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="max-w-7xl mx-auto px-6 w-full"
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 relative"
          >
            {/* Animated Badge */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-white/20 backdrop-blur-sm"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2.5 h-2.5 bg-green-400 rounded-full"
              />
              <SparklesIcon className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Open to Full Stack Opportunities
              </span>
            </motion.div>

            {/* Animated Title */}
            <motion.div variants={itemVariants} className="relative">
              <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none">
                <motion.span
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="inline-block bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent"
                >
                  Varsha
                </motion.span>
                <br />
                <motion.span
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, type: "spring" }}
                  className="inline-block bg-gradient-to-r from-blue-200 via-purple-200 to-white bg-clip-text text-transparent"
                >
                  Mahajan
                </motion.span>
              </h1>

              {/* Animated Underline */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-4 left-0 w-32 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
              />
            </motion.div>

            {/* Role with Typewriter Effect */}
            <motion.div variants={itemVariants}>
              <p className="text-4xl text-zinc-300 flex items-center gap-3">
                <CodeBracketIcon className="w-8 h-8 text-purple-400" />
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Java Full Stack Developer
                </motion.span>
              </p>
            </motion.div>

            {/* Description with Highlight */}
            <motion.p
              variants={itemVariants}
              className="max-w-lg text-lg text-zinc-400 leading-relaxed"
            >
              Passionate about building{' '}
              <motion.span
                whileHover={{ scale: 1.1 }}
                className="inline-block text-white bg-gradient-to-r from-purple-500/20 to-blue-500/20 px-2 py-1 rounded-md"
              >
                scalable
              </motion.span>
              , beautiful web applications with{' '}
              <motion.span
                whileHover={{ scale: 1.1 }}
                className="inline-block text-white font-semibold"
              >
                Spring Boot + React
              </motion.span>{' '}
              ecosystem.
            </motion.p>

            {/* Animated Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollTo('projects')}
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl font-semibold flex items-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">See My Work</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowDownIcon className="w-5 h-5 relative z-10" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.a
                href="mailto:varshapramodmahajan2004@gmail.com"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white/30 rounded-2xl hover:border-purple-400 transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">Hire Me</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Animated Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              duration: 1,
              type: "spring",
              stiffness: 100,
              damping: 20
            }}
            className="flex justify-center perspective-1000"
            style={{
              x: mousePosition.x,
              y: mousePosition.y,
            }}
          >
            <motion.div
              animate={floatingAnimation}
              className="relative"
            >
              {/* Glow Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[5rem] blur-2xl -z-10"
              />

              {/* Image Container */}
              <div className="relative w-80 h-80 md:w-[420px] md:h-[420px] rounded-[4rem] overflow-hidden border-4 border-white/20 shadow-2xl transform-gpu rotate-3d hover:rotate-0 transition-transform duration-500">
                <img
                  src="./profile.png"
                  alt="Varsha"
                  className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />

                {/* Floating Tech Icons */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center"
                >
                  <CodeBracketIcon className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-zinc-400"
        >
          <span className="text-sm">Scroll</span>
          <ArrowDownIcon className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}