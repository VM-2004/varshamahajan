import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  BriefcaseIcon, AcademicCapIcon, CalendarIcon, MapPinIcon,
  ClockIcon, StarIcon, CodeBracketIcon, SparklesIcon,
  TrophyIcon, ChevronRightIcon, ArrowDownTrayIcon,
  BookOpenIcon, BuildingOfficeIcon, RocketLaunchIcon,
  CheckBadgeIcon, CpuChipIcon
} from '@heroicons/react/24/outline';

export default function CareerRoadmap() {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const isInView = useInView(sectionRef, { once: false, amount: 0.15 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 20%", "end 80%"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  const milestoneDotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.15,
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    })
  };

  // Updated card variants for scroll-based fade in/out
  const createCardVariants = (index) => ({
    hidden: {
      opacity: 0,
      x: index % 2 === 0 ? -100 : 100,
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        mass: 1,
        delay: index * 0.15
      }
    },
    exit: {
      opacity: 0,
      x: index % 2 === 0 ? 100 : -100,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  });

  const journey = [
    // 1. EDUCATION - The Foundation
    {
      stage: "Foundation",
      icon: AcademicCapIcon,
      title: "Bachelor of Computer Applications",
      organization: "Pratap College, Amalner",
      period: "2022 – 2025",
      description: "Built strong computer science fundamentals with exceptional academic performance",
      achievements: [
        "Achieved CGPA of 9.48/10.0 - Top performer for 3 consecutive semesters",
        "Led college tech club, organized hackathons and coding workshops",
        "Developed minor project using Java Spring Boot",
        "Participated in multiple national-level coding competitions"
      ],
      metrics: [
        { label: "CGPA", value: "9.48/10", icon: StarIcon, color: "amber" },
        { label: "Semesters", value: "6", icon: BookOpenIcon, color: "blue" },
        { label: "Projects", value: "5+", icon: CodeBracketIcon, color: "purple" }
      ],
      color: "indigo",
      gradient: "from-indigo-600 to-blue-600",
      position: "start"
    },

    // 2. INTERNSHIP - Professional Experience
    {
      stage: "Professional Growth",
      icon: BriefcaseIcon,
      title: "Software Development Intern",
      organization: "SETTribe",
      period: "May 2025 – Nov 2025",
      description: "Gained hands-on industry experience in full-stack development",
      achievements: [
        "Developed responsive web applications using React.js and Tailwind CSS",
        "Built FIR Management System with interactive analytics dashboard",
        "Improved application performance by 40% through code optimization",
        "Integrated RESTful APIs and collaborated in Agile environment"
      ],
      technologies: ["React", "Tailwind", "REST APIs", "Git", "Agile"],
      metrics: [
        { label: "Duration", value: "6 months", icon: ClockIcon, color: "violet" },
        { label: "Projects", value: "3", icon: RocketLaunchIcon, color: "green" },
        { label: "Impact", value: "+40%", icon: SparklesIcon, color: "yellow" }
      ],
      color: "violet",
      gradient: "from-violet-600 to-purple-600",
      position: "end"
    },

    // 3. FREELANCE - Entrepreneurial Journey
    {
      stage: "Entrepreneurship",
      icon: CodeBracketIcon,
      title: "Full Stack Freelance Developer",
      organization: "Self-Employed",
      period: "Jan 2024 – Present",
      description: "Building client solutions independently while expanding technical expertise",
      achievements: [
        "Delivered 10+ client projects including e-commerce platforms and business dashboards",
        "Developed custom Spring Boot APIs with JWT authentication",
        "Created real-time React applications with WebSocket integration",
        "Maintained 100% client satisfaction rate with ongoing support"
      ],
      technologies: ["Spring Boot", "React", "MongoDB", "JWT", "AWS"],
      stats: [
        { label: "Projects", value: "10+", icon: RocketLaunchIcon },
        { label: "Clients", value: "8", icon: BuildingOfficeIcon },
        { label: "Hours", value: "500+", icon: ClockIcon },
        { label: "Rating", value: "5.0", icon: StarIcon }
      ],
      metrics: [
        { label: "Experience", value: "1+ year", icon: CalendarIcon, color: "emerald" },
        { label: "Success Rate", value: "100%", icon: CheckBadgeIcon, color: "green" },
        { label: "Technologies", value: "10+", icon: CpuChipIcon, color: "teal" }
      ],
      color: "emerald",
      gradient: "from-emerald-600 to-teal-600",
      position: "start"
    }
  ];

  const achievements = [
    {
      icon: TrophyIcon,
      title: "Java Developer Certification",
      issuer: "GeeksforGeeks",
      year: "2024",
      color: "amber"
    },
    {
      icon: TrophyIcon,
      title: "Web Developer Certification",
      issuer: "GeeksforGeeks",
      year: "2024",
      color: "amber"
    },
    {
      icon: TrophyIcon,
      title: "Spring Boot Masterclass",
      issuer: "Udemy",
      year: "2024",
      color: "amber"
    }
  ];

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900 to-black"
    >
      {/* Sophisticated Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 200]) }}
          className="absolute top-20 -left-20 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, -200]) }}
          className="absolute bottom-20 -right-20 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-3xl"
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.1) 1px, transparent 0)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header Section */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600/10 to-emerald-600/10 border border-indigo-500/20 text-sm font-medium text-indigo-400">
              Career Roadmap 2022 - Present
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              From Learning to Leading
            </span>
          </h2>

          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
            A chronological journey of growth — from academic excellence to professional achievement
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-indigo-600/20 via-violet-600/40 to-emerald-600/20" />

          {/* Animated Progress Line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-indigo-600 via-violet-600 to-emerald-600 origin-top"
            style={{ height: lineHeight }}
          />

          {/* Journey Milestones */}
          <div className="space-y-24">
            {journey.map((milestone, index) => {
              const cardVariants = createCardVariants(index);

              return (
                <motion.div
                  key={index}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  exit="exit"
                  viewport={{
                    once: false,
                    amount: 0.3,
                    margin: "-100px"
                  }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  className={`relative flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    } items-center gap-8 md:gap-16`}
                >
                  {/* Timeline Dot */}
                  <motion.div
                    custom={index}
                    variants={milestoneDotVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-zinc-900 border-4 border-indigo-600 z-10 hidden md:block"
                    style={{
                      borderColor: `rgb(${milestone.color === 'indigo' ? '99,102,241' :
                        milestone.color === 'violet' ? '139,92,246' :
                          '16,185,129'
                        })`
                    }}
                  >
                    <motion.div
                      animate={{
                        scale: hoveredIndex === index ? [1, 1.5, 1] : 1,
                      }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-indigo-600/30"
                    />
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    variants={cardVariants}
                    className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                      }`}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="relative group"
                    >
                      {/* Glow Effect */}
                      <motion.div
                        animate={{
                          opacity: hoveredIndex === index ? 0.15 : 0,
                        }}
                        className={`absolute -inset-4 bg-gradient-to-r ${milestone.gradient} rounded-3xl blur-xl`}
                      />

                      {/* Card */}
                      <div className={`relative p-8 rounded-2xl bg-zinc-900/90 backdrop-blur-sm border ${hoveredIndex === index
                        ? `border-${milestone.color}-500/50`
                        : 'border-zinc-800'
                        } transition-all duration-500`}>

                        {/* Stage Badge */}
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${milestone.gradient} bg-opacity-10 mb-6`}>
                          <milestone.icon className={`w-4 h-4 text-${milestone.color}-400`} />
                          <span className={`text-xs font-medium text-${milestone.color}-400 uppercase tracking-wider`}>
                            {milestone.stage}
                          </span>
                        </div>

                        {/* Title & Organization */}
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {milestone.title}
                        </h3>
                        <p className={`text-${milestone.color}-400 font-medium mb-4`}>
                          {milestone.organization}
                        </p>

                        {/* Period */}
                        <div className="flex items-center gap-2 text-zinc-400 text-sm mb-6">
                          <CalendarIcon className="w-4 h-4" />
                          {milestone.period}
                        </div>

                        {/* Description */}
                        <p className="text-zinc-300 mb-6">
                          {milestone.description}
                        </p>

                        {/* Achievements */}
                        <div className="space-y-3 mb-6">
                          {milestone.achievements.map((achievement, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.1 }}
                              className="flex items-start gap-2"
                            >
                              <ChevronRightIcon className={`w-5 h-5 mt-0.5 text-${milestone.color}-400 shrink-0`} />
                              <span className="text-zinc-300 text-sm">{achievement}</span>
                            </motion.div>
                          ))}
                        </div>

                        {/* Metrics */}
                        {milestone.metrics && (
                          <div className="grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-zinc-800">
                            {milestone.metrics.map((metric, idx) => (
                              <div key={idx} className="text-center">
                                <metric.icon className={`w-5 h-5 mx-auto mb-2 text-${metric.color}-400`} />
                                <div className="text-lg font-bold text-white">{metric.value}</div>
                                <div className="text-xs text-zinc-500">{metric.label}</div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Technologies */}
                        {milestone.technologies && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {milestone.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 text-xs bg-zinc-800 rounded-lg text-zinc-400"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Stats for Freelance */}
                        {milestone.stats && (
                          <div className="grid grid-cols-4 gap-2 mt-6 pt-4 border-t border-zinc-800">
                            {milestone.stats.map((stat, idx) => (
                              <div key={idx} className="text-center">
                                <stat.icon className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
                                <div className="text-sm font-bold text-white">{stat.value}</div>
                                <div className="text-xs text-zinc-500">{stat.label}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-32"
        >
          <h3 className="text-2xl font-bold text-center text-white mb-12">
            Professional Certifications
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-amber-500/10">
                    <cert.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{cert.title}</h4>
                    <p className="text-sm text-zinc-400">{cert.issuer}</p>
                    <p className="text-xs text-zinc-500 mt-2">{cert.year}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Download CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mt-20"
        >
          <motion.a
            href="./Varsha_Java_Resume.pdf"
            download="Varsha Resume"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-indigo-600/25 transition-all duration-300"
          >
            <ArrowDownTrayIcon className="w-5 h-5" />
            Download Complete Resume
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}