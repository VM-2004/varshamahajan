// components/ResumePage.jsx
import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
    BriefcaseIcon,
    AcademicCapIcon,
    CalendarIcon,
    MapPinIcon,
    ClockIcon,
    StarIcon,
    CodeBracketIcon,
    SparklesIcon,
    TrophyIcon,
    ChevronRightIcon,
    ArrowDownTrayIcon,
    BookOpenIcon,
    BuildingOfficeIcon,
    RocketLaunchIcon,
    CheckBadgeIcon,
    CpuChipIcon,
    EnvelopeIcon,
    PhoneIcon,
    GlobeAltIcon,
    LinkIcon,
    DocumentTextIcon,
    UserGroupIcon,
    ChartBarIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

export default function ResumePage({ compact = false }) {
    const sectionRef = useRef(null);
    const [activeTab, setActiveTab] = useState('experience');
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const isInView = useInView(sectionRef, { once: false, amount: 0.15 });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 20%", "end 80%"]
    });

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

    // Professional Data
    const personalInfo = {
        name: "Varsha Mahajan",
        title: "Java Full Stack Developer",
        email: "varshapramodmahajan2004@gmail.com",
        phone: "+91 76669 42110",
        location: "India",
        summary: "Passionate Java Full Stack Developer with expertise in Spring Boot and React ecosystem. Strong academic background with CGPA 9.48/10.0 and hands-on experience in building scalable web applications.",
        github: "https://github.com/VM-2004",
        linkedin: "https://www.linkedin.com/in/varsha-mahajan-fsd/",
        portfolio: ""
    };

    const experienceData = [
        {
            id: 1,
            title: "Software Development Intern",
            company: "SETTribe",
            location: "Remote",
            period: "May 2025 – Nov 2025",
            duration: "6 months",
            type: "Internship",
            description: "Gained hands-on industry experience in full-stack development working on real-world projects.",
            achievements: [
                "Developed responsive web applications using React.js and Tailwind CSS",
                "Built FIR Management System with interactive analytics dashboard",
                "Improved application performance by 40% through code optimization",
                "Integrated RESTful APIs and collaborated in Agile environment",
                "Participated in daily standups and sprint planning meetings"
            ],
            technologies: ["React", "Tailwind CSS", "REST APIs", "Git", "Agile", "Jira"],
            color: "violet"
        },
        {
            id: 2,
            title: "Full Stack Freelance Developer",
            company: "Self-Employed",
            location: "Remote",
            period: "Jan 2024 – Present",
            duration: "1+ year",
            type: "Freelance",
            description: "Building client solutions independently while expanding technical expertise across the full stack.",
            achievements: [
                "Delivered 10+ client projects including e-commerce platforms and business dashboards",
                "Developed custom Spring Boot APIs with JWT authentication",
                "Created real-time React applications with WebSocket integration",
                "Maintained 100% client satisfaction rate with ongoing support",
                "Managed end-to-end project lifecycle from requirements to deployment"
            ],
            technologies: ["Spring Boot", "React", "MongoDB", "JWT", "AWS", "WebSocket"],
            color: "emerald",
            stats: {
                projects: "10+",
                clients: "8",
                hours: "500+",
                rating: "5.0"
            }
        }
    ];

    const educationData = [
        {
            id: 1,
            degree: "Bachelor of Computer Applications (BCA)",
            institution: "Pratap College, Amalner",
            location: "Maharashtra, India",
            period: "2022 – 2025",
            score: "CGPA: 9.48 / 10.0",
            achievements: [
                "Top performer in department for 3 consecutive semesters",
                "Led college tech club and organized hackathons",
                "Completed minor project in Java Spring Boot",
                "Participated in national-level coding competitions"
            ],
            courses: [
                "Data Structures & Algorithms",
                "Database Management Systems",
                "Web Development",
                "Java Programming",
                "Software Engineering"
            ]
        }
    ];

    const certifications = [
        {
            id: 1,
            name: "Java Developer Certification",
            issuer: "GeeksforGeeks",
            date: "2024",
            credentialId: "GFG-JAVA-2024-001",
            link: "#",
            skills: ["Core Java", "Advanced Java", "Spring Basics"]
        },
        {
            id: 2,
            name: "Web Developer Certification",
            issuer: "GeeksforGeeks",
            date: "2024",
            credentialId: "GFG-WEB-2024-002",
            link: "#",
            skills: ["HTML/CSS", "JavaScript", "React"]
        },
        {
            id: 3,
            name: "Spring Boot Masterclass",
            issuer: "Udemy",
            date: "2024",
            credentialId: "UDEMY-SB-2024",
            link: "#",
            skills: ["Spring Boot", "REST APIs", "Microservices"]
        },
        {
            id: 4,
            name: "MongoDB Developer Certification",
            issuer: "MongoDB University",
            date: "2024",
            credentialId: "MDB-2024-001",
            link: "#",
            skills: ["MongoDB", "Aggregation", "Data Modeling"]
        }
    ];

    const skills = {
        frontend: ["React.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "JavaScript (ES6+)"],
        backend: ["Java", "Spring Boot", "Spring AI", "REST APIs", "Microservices"],
        database: ["MongoDB", "MySQL", "PostgreSQL", "Redis"],
        tools: ["Git", "Docker", "AWS", "Jira", "Postman"],
        soft: ["Problem Solving", "Team Collaboration", "Agile Methodology", "Communication"]
    };

    const achievements = [
        {
            icon: TrophyIcon,
            title: "Academic Excellence",
            description: "CGPA 9.48/10.0 - Top performer for 3 consecutive semesters",
            color: "amber"
        },
        {
            icon: RocketLaunchIcon,
            title: "Project Impact",
            description: "40% performance improvement in FIRMS application",
            color: "blue"
        },
        {
            icon: UserGroupIcon,
            title: "Leadership",
            description: "Led college tech club with 50+ members",
            color: "green"
        },
        {
            icon: ChartBarIcon,
            title: "Client Satisfaction",
            description: "100% satisfaction rate across 10+ freelance projects",
            color: "purple"
        }
    ];

    const tabs = [
        { id: 'experience', label: 'Experience', icon: BriefcaseIcon },
        { id: 'education', label: 'Education', icon: AcademicCapIcon },
        { id: 'skills', label: 'Skills', icon: CodeBracketIcon },
        { id: 'certifications', label: 'Certifications', icon: TrophyIcon }
    ];

    return (
        <section
            ref={sectionRef}
            className={`relative ${compact ? 'py-16' : 'py-24 md:py-32'} overflow-hidden bg-gradient-to-b from-white to-gray-50 dark:from-zinc-950 dark:to-black transition-colors duration-300`}
        >
            {/* Animated Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-5 dark:opacity-10" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, ${compact ? '#8b5cf6' : '#6366f1'
                        } 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }} />

                {/* Gradient Orbs */}
                <motion.div
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-20 -left-20 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        y: [0, 30, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 12, repeat: Infinity }}
                    className="absolute bottom-20 -right-20 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl"
                />
            </div>

            <div className="max-w-6xl mx-auto px-6 relative">
                {/* Header Section */}
                <motion.div
                    variants={headerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center mb-12"
                >
                    {!compact && (
                        <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-violet-600/10 to-emerald-600/10 border border-violet-500/20 text-sm font-medium text-violet-600 dark:text-violet-400 mb-6"
                        >
                            Professional Resume
                        </motion.span>
                    )}

                    <h1 className={`font-bold tracking-tight mb-4 ${compact ? 'text-3xl md:text-4xl' : 'text-4xl md:text-5xl lg:text-6xl'
                        }`}>
                        <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                            {personalInfo.name}
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 dark:text-zinc-400 max-w-3xl mx-auto">
                        {personalInfo.title}
                    </p>

                    {/* Contact Info Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-gray-600 dark:text-zinc-400"
                    >
                        <span className="flex items-center gap-1">
                            <EnvelopeIcon className="w-4 h-4" />
                            {personalInfo.email}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-zinc-600" />
                        <span className="flex items-center gap-1">
                            <PhoneIcon className="w-4 h-4" />
                            {personalInfo.phone}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-zinc-600" />
                        <span className="flex items-center gap-1">
                            <MapPinIcon className="w-4 h-4" />
                            {personalInfo.location}
                        </span>
                    </motion.div>

                    {/* Summary */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-6 text-gray-600 dark:text-zinc-400 max-w-3xl mx-auto"
                    >
                        {personalInfo.summary}
                    </motion.p>

                    {/* Action Buttons */}
                    {!compact && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-wrap justify-center gap-4 mt-8"
                        >
                            <motion.a
                                href="./Varsha_Java_Resume.pdf"
                                download
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-medium shadow-lg shadow-violet-600/25"
                            >
                                <ArrowDownTrayIcon className="w-5 h-5" />
                                Download PDF
                            </motion.a>

                            <motion.a
                                href={personalInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white rounded-xl font-medium"
                            >
                                <GlobeAltIcon className="w-5 h-5" />
                                GitHub
                            </motion.a>

                            <motion.a
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white rounded-xl font-medium"
                            >
                                <LinkIcon className="w-5 h-5" />
                                LinkedIn
                            </motion.a>
                        </motion.div>
                    )}
                </motion.div>

                {/* Compact View for Homepage */}
                {compact ? (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {achievements.slice(0, 4).map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 text-center"
                                >
                                    <item.icon className={`w-6 h-6 mx-auto mb-2 text-${item.color}-500`} />
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</div>
                                    <div className="text-xs text-gray-500 dark:text-zinc-400 mt-1">{item.description}</div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center">
                            <Link to="/resume">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-medium"
                                >
                                    <DocumentTextIcon className="w-5 h-5" />
                                    View Full Resume
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                ) : (
                    /* Full Resume View */
                    <>
                        {/* Tab Navigation */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-wrap justify-center gap-2 mb-12"
                        >
                            {tabs.map((tab) => (
                                <motion.button
                                    key={tab.id}
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all duration-300 ${activeTab === tab.id
                                        ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-600/25'
                                        : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    {tab.label}
                                </motion.button>
                            ))}
                        </motion.div>

                        {/* Tab Content */}
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-8"
                        >
                            {/* Experience Tab */}
                            {activeTab === 'experience' && (
                                <div className="space-y-8">
                                    {experienceData.map((exp, index) => (
                                        <motion.div
                                            key={exp.id}
                                            variants={itemVariants}
                                            onHoverStart={() => setHoveredIndex(exp.id)}
                                            onHoverEnd={() => setHoveredIndex(null)}
                                            className="relative group"
                                        >
                                            <div className="relative p-6 md:p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 hover:border-violet-500/50 transition-all duration-500">
                                                {/* Header */}
                                                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                                    <div>
                                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                                            {exp.title}
                                                        </h3>
                                                        <p className={`text-${exp.color}-600 dark:text-${exp.color}-400 font-medium`}>
                                                            {exp.company}
                                                        </p>
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${exp.color}-100 text-${exp.color}-700 dark:bg-${exp.color}-900/30 dark:text-${exp.color}-400`}>
                                                        {exp.type}
                                                    </span>
                                                </div>

                                                {/* Meta Info */}
                                                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500 dark:text-zinc-500">
                                                    <span className="flex items-center gap-1">
                                                        <CalendarIcon className="w-4 h-4" />
                                                        {exp.period}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPinIcon className="w-4 h-4" />
                                                        {exp.location}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <ClockIcon className="w-4 h-4" />
                                                        {exp.duration}
                                                    </span>
                                                </div>

                                                {/* Description */}
                                                <p className="text-gray-600 dark:text-zinc-400 mb-4">
                                                    {exp.description}
                                                </p>

                                                {/* Achievements */}
                                                <div className="space-y-2 mb-4">
                                                    {exp.achievements.map((achievement, idx) => (
                                                        <div key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-zinc-400">
                                                            <ChevronRightIcon className={`w-4 h-4 mt-0.5 text-${exp.color}-500 shrink-0`} />
                                                            {achievement}
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Technologies */}
                                                <div className="flex flex-wrap gap-2">
                                                    {exp.technologies.map((tech, idx) => (
                                                        <span
                                                            key={idx}
                                                            className="px-3 py-1 text-xs bg-gray-100 dark:bg-zinc-800 rounded-lg text-gray-600 dark:text-zinc-400"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* Stats for Freelance */}
                                                {exp.stats && (
                                                    <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-zinc-800">
                                                        {Object.entries(exp.stats).map(([key, value]) => (
                                                            <div key={key} className="text-center">
                                                                <div className="text-lg font-bold text-gray-900 dark:text-white">{value}</div>
                                                                <div className="text-xs text-gray-500 dark:text-zinc-500 capitalize">{key}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {/* Education Tab */}
                            {activeTab === 'education' && (
                                <div className="space-y-6">
                                    {educationData.map((edu) => (
                                        <motion.div
                                            key={edu.id}
                                            variants={itemVariants}
                                            className="p-6 md:p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800"
                                        >
                                            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                                        {edu.degree}
                                                    </h3>
                                                    <p className="text-violet-600 dark:text-violet-400 font-medium">
                                                        {edu.institution}
                                                    </p>
                                                </div>
                                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                                    {edu.score}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-4 mb-4 text-sm text-gray-500 dark:text-zinc-500">
                                                <span className="flex items-center gap-1">
                                                    <CalendarIcon className="w-4 h-4" />
                                                    {edu.period}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPinIcon className="w-4 h-4" />
                                                    {edu.location}
                                                </span>
                                            </div>

                                            <div className="space-y-2 mb-4">
                                                {edu.achievements.map((achievement, idx) => (
                                                    <div key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-zinc-400">
                                                        <ChevronRightIcon className="w-4 h-4 mt-0.5 text-violet-500 shrink-0" />
                                                        {achievement}
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="pt-4 border-t border-gray-200 dark:border-zinc-800">
                                                <h4 className="text-sm font-medium text-gray-700 dark:text-zinc-300 mb-3">Key Courses</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {edu.courses.map((course, idx) => (
                                                        <span
                                                            key={idx}
                                                            className="px-3 py-1 text-xs bg-gray-100 dark:bg-zinc-800 rounded-lg text-gray-600 dark:text-zinc-400"
                                                        >
                                                            {course}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {/* Skills Tab */}
                            {activeTab === 'skills' && (
                                <div className="grid md:grid-cols-2 gap-6">
                                    {Object.entries(skills).map(([category, skillList]) => (
                                        <motion.div
                                            key={category}
                                            variants={itemVariants}
                                            className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800"
                                        >
                                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 capitalize">
                                                {category} Skills
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {skillList.map((skill, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1.5 bg-gray-100 dark:bg-zinc-800 rounded-lg text-sm text-gray-700 dark:text-zinc-300"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {/* Certifications Tab */}
                            {activeTab === 'certifications' && (
                                <div className="grid md:grid-cols-2 gap-6">
                                    {certifications.map((cert) => (
                                        <motion.div
                                            key={cert.id}
                                            variants={itemVariants}
                                            className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 hover:border-violet-500/50 transition-all duration-300"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-900/20">
                                                    <TrophyIcon className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                                        {cert.name}
                                                    </h3>
                                                    <p className="text-sm text-violet-600 dark:text-violet-400 mb-2">
                                                        {cert.issuer} • {cert.date}
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-zinc-500 mb-3">
                                                        Credential: {cert.credentialId}
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {cert.skills.map((skill, idx) => (
                                                            <span
                                                                key={idx}
                                                                className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-zinc-800 rounded text-gray-600 dark:text-zinc-400"
                                                            >
                                                                {skill}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    <a
                                                        href={cert.link}
                                                        className="inline-flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400 hover:underline mt-3"
                                                    >
                                                        View Credential
                                                        <LinkIcon className="w-3 h-3" />
                                                    </a>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                        {/* Download Section */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="text-center mt-12 pt-8 border-t border-gray-200 dark:border-zinc-800"
                        >
                            <motion.a
                                href="./Varsha_Java_Resume.pdf"
                                download
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-violet-600/25"
                            >
                                <ArrowDownTrayIcon className="w-5 h-5" />
                                Download Complete Resume (PDF)
                            </motion.a>
                        </motion.div>
                    </>
                )}
            </div>
        </section>
    );
}