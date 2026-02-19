import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { 
  CodeBracketIcon, 
  SparklesIcon, 
  CommandLineIcon,
  CpuChipIcon,
  RocketLaunchIcon,
  CircleStackIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

export default function About() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });
  const isTextInView = useInView(textRef, { once: false, amount: 0.5 });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) * 0.02,
        y: (e.clientY - window.innerHeight / 2) * 0.02,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const techStack = [
    { name: 'Spring Boot', icon: CpuChipIcon, color: 'from-green-500 to-emerald-500' },
    { name: 'Spring AI', icon: SparklesIcon, color: 'from-purple-500 to-pink-500' },
    { name: 'React.js', icon: CodeBracketIcon, color: 'from-cyan-500 to-blue-500' },
    { name: 'TypeScript', icon: CommandLineIcon, color: 'from-blue-500 to-indigo-500' },
    { name: 'Databases', icon: CircleStackIcon, color: 'from-yellow-500 to-orange-500' },
  ];

  const achievements = [
    { number: '6+', label: 'Months Experience', icon: RocketLaunchIcon },
    { number: '10+', label: 'Projects Completed', icon: GlobeAltIcon },
    { number: '100%', label: 'Client Satisfaction', icon: SparklesIcon },
  ];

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
    hidden: { opacity: 0, y: 30 },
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

  const numberVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
      }
    }
  };

  return (
    <motion.section 
      ref={sectionRef}
      id="about" 
      className="relative py-28 overflow-hidden border-t border-white/10"
      style={{ opacity }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient Orbs */}
        <motion.div
          style={{ y, x: mousePosition.x }}
          className="absolute top-20 -left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, -200]), x: mousePosition.y }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <motion.div 
        style={{ scale }}
        className="max-w-6xl mx-auto px-6 relative"
      >
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-4">
            <motion.span 
              animate={{ width: [0, 100, 100] }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="h-px bg-gradient-to-r from-purple-500 to-blue-500"
            />
            <motion.span 
              className="text-sm tracking-[4px] bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-semibold"
            >
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✦
              </motion.span>{' '}
              01 — ABOUT ME{' '}
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                ✦
              </motion.span>
            </motion.span>
          </motion.div>

          <motion.h2 
            variants={itemVariants}
            className="text-6xl md:text-7xl font-bold tracking-tighter leading-tight"
          >
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Self-driven Java
            </span>
            <br />
            <span className="relative">
              <motion.span
                animate={{ 
                  backgroundPosition: ['0%', '100%', '0%'],
                }}
                transition={{ duration: 10, repeat: Infinity }}
                className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent bg-[length:200%_auto]"
              >
                Full Stack Developer
              </motion.span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
              />
            </span>
          </motion.h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-16 mt-16">
          {/* Left Column - Description */}
          <motion.div
            ref={textRef}
            variants={containerVariants}
            initial="hidden"
            animate={isTextInView ? "visible" : "hidden"}
          >
            <motion.div 
              variants={itemVariants}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -left-4 -top-4 w-8 h-8 border-2 border-purple-500/30 rounded-full"
              />
              <p className="text-lg md:text-xl text-zinc-300 leading-relaxed relative z-10">
                With strong expertise in{' '}
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="inline-block text-white bg-gradient-to-r from-green-500/20 to-emerald-500/20 px-3 py-1 rounded-lg"
                >
                  Spring Boot
                </motion.span>
                ,{' '}
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="inline-block text-white bg-gradient-to-r from-purple-500/20 to-pink-500/20 px-3 py-1 rounded-lg"
                >
                  Spring AI
                </motion.span>
                , React.js, TypeScript, and modern databases, I build production-ready,
                scalable web applications.
              </p>
              
              <motion.div
                initial={{ width: 0 }}
                animate={isTextInView ? { width: '100%' } : { width: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="h-px bg-gradient-to-r from-purple-500/50 via-blue-500/50 to-transparent my-8"
              />

              <motion.p 
                variants={itemVariants}
                className="text-zinc-400 text-lg"
              >
                I recently completed a{' '}
                <motion.span
                  animate={{ 
                    color: ['#a78bfa', '#60a5fa', '#a78bfa'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="font-semibold"
                >
                  6-month Software Development Internship
                </motion.span>{' '}
                at SETTribe where I contributed to real-world projects and gained valuable industry experience.
              </motion.p>
            </motion.div>

            {/* Achievement Stats */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate={isTextInView ? "visible" : "hidden"}
              className="grid grid-cols-3 gap-4 mt-12"
            >
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  variants={numberVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <item.icon className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                  <motion.div 
                    className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  >
                    {item.number}
                  </motion.div>
                  <div className="text-xs text-zinc-500">{item.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Tech Stack */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
            style={{
              x: mousePosition.x,
              y: mousePosition.y,
            }}
          >
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
            >
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <CommandLineIcon className="w-5 h-5 text-purple-400" />
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Tech Stack Expertise
                </span>
              </h3>
              
              <div className="space-y-4">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ x: 10 }}
                    className="group relative"
                  >
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-300">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${tech.color} bg-opacity-20`}>
                        <tech.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="flex-1 text-zinc-300">{tech.name}</span>
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400"
                      />
                    </div>
                    
                    {/* Progress Bar */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                      style={{ width: `${90 - index * 5}%`, transformOrigin: 'left' }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Floating Decorative Elements */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 20, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-20 h-20 border border-purple-500/20 rounded-full"
              />
              <motion.div
                animate={{
                  rotate: [360, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 15, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 border border-blue-500/20 rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"
        />
      </motion.div>
    </motion.section>
  );
}