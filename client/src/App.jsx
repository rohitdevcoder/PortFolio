import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code, 
  Database, 
  Layout, 
  Server, 
  Terminal, 
  Cpu,
  Menu,
  X,
  ChevronDown,
  Award,
  Download,
  ArrowRight,
  Monitor,
  Globe,
  Send,
  PenTool,
  Wifi,
  Layers,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import RoyelFabImg from './assets/royel-fab.png';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  
  // Tech Stack Modal State
  const [selectedStack, setSelectedStack] = useState(null);

  // Project Filter State
  const [activeCategory, setActiveCategory] = useState('All');

  // Mouse Position for Hero Effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Form State
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Intersection Observer for Scroll Animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-reveal');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.reveal-hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeSection, activeCategory]); // Re-run if section or filter changes

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'services', 'skills', 'projects', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse Move Handler
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  // Expanded Data from Resume
  const skillsDetailed = [
    { 
      id: "frontend",
      name: "Frontend Development", 
      icon: <Layout className="w-8 h-8" />, 
      description: "Building responsive, interactive user interfaces with modern libraries.",
      items: ["React.js", "Redux Toolkit", "Context API", "Tailwind CSS", "HTML5", "CSS3", "GSAP", "Anime.js", "Framer Motion"] 
    },
    { 
      id: "backend",
      name: "Backend Architecture", 
      icon: <Server className="w-8 h-8" />, 
      description: "Server-side logic, API design, and microservices.",
      items: ["Node.js", "Express.js", "REST APIs", "Microservices Architecture", "JWT Authentication", "Nodemailer"] 
    },
    { 
      id: "database",
      name: "Database & Cloud", 
      icon: <Database className="w-8 h-8" />, 
      description: "Data persistence, storage, and deployment pipelines.",
      items: ["MongoDB", "Firebase Realtime DB", "Firestore", "Vercel", "Netlify"] 
    },
    { 
      id: "languages",
      name: "Languages & Tools", 
      icon: <Code className="w-8 h-8" />, 
      description: "Core programming languages and development tools.",
      items: ["JavaScript (ES6+)", "C++", "C", "Kotlin", "Git", "GitHub", "Postman", "Figma", "Canva"] 
    }
  ];

  const projects = [
    {
      title: "Royel Fab E-Commerce",
      category: "Full Stack",
      description: "International industrial e-commerce platform. Features robust inventory management and automated Node.js email microservices.",
      tech: ["React.js", "Node.js", "MongoDB", "Tailwind"],
      date: "Feb 2025",
      type: "Web App",
      image: RoyelFabImg
    },
    {
      title: "IoT Smart Helmet",
      category: "Hardware/IoT",
      description: "Award-winning safety solution. Detects accidents via accelerometers and triggers SOS calls with live GPS coordinates via Firebase.",
      tech: ["Kotlin", "Firebase", "ESP32", "C++"],
      date: "Feb 2025",
      highlight: "Winner: AURA Tech Fest",
      type: "Mobile & Hardware",
      image: "linear-gradient(to right, #f97316, #ea580c)"
    },
    {
      title: "Bidding Wale UI",
      category: "UI/UX Design",
      description: "High-fidelity design system for a tender listing marketplace. Focused on accessibility, conversion optimization, and mobile-first responsive layouts.",
      tech: ["Figma", "Prototyping", "Design Systems"],
      date: "March 2025",
      type: "Design",
      image: "linear-gradient(to right, #fb923c, #f97316)"
    },
    {
      title: "ID Fresh Food Redesign",
      category: "Frontend",
      description: "Immersive frontend experience featuring complex scroll-triggered animations and micro-interactions for enhanced brand storytelling.",
      tech: ["GSAP", "Anime.js", "JavaScript"],
      date: "July 2024",
      type: "Web Animation",
      image: "linear-gradient(to right, #fdba74, #fb923c)"
    }
  ];

  const services = [
    {
      title: "Full Stack Development",
      icon: <Globe className="w-8 h-8" />,
      description: "Building scalable web applications from scratch. I handle everything from the database architecture (MongoDB) to the client-side interactivity (React).",
      features: ["MERN Stack", "API Integration", "Performance Optimization"]
    },
    {
      title: "UI/UX Design",
      icon: <PenTool className="w-8 h-8" />,
      description: "Designing intuitive digital experiences. I use Figma to create high-fidelity prototypes that align with user needs and business goals.",
      features: ["Wireframing", "Prototyping", "Design Systems"]
    },
    {
      title: "IoT Solutions",
      icon: <Wifi className="w-8 h-8" />,
      description: "Bridging the gap between hardware and software. I develop smart firmware (ESP32) and connect it to cloud infrastructure.",
      features: ["Hardware Integration", "Real-time Data", "Smart Sensors"]
    }
  ];

  // Filter Logic
  const filteredProjects = projects.filter(project => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Full Stack') return project.category === 'Full Stack';
    // Mapping Frontend to UI/UX as it's visual engineering
    if (activeCategory === 'UI/UX') return project.category === 'UI/UX Design' || project.category === 'Frontend';
    return false;
  });

  return (
    <div className="min-h-screen bg-black text-neutral-300 font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
      
      {/* Custom Styles for Animations */}
      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-reveal {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .reveal-hidden {
          opacity: 0;
        }
        .glass-panel {
          background: rgba(23, 23, 23, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>

      {/* Navbar */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="shrink-0 cursor-pointer group" onClick={() => scrollToSection('home')}>
              <span className="text-2xl font-bold text-white tracking-tighter group-hover:text-orange-500 transition-colors">
                RM<span className="text-orange-500">.</span>
              </span>
            </div>
            
            <div className="hidden md:block">
              <div className="flex items-center space-x-6">
                {['Home', 'About', 'Services', 'Skills', 'Projects', 'Achievements'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-sm font-medium transition-all duration-300 relative group ${
                      activeSection === item.toLowerCase() ? 'text-white' : 'text-neutral-500 hover:text-white'
                    }`}
                  >
                    {item}
                    <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-orange-500 transform origin-left transition-transform duration-300 ${activeSection === item.toLowerCase() ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  </button>
                ))}
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="ml-4 px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-orange-500 hover:text-white transition-all duration-300"
                >
                  Let's Talk
                </button>
              </div>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black border-b border-neutral-800 absolute w-full z-50">
            <div className="px-4 py-6 space-y-4">
              {['Home', 'About', 'Services', 'Skills', 'Projects', 'Achievements', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left text-lg font-medium text-white/80 hover:text-orange-500"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Tech Stack Modal */}
      {selectedStack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedStack(null)}
          ></div>
          <div className="relative w-full max-w-lg bg-neutral-900 border border-orange-500/30 rounded-3xl p-8 shadow-2xl transform transition-all scale-100 animate-reveal">
            <button 
              onClick={() => setSelectedStack(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              <X size={24} />
            </button>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500">
                {selectedStack.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{selectedStack.name}</h3>
                <p className="text-sm text-neutral-400">Core Competencies</p>
              </div>
            </div>
            
            <p className="text-neutral-300 mb-6">{selectedStack.description}</p>
            
            <div className="flex flex-wrap gap-2">
              {selectedStack.items.map((tech, idx) => (
                <span 
                  key={idx} 
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-full text-sm font-medium border border-neutral-700 transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-neutral-800 flex justify-between items-center">
               <span className="text-xs text-neutral-500">Click outside to close</span>
               <button onClick={() => setSelectedStack(null)} className="text-orange-500 font-bold text-sm hover:underline">Dismiss</button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section with Interactive Gradient */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-screen">
        {/* Interactive Gradient Background */}
        <div 
          className="pointer-events-none absolute inset-0 z-0 opacity-40 transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(234, 88, 12, 0.15), transparent 40%)`
          }}
        ></div>
        
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[128px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-orange-900/10 rounded-full blur-[128px] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 text-center z-10 reveal-hidden">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-medium tracking-wide uppercase mb-8 hover:bg-orange-500/20 transition-colors cursor-default">
            <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></span>
            Available for hire
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter mb-8 leading-tight">
            ROHIT <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-500">MONDAL</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-neutral-400 mb-12 font-light leading-relaxed">
            Crafting digital excellence through <span className="text-white font-medium">Full Stack Engineering</span> and <span className="text-white font-medium">Intuitive Design</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => scrollToSection('projects')}
              className="group relative px-8 py-4 bg-orange-600 text-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-900/20"
            >
              <div className="absolute inset-0 w-full h-full bg-linear-to-r from-orange-600 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative font-bold flex items-center">
                View Work <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button 
               onClick={() => scrollToSection('about')}
               className="px-8 py-4 rounded-full border border-neutral-700 text-white font-medium hover:bg-white hover:text-black transition-all"
            >
              About Me
            </button>
          </div>

          <div className="mt-24 flex justify-center gap-8 text-neutral-500">
            <a href="https://github.com/rohitdevcoder" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1 transition-all p-2 hover:bg-neutral-900 rounded-full"><Github size={24} /></a>
            <a href="https://linkedin.com/in/rohit-mondal-9737b0290" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1 transition-all p-2 hover:bg-neutral-900 rounded-full"><Linkedin size={24} /></a>
            <a href="mailto:rohit.aiuse98@gmail.com" className="hover:text-white hover:-translate-y-1 transition-all p-2 hover:bg-neutral-900 rounded-full"><Mail size={24} /></a>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-50 hover:opacity-100 transition-opacity" onClick={() => scrollToSection('about')}>
          <ChevronDown className="text-white" size={24} />
        </div>
      </section>

      {/* About & Stats Grid (Bento Style) */}
      <section id="about" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            
            {/* Main Bio */}
            <div className="md:col-span-4 glass-panel border border-white/5 rounded-3xl p-8 hover:border-orange-500/30 transition-all duration-500 reveal-hidden">
              <h2 className="text-3xl font-bold text-white mb-6">Engineering with Purpose</h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-6">
                I am a final year ECE student at Aliah University with a hybrid profile in Software Development and Hardware IoT. 
                Unlike traditional developers, I bridge the gap between physical hardware logic (C++/Kotlin) and modern web systems (MERN Stack).
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-neutral-800 rounded-full text-sm text-neutral-300 flex items-center gap-2">
                  <Sparkles size={14} className="text-orange-500" /> CGPA 8.15
                </span>
                <span className="px-4 py-2 bg-neutral-800 rounded-full text-sm text-neutral-300">Hackathon Winner</span>
                <span className="px-4 py-2 bg-neutral-800 rounded-full text-sm text-neutral-300">Open Source</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="md:col-span-2 bg-linear-to-br from-orange-600 to-orange-700 rounded-3xl p-8 text-white flex flex-col justify-between hover:scale-[1.02] transition-transform reveal-hidden">
              <div>
                <Award className="w-10 h-10 mb-4 opacity-80" />
                <h3 className="text-4xl font-bold mb-1">Top 50</h3>
                <p className="text-orange-100 text-sm">Nationwide Hackathon Ranking</p>
              </div>
              <div className="mt-8">
                <div className="w-full bg-white/20 h-1 rounded-full mb-4 overflow-hidden">
                  <div className="w-[88%] h-full bg-white rounded-full"></div>
                </div>
                <p className="text-sm font-medium">Academic Performance (88%)</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-hidden">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">What I Do</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full mb-4"></div>
            <p className="text-neutral-400 max-w-xl mx-auto">Specialized services tailored for modern digital needs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 hover:border-orange-500/50 transition-all hover:-translate-y-2 group reveal-hidden" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-14 h-14 bg-black rounded-xl border border-neutral-800 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-orange-900/10">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-neutral-400 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-neutral-300">
                      <CheckCircle className="w-4 h-4 text-orange-500 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Interactive Section */}
      <section id="skills" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal-hidden">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Technical Arsenal</h2>
            <p className="text-neutral-400">Click on a category to explore my complete toolset.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillsDetailed.map((category, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedStack(category)}
                className="group relative flex flex-col items-center text-center p-8 bg-black rounded-3xl border border-neutral-800 hover:border-orange-500/50 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-900/20 reveal-hidden"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="absolute inset-0 bg-linear-to-b from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl"></div>
                <div className="w-16 h-16 bg-neutral-900 rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform border border-neutral-800 group-hover:border-orange-500/30">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-sm text-neutral-500 mb-4 line-clamp-2">{category.description}</p>
                <span className="mt-auto text-orange-500 text-sm font-medium flex items-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  View {category.items.length} Skills <ArrowRight size={14} className="ml-1" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 reveal-hidden">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Selected Works</h2>
              <p className="text-neutral-400 max-w-xl">A curated list of projects demonstrating full-stack capability and design precision.</p>
            </div>
            <a href="https://github.com/rohitdevcoder" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center text-orange-500 hover:text-white transition-colors mt-6 md:mt-0 group">
              View Github Profile <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Project Filters */}
          <div className="flex flex-wrap gap-4 mb-12 reveal-hidden">
            {['All', 'Full Stack', 'UI/UX'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all transform active:scale-95 ${
                  activeCategory === category 
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20 scale-105' 
                    : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:border-orange-500/30 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group relative bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-orange-500/40 transition-all duration-500 hover:-translate-y-2 reveal-hidden animate-reveal">
                <div className="h-48 w-full overflow-hidden" style={{ backgroundImage: project.image }}>
                  <div className="w-full h-full bg-black/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-xs font-bold tracking-widest text-orange-500 uppercase mb-2 block">{project.category}</span>
                      <h3 className="text-2xl font-bold text-white group-hover:text-orange-500 transition-colors">{project.title}</h3>
                    </div>
                    {project.highlight && (
                      <span className="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded-full backdrop-blur-md border border-white/10 flex items-center">
                        <Award size={12} className="mr-1" /> {project.highlight}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-neutral-400 mb-8 leading-relaxed h-20">
                    {project.description}
                  </p>
                  
                  <div className="border-t border-neutral-800 pt-6 flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs font-medium text-neutral-500 px-2 py-1 bg-black rounded border border-neutral-800 hover:border-neutral-600 transition-colors">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {filteredProjects.length === 0 && (
              <div className="col-span-2 text-center py-20 text-neutral-500">
                <p>No projects found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Achievements / Timeline */}
      <section id="achievements" className="py-24 bg-neutral-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-neutral-900 to-transparent opacity-30 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-white mb-16 text-center reveal-hidden">Journey & Milestones</h2>
          
          <div className="relative">
             {/* Center Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-neutral-800 hidden md:block"></div>
            
            <div className="space-y-12">
              {/* Item 1 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between reveal-hidden">
                <div className="md:w-5/12 text-right order-2 md:order-1 pr-8">
                  <h4 className="text-xl font-bold text-white">Winner - AURA Tech Fest</h4>
                  <p className="text-orange-500 font-medium mb-2">Aliah University, 2025</p>
                  <p className="text-neutral-400 text-sm">Secured 1st place with IoT Smart Helmet. Demonstrated real-time cloud sync and hardware integration.</p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full border-4 border-black z-10 hidden md:block order-1 md:order-2 shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
                <div className="md:w-5/12 order-3 md:order-3"></div>
              </div>

              {/* Item 2 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between reveal-hidden">
                <div className="md:w-5/12 order-3 md:order-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-neutral-700 rounded-full border-4 border-black z-10 hidden md:block order-1 md:order-2"></div>
                <div className="md:w-5/12 text-left order-2 md:order-3 pl-8">
                  <h4 className="text-xl font-bold text-white">GSSoC Contributor</h4>
                  <p className="text-orange-500 font-medium mb-2">GirlScript Summer of Code, 2024</p>
                  <p className="text-neutral-400 text-sm">Contributed to large-scale open source repositories. Merged PRs for UI enhancements and bug fixes.</p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between reveal-hidden">
                <div className="md:w-5/12 text-right order-2 md:order-1 pr-8">
                  <h4 className="text-xl font-bold text-white">Top 50 Finalist</h4>
                  <p className="text-orange-500 font-medium mb-2">ReImagine Hackathon, 2024</p>
                  <p className="text-neutral-400 text-sm">Competed against 600 teams. Reached pre-final round with innovative web solutions.</p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-neutral-700 rounded-full border-4 border-black z-10 hidden md:block order-1 md:order-2"></div>
                <div className="md:w-5/12 order-3 md:order-3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="reveal-hidden">
              <h2 className="text-5xl font-bold text-white mb-6">Let's work together</h2>
              <p className="text-neutral-400 text-lg mb-12">
                I'm currently looking for full-time Software Developer roles. 
                Whether you have a question about my stack, want to collaborate on a project, 
                or just want to say hi, my inbox is open!
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    <Mail size={20} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-neutral-500">Email</p>
                    <a href="mailto:rohit.aiuse98@gmail.com" className="text-lg font-medium text-white hover:text-orange-500 transition-colors">rohit.aiuse98@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    <Phone size={20} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-neutral-500">Phone</p>
                    <a href="tel:+919830264476" className="text-lg font-medium text-white hover:text-orange-500 transition-colors">+91 9830264476</a>
                  </div>
                </div>

                <div className="flex items-center group">
                  <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    <Linkedin size={20} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-neutral-500">Social</p>
                    <a href="https://linkedin.com/in/rohit-mondal-9737b0290" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-white hover:text-orange-500 transition-colors">Connect on LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-neutral-900 p-8 rounded-3xl border border-neutral-800 reveal-hidden">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder-neutral-700"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder-neutral-700"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-400 mb-2">Message</label>
                  <textarea 
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-black border border-neutral-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder-neutral-700 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center transition-all ${
                    isSubmitted 
                      ? 'bg-green-600 text-white cursor-default' 
                      : 'bg-orange-600 text-white hover:bg-orange-500 hover:-translate-y-1 shadow-lg shadow-orange-900/30'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : isSubmitted ? (
                    <>Message Sent <CheckCircle className="ml-2 w-5 h-5" /></>
                  ) : (
                    <>Send Message <Send className="ml-2 w-5 h-5" /></>
                  )}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-neutral-900 text-center">
        <p className="text-neutral-600 text-sm flex items-center justify-center gap-2">
          Designed & Built by Rohit Mondal <span className="text-orange-900">•</span> 2025
        </p>
      </footer>
    </div>
  );
};

export default App;