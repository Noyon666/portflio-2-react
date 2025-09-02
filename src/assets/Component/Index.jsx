import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Palette,
  Smartphone,
  Server,
  ChevronDown,
  Menu,
  X,
  Star,
  Zap,
  Rocket,
  Heart,
  Award,
  Coffee,
} from "lucide-react";

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef(null);
  const skillsRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const skills = [
    {
      name: "React.js",
      icon: Code,
      level: 95,
      color: "from-blue-400 to-cyan-400",
    },
    {
      name: "JavaScript",
      icon: Zap,
      level: 92,
      color: "from-yellow-400 to-orange-400",
    },
    {
      name: "Tailwind CSS",
      icon: Palette,
      level: 90,
      color: "from-purple-400 to-pink-400",
    },
    {
      name: "Node.js",
      icon: Server,
      level: 88,
      color: "from-green-400 to-emerald-400",
    },
    {
      name: "React Native",
      icon: Smartphone,
      level: 85,
      color: "from-indigo-400 to-purple-400",
    },
    {
      name: "Three.js",
      icon: Rocket,
      level: 82,
      color: "from-red-400 to-pink-400",
    },
  ];

  const projects = [
    {
      title: "AI-Powered E-Commerce",
      description:
        "Revolutionary e-commerce platform with AI recommendations, real-time chat, AR product preview, and blockchain payment integration.",
      tech: ["React", "AI/ML", "Three.js", "Blockchain"],
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      github: "#",
      live: "#",
      featured: true,
    },
    {
      title: "Metaverse Social Platform",
      description:
        "Next-gen social platform with 3D avatars, virtual worlds, NFT marketplace, and immersive VR experiences.",
      tech: ["React", "WebGL", "Web3", "VR"],
      image:
        "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=600&h=400&fit=crop",
      github: "#",
      live: "#",
      featured: true,
    },
    {
      title: "Quantum Trading Dashboard",
      description:
        "Advanced trading dashboard with quantum computing algorithms, real-time analytics, and predictive AI models.",
      tech: ["React", "Python", "ML", "WebSocket"],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      github: "#",
      live: "#",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechNova",
      text: "Absolutely incredible work! The attention to detail and innovative solutions exceeded all expectations.",
      rating: 5,
    },
    {
      name: "Marcus Johnson",
      role: "CTO, DataFlow",
      text: "Revolutionary approach to web development. Delivered a product that transformed our business.",
      rating: 5,
    },
    {
      name: "Elena Rodriguez",
      role: "Director, InnovateLab",
      text: "World-class developer with an eye for stunning design and flawless functionality.",
      rating: 5,
    },
  ];

  const FloatingParticles = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-30 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "testimonials",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + height
          ) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      <FloatingParticles />

      {/* Dynamic Background Gradient */}
      <div
        className="fixed inset-0 opacity-30 transition-all duration-1000 ease-out pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(139, 92, 246, 0.3) 0%,
            rgba(219, 39, 119, 0.2) 25%,
            rgba(59, 130, 246, 0.1) 50%,
            transparent 70%)`,
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-xl border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              ✨ DEVMASTER ✨
            </div>

            <div className="hidden md:flex space-x-8">
              {[
                "home",
                "about",
                "skills",
                "projects",
                "testimonials",
                "contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize relative group transition-all duration-300 ${
                    activeSection === item
                      ? "text-purple-400"
                      : "hover:text-purple-400"
                  }`}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>

            <button
              className="md:hidden relative z-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 relative">
                <span
                  className={`absolute w-full h-0.5 bg-white transform transition-all duration-300 ${
                    isMenuOpen ? "rotate-45 top-3" : "top-1"
                  }`}
                ></span>
                <span
                  className={`absolute w-full h-0.5 bg-white transform transition-all duration-300 top-3 ${
                    isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                ></span>
                <span
                  className={`absolute w-full h-0.5 bg-white transform transition-all duration-300 ${
                    isMenuOpen ? "-rotate-45 top-3" : "top-5"
                  }`}
                ></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden fixed inset-0 bg-black/95 backdrop-blur-xl transition-all duration-500 ${
              isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {[
                "home",
                "about",
                "skills",
                "projects",
                "testimonials",
                "contact",
              ].map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize text-2xl font-bold transition-all duration-500 hover:text-purple-400 transform hover:scale-110 ${
                    isMenuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        ref={heroRef}
        className="min-h-screen flex items-center justify-center px-4 relative"
      >
        <div
          className={`text-center max-w-6xl mx-auto transform transition-all duration-2000 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          {/* 3D Avatar */}
          <div className="relative mb-12">
            <div className="w-64 h-64 mx-auto relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full blur-3xl opacity-70 group-hover:opacity-100 transition-all duration-500 animate-pulse"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-6xl font-black text-white shadow-2xl border-4 border-white/20 group-hover:border-white/40 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <span className="drop-shadow-2xl animate-bounce">🚀</span>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-20 blur-xl animate-spin-slow"></div>
            </div>
          </div>

          <div className="mb-8 space-y-4">
            <div className="text-2xl md:text-3xl text-purple-400 font-light mb-4 animate-fade-in">
              ⚡ Elite Web Developer ⚡
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-none">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x">
                PIXEL
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
                WIZARD
              </span>
            </h1>
          </div>

          <p className="text-xl md:text-3xl mb-12 text-gray-300 font-light max-w-4xl mx-auto leading-relaxed">
            Crafting{" "}
            <span className="text-purple-400 font-bold">
              extraordinary digital experiences
            </span>{" "}
            that
            <span className="text-pink-400 font-bold"> blow minds</span> and
            <span className="text-cyan-400 font-bold"> drive results</span>
          </p>

          {/* Floating Social Icons */}
          <div className="flex justify-center space-x-8 mb-16">
            {[
              {
                icon: Github,
                color: "from-gray-400 to-gray-600",
                delay: "0ms",
              },
              {
                icon: Linkedin,
                color: "from-blue-400 to-blue-600",
                delay: "200ms",
              },
              { icon: Mail, color: "from-red-400 to-red-600", delay: "400ms" },
            ].map((social, index) => (
              <a
                key={index}
                href="#"
                className="group relative"
                style={{ animationDelay: social.delay }}
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center shadow-2xl group-hover:shadow-purple-500/50 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 animate-float`}
                >
                  <social.icon size={28} className="text-white" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500"></div>
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative px-12 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-lg overflow-hidden transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50"
            >
              <span className="relative z-10 flex items-center justify-center">
                <Rocket className="mr-2" size={20} />
                View Epic Work
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="group px-12 py-4 border-2 border-purple-400 rounded-full font-bold text-lg transition-all duration-500 hover:bg-purple-400 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50"
            >
              <span className="flex items-center justify-center">
                <Zap className="mr-2" size={20} />
                Hire Me Now
              </span>
            </button>
          </div>

          {/* Animated Scroll Indicator */}
          <div className="mt-20">
            <div className="flex flex-col items-center animate-bounce">
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center mb-4">
                <div className="w-1 h-3 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full mt-2 animate-pulse"></div>
              </div>
              <ChevronDown size={24} className="text-gray-400 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black mb-8">
              About{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                The Legend
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="text-2xl md:text-3xl font-light text-gray-300 leading-relaxed">
                I don't just code – I{" "}
                <span className="text-purple-400 font-bold">
                  architect digital dreams
                </span>{" "}
                and
                <span className="text-pink-400 font-bold">
                  {" "}
                  transform impossible ideas
                </span>{" "}
                into stunning reality.
              </div>

              <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
                <p>
                  With over{" "}
                  <span className="text-cyan-400 font-bold">5 years</span> of
                  pushing the boundaries of what's possible on the web, I've
                  mastered the art of creating experiences that don't just meet
                  expectations – they{" "}
                  <span className="text-purple-400 font-bold">
                    shatter them
                  </span>
                  .
                </p>

                <p>
                  From AI-powered applications to immersive 3D experiences, I
                  specialize in turning
                  <span className="text-pink-400 font-bold">
                    {" "}
                    "impossible"
                  </span>{" "}
                  into
                  <span className="text-green-400 font-bold">
                    {" "}
                    "delivered ahead of schedule"
                  </span>
                  .
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                {[
                  { number: "150+", label: "Projects Delivered", icon: Rocket },
                  { number: "99%", label: "Client Satisfaction", icon: Heart },
                  { number: "24/7", label: "Dedication", icon: Coffee },
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                      <stat.icon size={24} className="text-white" />
                    </div>
                    <div className="text-3xl font-bold text-purple-400 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3D Visual Element */}
            <div className="relative">
              <div className="relative w-full h-96 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-3xl backdrop-blur-sm border border-white/10 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-500"></div>
                <div className="absolute inset-4 border-2 border-dashed border-white/20 rounded-2xl group-hover:border-white/40 transition-all duration-500"></div>
                <div className="flex items-center justify-center h-full">
                  <div className="text-8xl animate-spin-slow group-hover:animate-pulse">
                    ⚡
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <div className="text-sm text-gray-400">
                    Innovation in Motion
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        ref={skillsRef}
        className="py-32 px-4 bg-gradient-to-r from-purple-900/10 to-pink-900/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black mb-8">
              Super{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Powers
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="group relative bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-purple-400/50 transition-all duration-500 hover:scale-105 hover:rotate-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                <div className="relative z-10">
                  <div
                    className={`w-20 h-20 bg-gradient-to-r ${skill.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}
                  >
                    <skill.icon size={32} className="text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-center mb-4">
                    {skill.name}
                  </h3>

                  <div className="relative">
                    <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden mb-2">
                      <div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-2000 ease-out relative overflow-hidden`}
                        style={{ width: `${skill.level}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                      </div>
                    </div>
                    <div className="text-right text-lg font-bold text-gray-300">
                      {skill.level}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black mb-8">
              Epic{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Creations
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group relative bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-purple-400/50 transition-all duration-700 hover:scale-105 ${
                  project.featured ? "lg:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

                  {project.featured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-4 py-2 rounded-full text-sm font-bold flex items-center">
                      <Star size={16} className="mr-1" />
                      FEATURED
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-4 mb-4">
                      <a
                        href={project.github}
                        className="w-12 h-12 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-purple-500/60 transition-all duration-300 hover:scale-110"
                      >
                        <Github size={20} />
                      </a>
                      <a
                        href={project.live}
                        className="w-12 h-12 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-pink-500/60 transition-all duration-300 hover:scale-110"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 text-purple-300 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-32 px-4 bg-gradient-to-r from-purple-900/10 to-pink-900/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black mb-8">
              Client{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Love
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-purple-400/50 transition-all duration-500 hover:scale-105 hover:rotate-1"
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      className="text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                <p className="text-gray-300 text-lg mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                <div className="text-center">
                  <div className="font-bold text-white mb-1">
                    {testimonial.name}
                  </div>
                  <div className="text-purple-400 text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-20">
            <h2 className="text-6xl md:text-7xl font-black mb-8">
              Let's Create{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Magic
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mb-8"></div>

            <p className="text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Ready to turn your wildest digital dreams into reality?
              <span className="text-purple-400 font-bold">
                {" "}
                Let's build something extraordinary together!
              </span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Mail,
                title: "Email",
                info: "hello@pixelwizard.dev",
                color: "from-red-400 to-pink-400",
              },
              {
                icon: Github,
                title: "GitHub",
                info: "github.com/pixelwizard",
                color: "from-gray-400 to-gray-600",
              },
              {
                icon: Linkedin,
                title: "LinkedIn",
                info: "linkedin.com/in/pixelwizard",
                color: "from-blue-400 to-blue-600",
              },
            ].map((contact, index) => (
              <div
                key={index}
                className="group relative bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-purple-400/50 transition-all duration-500 hover:scale-110 hover:rotate-3"
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-r ${contact.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}
                >
                  <contact.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{contact.title}</h3>
                <p className="text-gray-300">{contact.info}</p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="relative">
            <button className="group relative px-16 py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-full font-bold text-2xl overflow-hidden transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50">
              <span className="relative z-10 flex items-center justify-center">
                <Rocket className="mr-3" size={24} />
                Start Your Project
                <Zap className="ml-3" size={24} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-10 animate-pulse"></div>
            </button>

            {/* Floating elements around button */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-purple-400 rounded-full animate-bounce opacity-60"></div>
            <div
              className="absolute -bottom-4 -right-4 w-6 h-6 bg-pink-400 rounded-full animate-bounce opacity-60"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div
              className="absolute top-1/2 -left-8 w-4 h-4 bg-cyan-400 rounded-full animate-bounce opacity-60"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute top-1/2 -right-8 w-4 h-4 bg-yellow-400 rounded-full animate-bounce opacity-60"
              style={{ animationDelay: "1.5s" }}
            ></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              ✨ PIXEL WIZARD ✨
            </div>
            <p className="text-gray-400 mb-6">
              Crafting digital masterpieces that inspire and amaze
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <Github
                className="hover:text-purple-400 cursor-pointer transition-colors duration-300"
                size={24}
              />
              <Linkedin
                className="hover:text-purple-400 cursor-pointer transition-colors duration-300"
                size={24}
              />
              <Mail
                className="hover:text-purple-400 cursor-pointer transition-colors duration-300"
                size={24}
              />
            </div>
            <p className="text-gray-500 text-sm">
              © 2024 Pixel Wizard. Built with React, Tailwind CSS, and pure
              magic ✨
            </p>
          </div>
        </div>
      </footer>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-gradient-x {
          animation: gradient-x 6s ease infinite;
          background-size: 200% 200%;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.5);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7c3aed, #db2777);
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
