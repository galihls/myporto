import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code,
  Palette,
  Database,
  Globe,
  ChevronDown,
} from "lucide-react";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Landing Page SIAKAD Kampus Esa Unggul",
      description:
        "Membuat sebuah tampilan landing page pada sebuah system siakad kampus esa unggul dengan menggunakan Html, CSS, dan JavaScript.",
      tech: ["HTML", "CSS", "JavaScript"],
      period: "27 Desember 2023 - 10 Januari 2024",
      link: "#",
    },
    {
      title: "Book Self Apps System",
      description:
        "Membuat sebuah system book self apps yang dapat digunakan untuk mengetahui buku mana saja yang sudah dibaca oleh user dan buku mana saja yang belum dibaca oleh user. System ini menggunakan JavaScript dan menyimpan data dengan web storage dan session storage.",
      tech: ["JavaScript", "Web Storage", "Session Storage"],
      period: "14 Februari 2024 - 15 Februari 2024",
      link: "#",
    },
  ];

  const experiences = [
    {
      title: "Software Quality Assurance Intern",
      company: "PT Cerdas Digital Nusantara (Cakap)",
      period: "Maret 2024 - Juli 2024",
      description:
        "Melakukan manual testing untuk memastikan kualitas aplikasi dan sistem. Mengidentifikasi bugs, membuat test case, dan berkolaborasi dengan tim development untuk meningkatkan user experience.",
    },
  ];

  const skills = [
    { name: "Laravel", level: 85, icon: <Code className="w-5 h-5" /> },
    { name: "JavaScript", level: 80, icon: <Globe className="w-5 h-5" /> },
    {
      name: "Manual Testing",
      level: 90,
      icon: <Database className="w-5 h-5" />,
    },
    {
      name: "Quality Assurance",
      level: 88,
      icon: <Palette className="w-5 h-5" />,
    },
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-pink-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              My Portfolio
            </div>
            <div className="hidden md:flex space-x-8">
              {["home", "about", "projects", "experience", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`capitalize hover:text-pink-500 transition-colors duration-300 ${
                      activeSection === item ? "text-pink-500" : "text-gray-300"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-pink-500/5"></div>

        {/* Animated background elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative z-10 text-center px-6 sm:px-8 max-w-5xl lg:max-w-6xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-fade-in text-center leading-relaxed py-10">
            Angga Muhammad Galih
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in delay-300">
            Web Developer & Software Quality Assurance
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in delay-500">
            Passionate about creating quality web applications and ensuring
            software reliability through comprehensive testing.
          </p>
          <button
            onClick={() => scrollToSection("projects")}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/25 animate-fade-in delay-700"
          >
            View My Work
          </button>
        </div>

        <ChevronDown
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-6 h-6 text-pink-500 animate-bounce cursor-pointer"
          onClick={() => scrollToSection("about")}
        />
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 ${
                isVisible.about
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
              }`}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-pink-500">
                Hello! I'm a passionate developer & QA
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Saya adalah seorang Web Developer dengan keahlian dalam Laravel
                dan JavaScript, serta berpengalaman dalam bidang Software
                Quality Assurance dengan fokus pada manual testing. Saya
                memiliki passion yang tinggi dalam mengembangkan aplikasi web
                yang berkualitas dan memastikan reliability software melalui
                testing yang comprehensive.
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Selama magang di PT Cerdas Digital Nusantara (Cakap), saya
                mengasah kemampuan dalam mengidentifikasi bugs, membuat test
                case yang efektif, dan berkolaborasi dengan tim development
                untuk menciptakan user experience yang optimal.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-pink-500/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-pink-500">{skill.icon}</div>
                      <span className="font-semibold">{skill.name}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible.about ? `${skill.level}%` : "0%",
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`transition-all duration-1000 delay-300 ${
                isVisible.about
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center">
                  <div className="text-6xl">👨‍💻</div>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-pink-500 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-600 rounded-full opacity-20 animate-pulse delay-1000"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent py-4">
            My Projects
          </h2>

          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-pink-500/50 transition-all duration-500 transform hover:scale-105 ${
                  isVisible.projects
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-pink-500 group-hover:text-purple-400 transition-colors flex-1 pr-4">
                    {project.title}
                  </h3>
                  <span className="text-xs text-gray-400 bg-gray-700 px-3 py-1 rounded-full whitespace-nowrap">
                    {project.period}
                  </span>
                </div>

                <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-700 text-pink-400 rounded-full text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-pink-500 hover:text-purple-400 transition-colors font-semibold">
                  <Code className="w-4 h-4" />
                  <span className="text-sm">Project Completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent py-4">
            Experience
          </h2>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-pink-500 to-purple-600"></div>

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } ${
                  isVisible.experience
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-pink-500 rounded-full border-4 border-black z-10"></div>

                <div
                  className={`md:w-1/2 ml-12 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-pink-500/50 transition-colors">
                    <h3 className="text-xl font-bold text-pink-500 mb-2">
                      {exp.title}
                    </h3>
                    <h4 className="text-purple-400 font-semibold mb-2">
                      {exp.company}
                    </h4>
                    <p className="text-gray-400 text-sm mb-4">{exp.period}</p>
                    <p className="text-gray-300 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div
              className={`transition-all duration-1000 ${
                isVisible.contact
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
              }`}
            >
              <h3 className="text-2xl font-bold mb-6 text-pink-500">
                Let's Work Together
              </h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Saya selalu terbuka untuk mendiskusikan proyek baru, peluang
                kreatif, atau bahkan sekadar mengobrol tentang teknologi. Jangan
                ragu untuk menghubungi saya!
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-pink-500/50 transition-colors">
                  <Mail className="w-6 h-6 text-pink-500" />
                  <span>galih.angga524@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-pink-500/50 transition-colors">
                  <Phone className="w-6 h-6 text-pink-500" />
                  <span>+62 895 2555 9560</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-pink-500/50 transition-colors">
                  <MapPin className="w-6 h-6 text-pink-500" />
                  <span>Tangerang, Indonesia</span>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <a
                  href="https://github.com/galihls"
                  className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/angga-muhammad-galih-511745222/"
                  className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="mailto:galih.angga524@gmail.com"
                  className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors"
                >
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div
              className={`transition-all duration-1000 delay-300 ${
                isVisible.contact
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }`}
            >
              <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700">
                <h3 className="text-xl font-bold mb-6 text-center text-pink-500">
                  Let's Connect!
                </h3>
                <p className="text-gray-300 text-center leading-relaxed">
                  Saya siap untuk berkolaborasi dalam proyek web development
                  atau quality assurance. Mari diskusikan bagaimana saya bisa
                  membantu proyek Anda!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
            Angga Muhammad Galih
          </div>
          <p className="text-gray-400 mb-4">
            Web Developer & Software Quality Assurance
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 Angga Muhammad Galih. All rights reserved. Made with ❤️ and
            lots of coffee.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
