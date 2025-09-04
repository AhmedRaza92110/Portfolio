'use client';
import { useState, useEffect, useRef } from 'react';
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiDownload, FiExternalLink, FiMenu, FiX, FiCode, FiSmartphone, FiDatabase } from "react-icons/fi";
import { FaGooglePlay, FaAppStore } from "react-icons/fa";

// Import images (you'll need to add these to your project)
import profileImage from '@/app/images/profile.jpg';
import salesmanAppImage from '@/app/images/salesman-app.png';
import fitnessAppImage from '@/app/images/fitness-app.jpg';
import ecommerceAppImage from '@/app/images/ecommerce-app.png';
import distributorAppImage from '@/app/images/distributor-app.jpg';
import gamingAppImage from '@/app/images/gaming-app.png';

export default function Home() {
  const [activeTab, setActiveTab] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const experienceRef = useRef(null);
  const isInView = useInView(experienceRef, { once: true, margin: "-100px" });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      } 
    }
  };

  const slideUp = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      } 
    }
  };

  const slideInLeft = {
    hidden: { x: -100, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      } 
    }
  };

  const slideInRight = {
    hidden: { x: 100, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      } 
    }
  };

  const scaleUp = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      transition: { 
        duration: 0.5,
        ease: "easeOut"
      } 
    }
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const experiences = [
    {
      company: "Softogade",
      role: "Flutter Mobile App Developer",
      period: "2024 - Present",
      description: "Developing high-performance mobile applications with Flutter, implementing clean architecture, and collaborating with cross-functional teams."
    },
    {
      company: "Softologics",
      role: "Junior Flutter Developer",
      period: "2023 - 2024",
      description: "Built and maintained 10+ Flutter applications, implemented state management solutions, and integrated RESTful APIs."
    },
    {
      company: "Code Alpha",
      role: "Flutter Intern",
      period: "2023",
      description: "Learned advanced Flutter concepts, contributed to live projects, and developed responsive UIs for various screen sizes."
    },
    {
      company: "Softonix",
      role: "Mobile App Developer Intern",
      period: "2023",
      description: "Gained hands-on experience in mobile development, implemented features for production apps, and learned best practices."
    }
  ];

  const education = [
    {
      institution: "Sir Syed University of Engineering and Technology",
      degree: "Bachelor of Software Engineering",
      period: "2020 - 2024",
      description: "Specialized in software development, algorithms, and mobile application development. Graduated with honors."
    },
    {
      institution: "Majeed SRE Bahria College",
      degree: "Intermediate - Pre Engineering",
      period: "2018 - 2020",
      description: "Completed intermediate studies with focus on mathematics, physics, and computer science."
    },
    {
      institution: "Oxford Grammar High School",
      degree: "Matriculation - Computer Science",
      period: "2016 - 2018",
      description: "Completed matriculation with computer science as major subject. Developed foundation in programming."
    }
  ];

  const projects = [
    {
      id: 1,
      title: "Popular Salesman App",
      description: "A comprehensive field sales application with offline functionality for sales teams and order bookers. Enables route planning, order management, and real-time synchronization.",
      detailedDescription: "This app revolutionizes field sales operations with robust offline capabilities. Sales personnel can manage customers, take orders, track visits, and capture payments even without internet connectivity. Data automatically syncs when connection is restored. For managers, it provides real-time analytics, performance tracking, and route optimization.",
      image: salesmanAppImage,
      tags: ["Flutter", "Offline Storage", "Google Maps", "REST API", "Provider"],
      category: "business",
      playstoreLink: "#",
      featured: true,
      stats: "50K+ Downloads"
    },
    {
      id: 2,
      title: "Fitness Tracker App",
      description: "A comprehensive fitness application with workout plans, progress tracking, and social features to keep users motivated.",
      image: fitnessAppImage,
      tags: ["Flutter", "Firebase", "Health APIs", "Cloud Functions"],
      category: "health",
      playstoreLink: "#",
      featured: true,
      stats: "30K+ Downloads"
    },
    {
      id: 3,
      title: "E-Commerce Marketplace",
      description: "Full-featured shopping app with product catalog, cart, payment integration, and order management system.",
      image: ecommerceAppImage,
      tags: ["Flutter", "Stripe API", "Node.js", "MongoDB"],
      category: "ecommerce",
      playstoreLink: "#",
      stats: "25K+ Downloads"
    },
    {
      id: 4,
      title: "Distributor Management System",
      description: "Enterprise solution for managing distributor networks, inventory, and supply chain operations.",
      image: distributorAppImage,
      tags: ["Flutter", "SQLite", "Sync Framework", "ERP Integration"],
      category: "business",
      playstoreLink: "#",
      stats: "15K+ Downloads"
    },
    {
      id: 5,
      title: "Interactive Gaming App",
      description: "Engaging mobile game with real-time multiplayer features, achievements, and social connectivity.",
      image: gamingAppImage,
      tags: ["Flutter", "Game Engine", "WebSockets", "Firebase"],
      category: "entertainment",
      playstoreLink: "#",
      stats: "100K+ Downloads"
    },
    {
      id: 6,
      title: "Finance Tracker",
      description: "Personal finance management app with expense tracking, budgeting, and financial insights.",
      image: ecommerceAppImage,
      tags: ["Flutter", "Firebase", "Charts", "Cloud Sync"],
      category: "finance",
      playstoreLink: "#",
      stats: "40K+ Downloads"
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeTab);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-4"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-blue-400 font-medium"
          >
            Loading Portfolio...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100 font-sans overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="py-6 px-4 sm:px-10 flex justify-between items-center sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-800"
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500"
        >
          AR.
        </motion.div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {['Home', 'Experience', 'Projects', 'Education', 'About', 'Contact'].map((item) => (
            <motion.a 
              key={item}
              whileHover={{ y: -2, color: "#3b82f6" }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-400 hover:text-blue-400 transition-colors relative group"
              href={item === 'Home' ? '#' : `#${item.toLowerCase()}`}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full"></span>
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-gray-400 hover:text-blue-400 z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </motion.button>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-gray-900/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {['Home', 'Experience', 'Projects', 'Education', 'About', 'Contact'].map((item) => (
              <motion.a 
                key={item}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                whileHover={{ scale: 1.05, color: "#3b82f6" }}
                className="text-2xl text-gray-300 hover:text-blue-400"
                href={item === 'Home' ? '#' : `#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="min-h-screen flex flex-col md:flex-row items-center justify-center py-20 px-4 sm:px-10 gap-10 md:gap-16"
      >
        <div className="md:w-1/2 space-y-6 order-2 md:order-1">
          <motion.h1 
            variants={slideUp}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 pb-2"
          >
            Ahmed Raza
          </motion.h1>
          <motion.p 
            variants={slideUp}
            className="text-xl md:text-2xl text-gray-300 font-light"
          >
            Flutter Developer with <span className="text-blue-400 font-medium">2+ years</span> of experience building <span className="text-purple-400 font-medium">20+ published apps</span> on Play Store
          </motion.p>
          <motion.div 
            variants={slideUp}
            className="mt-8 flex gap-4 flex-col sm:flex-row"
          >
            <Link href="#projects">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all font-medium flex items-center gap-2"
              >
                View Projects <FiExternalLink className="text-sm" />
              </motion.button>
            </Link>
            <Link href="#contact">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="border border-blue-400/50 text-blue-400 px-8 py-3 rounded-lg hover:bg-blue-900/30 transition-all font-medium"
              >
                Contact Me
              </motion.button>
            </Link>
          </motion.div>
          <motion.div 
            variants={slideUp}
            className="flex gap-5 mt-8"
          >
            {[
              { icon: <FiGithub />, link: "https://github.com" },
              { icon: <FiLinkedin />, link: "https://linkedin.com" },
              { icon: <FiTwitter />, link: "https://twitter.com" },
              { icon: <FiMail />, link: "mailto:ahmed@example.com" }
            ].map((social, index) => (
              <motion.a 
                key={index}
                whileHover={{ y: -5, scale: 1.1, color: "#3b82f6" }}
                whileTap={{ scale: 0.9 }}
                href={social.link}
                className="text-gray-400 hover:text-blue-400 text-2xl p-2 rounded-full bg-gray-800/50 hover:bg-gray-800 transition-all"
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, rotate: -5 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 0.7, type: "spring", stiffness: 100 }}
          className="md:w-1/2 flex justify-center order-1 md:order-2"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-4 border-blue-400/20 hover:border-blue-400/40 transition-all duration-500 shadow-2xl shadow-blue-500/10 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
            <Image 
              src={profileImage} 
              alt="Ahmed Raza"
              layout="fill"
              objectFit="cover"
              className="group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-900 to-transparent z-20">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-center text-blue-300 font-medium"
              >
                Flutter Developer
              </motion.p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="py-16 px-4 sm:px-10 bg-gray-800/20 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div 
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "20+", label: "Apps Published", icon: <FiSmartphone className="text-2xl text-blue-400" /> },
              { number: "2+", label: "Years Experience", icon: <FiCode className="text-2xl text-purple-400" /> },
              { number: "50K+", label: "Downloads", icon: <FiDatabase className="text-2xl text-green-400" /> },
              { number: "15+", label: "Happy Clients", icon: <FiMail className="text-2xl text-yellow-400" /> }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                variants={scaleUp}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 text-center hover:border-blue-400/30 transition-all group"
              >
                <div className="flex justify-center mb-3">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                  {stat.number}
                </h3>
                <p className="text-gray-400 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Experience Section - FIXED */}
      <motion.section 
        id="experience"
        ref={experienceRef}
        initial="visible"
        animate={isInView ? "visible" : "visible"}
        variants={fadeIn}
        className="py-20 px-4 sm:px-10 bg-gray-900/50 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            variants={slideUp}
            className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-12 text-center"
          >
            Professional Journey
          </motion.h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 md:left-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 transform -translate-x-1/2"></div>
            
            <motion.div 
              variants={stagger}
              className="space-y-12"
            >
              {experiences.map((exp, index) => (
                <motion.div 
                  key={index}
                  variants={slideUp}
                  className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center justify-between w-full`}
                >
                  <div className="md:w-5/12"></div> {/* Spacer */}
                  
                  {/* Timeline dot */}
                  <div className="absolute left-5 md:left-1/2 w-4 h-4 rounded-full bg-blue-500 transform -translate-x-1/2 z-10 shadow-lg shadow-blue-500/30"></div>
                  
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="md:w-5/12 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 p-6 rounded-xl ml-10 md:ml-0 hover:border-blue-400/30 transition-all"
                  >
                    <h3 className="text-xl font-semibold text-blue-400">{exp.role}</h3>
                    <p className="text-purple-400 font-medium">{exp.company} • {exp.period}</p>
                    <p className="text-gray-300 mt-2">{exp.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Education Section */}
      <motion.section 
        id="education"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="py-20 px-4 sm:px-10 bg-gray-800/20 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            variants={slideUp}
            className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-12 text-center"
          >
            Educational Background
          </motion.h2>
          
          <motion.div 
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                variants={scaleUp}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 hover:border-blue-400/30 transition-all group overflow-hidden relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 blur transition-all duration-300"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-blue-400 mb-2">{edu.degree}</h3>
                  <p className="text-purple-300 font-medium mb-3">{edu.institution}</p>
                  <p className="text-sm text-gray-400 mb-4 bg-gray-800/50 inline-block px-3 py-1 rounded-full">
                    {edu.period}
                  </p>
                  <p className="text-gray-300">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section 
        id="projects"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="py-20 px-4 sm:px-10 bg-gray-900/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            variants={slideUp}
            className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4 text-center"
          >
            Featured Projects
          </motion.h2>
          
          <motion.p 
            variants={slideUp}
            className="text-lg text-gray-400 mb-12 text-center max-w-2xl mx-auto"
          >
            I've developed and published 20+ applications on Play Store. Here are some highlights:
          </motion.p>

          {/* Project Filters */}
          <motion.div 
            variants={slideUp}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {['all', 'business', 'health', 'ecommerce', 'entertainment', 'finance'].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeTab === tab 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </motion.div>

          {/* Featured Project Carousel */}
          <motion.div 
            variants={slideUp}
            className="mb-16"
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
              <div className="md:flex">
                <div className="md:w-1/2 p-8 md:p-12">
                  <h3 className="text-2xl md:text-3xl font-bold text-blue-400 mb-4">{projects[activeProject].title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {projects[activeProject].description}
                  </p>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {projects[activeProject].detailedDescription}
                  </p>
                  <div className="flex items-center gap-2 text-green-400 mb-4">
                    <FaGooglePlay className="text-lg" />
                    <span className="text-sm font-medium">{projects[activeProject].stats}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {projects[activeProject].tags.map(tag => (
                      <span key={tag} className="text-xs bg-blue-900/30 text-blue-300 px-3 py-1.5 rounded-full border border-blue-700/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <motion.a 
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      href={projects[activeProject].playstoreLink}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-2.5 rounded-lg text-white text-sm font-medium"
                    >
                      <FaGooglePlay /> Play Store
                    </motion.a>
                    <motion.button 
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 border border-blue-400 text-blue-400 hover:bg-blue-900/30 px-5 py-2.5 rounded-lg text-sm font-medium"
                    >
                      <FiExternalLink /> Case Study
                    </motion.button>
                  </div>
                </div>
                <div className="md:w-1/2 flex items-center justify-center p-8">
                  <motion.div 
                    whileHover={{ y: -10, rotate: 2 }}
                    className="relative w-full max-w-xs h-96 rounded-2xl overflow-hidden shadow-xl border border-gray-600"
                  >
                    <Image 
                      src={projects[activeProject].image} 
                      alt={projects[activeProject].title}
                      layout="fill"
                      objectFit="cover"
                      className="hover:scale-105 transition-transform duration-700"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
            
            {/* Project Carousel Navigation */}
            <div className="flex justify-center gap-3 mt-6">
              {projects.filter(p => p.featured).map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => setActiveProject(index)}
                  className={`w-3 h-3 rounded-full transition-all ${activeProject === index 
                    ? 'bg-blue-500 scale-125' 
                    : 'bg-gray-700 hover:bg-gray-600'}`}
                  aria-label={`Navigate to project ${project.title}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <motion.h3 
            variants={slideUp}
            className="text-2xl font-bold text-center text-gray-300 mb-8"
          >
            All Projects
          </motion.h3>
          
          <motion.div 
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div 
                key={project.id}
                variants={scaleUp}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-blue-400/30 rounded-xl overflow-hidden shadow-lg transition-all group"
              >
                <div className="h-48 relative overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
                  <div className="absolute top-4 right-4 bg-blue-900/80 text-blue-300 text-xs px-2 py-1 rounded">
                    {project.stats}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-400 mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs bg-gray-700/50 text-blue-300 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <motion.a 
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.playstoreLink}
                      className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium"
                    >
                      <FaGooglePlay /> View App
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.playstoreLink}
                      className="text-gray-400 hover:text-blue-400"
                    >
                      <FiExternalLink />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            variants={slideUp}
            className="text-center mt-16"
          >
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3.5 rounded-lg hover:shadow-lg transition-all font-medium"
            >
              View All 20+ Projects
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section 
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="py-20 px-4 sm:px-10 bg-gray-800/20 backdrop-blur-sm"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            variants={slideUp}
            className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-6 text-center"
          >
            About Me
          </motion.h2>
          
          <motion.div
            variants={slideUp}
            className="text-gray-300 text-lg leading-relaxed space-y-4 mb-8 text-center"
          >
            <p>
              I'm a passionate <span className="text-blue-400 font-medium">Flutter Developer</span> with expertise in building cross-platform mobile applications. With over 2 years of professional experience, I've developed and published 20+ applications on the Google Play Store.
            </p>

            <p>
              My technical skills include:
            </p>
          </motion.div>

          <motion.div 
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {[
              'Flutter', 'Dart', 'Firebase', 'REST APIs',
              'Provider', 'Bloc', 'GetX', 'SQLite',
              'Hive', 'Google Maps', 'Push Notifications', 'CI/CD',
              'Git', 'Figma', 'Adobe XD', 'Agile Methodology'
            ].map((skill) => (
              <motion.div 
                key={skill}
                variants={scaleUp}
                whileHover={{ y: -5, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                className="bg-gray-800/50 hover:border-blue-400 border border-gray-700 rounded-lg p-3 text-center transition-all cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            variants={slideUp}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.a
              whileHover={{ y: -3, boxShadow: "0 5px 15px -5px rgba(59, 130, 246, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/ahmed-raza-qadri-212b402a8/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-medium"
            >
              <FiLinkedin className="text-lg" />
              LinkedIn
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/AhmedRaza92110"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg text-white font-medium"
            >
              <FiGithub className="text-lg" />
              GitHub
            </motion.a>

            <motion.a
              whileHover={{ y: -3, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              download
              className="flex items-center gap-2 border border-blue-400 text-blue-400 hover:bg-blue-900/30 px-6 py-3 rounded-lg font-medium"
            >
              <FiDownload className="text-lg" />
              Resume
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="py-20 px-4 sm:px-10 bg-gray-900/50 backdrop-blur-sm"
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2 
            variants={slideUp}
            className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4"
          >
            Let's Work Together
          </motion.h2>
          <motion.p 
            variants={slideUp}
            className="text-lg text-gray-300 mb-12"
          >
            I'm currently available for freelance work and full-time opportunities. If you have a project that you want to get started or think you need my help with something, then get in touch.
          </motion.p>
          
          <motion.form
            variants={stagger}
            className="space-y-6 text-left"
          >
            <motion.div variants={slideUp} className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-gray-400 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Your email"
                />
              </div>
            </motion.div>
            
            <motion.div variants={slideUp}>
              <label htmlFor="subject" className="block text-gray-400 mb-2">Subject</label>
              <input 
                type="text" 
                id="subject" 
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Subject"
              />
            </motion.div>
            
            <motion.div variants={slideUp}>
              <label htmlFor="message" className="block text-gray-400 mb-2">Message</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Your message"
              ></textarea>
            </motion.div>
            
            <motion.div variants={slideUp} className="pt-4">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3.5 rounded-lg hover:shadow-lg transition-all font-medium w-full md:w-auto"
              >
                Send Message
              </motion.button>
            </motion.div>
          </motion.form>
          
          <motion.div 
            variants={slideUp}
            className="flex justify-center gap-6 mt-16"
          >
            {[
              { icon: <FiMail size={24} />, link: "mailto:ahmed@example.com", label: "Email" },
              { icon: <FiLinkedin size={24} />, link: "https://linkedin.com", label: "LinkedIn" },
              { icon: <FiGithub size={24} />, link: "https://github.com", label: "GitHub" },
              { icon: <FiTwitter size={24} />, link: "https://twitter.com", label: "Twitter" }
            ].map((social, index) => (
              <motion.a 
                key={index}
                whileHover={{ y: -5, scale: 1.1, color: "#3b82f6" }}
                whileTap={{ scale: 0.9 }}
                href={social.link}
                className="bg-gray-800 hover:bg-gray-700 p-4 rounded-full text-blue-400 transition-all"
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 bg-gray-900 text-gray-400 text-center border-t border-gray-800"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p
              whileHover={{ color: "#3b82f6" }}
              transition={{ duration: 0.2 }}
            >
              © {new Date().getFullYear()} Ahmed Raza. All rights reserved.
            </motion.p>
            <p className="mt-2 md:mt-0">
              Built with <span className="text-blue-400">Next.js</span> and <span className="text-purple-400">Tailwind CSS</span>
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}