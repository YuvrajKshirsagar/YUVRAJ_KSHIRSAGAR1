import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Award, Briefcase, GraduationCap, Code, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    'Circuit Design', 'PCB Design', 'Embedded Systems', 'Power Electronics',
    'Digital Signal Processors', 'FPGA', 'Altium Designer', 'Eagle PCB',
    'Raspberry Pi', 'IoT', 'Control Systems', 'MATLAB', 'Python', 
    'C/C++', 'Java', 'MySQL', 'Code Composer Studio'
  ];

  const experiences = [
    {
      title: 'Project Associate',
      company: 'Bhartiya Vidya Bhavans SPIT',
      location: 'Mumbai, Maharashtra, India',
      period: 'Jan 2025 - Present',
      type: 'Part-time',
      description: 'Working on Digital Signal Processors and advanced electronics projects.',
      skills: ['Digital Signal Processors', 'Code Composer Studio', 'Embedded Systems']
    },
    {
      title: 'Project Intern',
      company: 'IEEE SPIT',
      location: 'Mumbai, Maharashtra, India',
      period: 'Sep 2024 - Dec 2024',
      type: 'Internship',
      description: 'Full-Time Intern under DST, Government of India. Worked on Modular and Scalable LLC Resonant Converter with Integrated Control for Renewable Energy Applications.',
      skills: ['Embedded Devices', 'Code Composer Studio', 'Power Electronics']
    },
    {
      title: 'Intern',
      company: 'Semtronics Pvt. Ltd.',
      location: 'Mumbai, Maharashtra, India',
      period: 'May 2024 - Aug 2024',
      type: 'Internship',
      description: 'Designed and developed a Programmable DC-DC LLC Resonant Buck Converter for advanced Power Control Applications.',
      skills: ['Control Systems Design', 'Embedded Devices', 'PCB Design']
    },
    {
      title: 'Industrial Trainee',
      company: 'RattanIndia Power Limited',
      location: 'Amravati, Maharashtra, India',
      period: 'Apr 2022 - May 2022',
      type: 'Training',
      description: 'Completed industrial training at Amravati Thermal Power Plant, a coal-based facility spanning 1,350 acres.',
      skills: ['Thermal Power Plant', 'Power Distribution']
    }
  ];

  const projects = [
    {
      title: 'High-Efficiency DC-DC Converter - IFEC 2025',
      period: 'Nov 2024 - Jun 2025',
      description: 'Represented India in IFEC 2025, reaching semi-finals in Atlanta and securing 3rd Runner-Up globally in Taiwan finals.',
      achievement: 'IEEE IFEC 2025 3rd Runner-Up',
      skills: ['Project Management', 'Team Management', 'Power Electronics'],
      image: '🏆'
    },
    {
      title: 'LLC Resonant Converter PCB Design',
      period: 'Feb 2025 - Apr 2025',
      description: 'Designed a 6-layer compact DC-DC converter PCB (8cm × 20cm) using Altium Designer with advanced optimization techniques.',
      skills: ['PCB Manufacturing', 'Altium Designer', 'Circuit Design'],
      image: '⚡'
    },
    {
      title: 'IoT-Based Smart Automated Classroom',
      period: 'Jul 2022 - Feb 2023',
      description: 'Diploma final-year project creating an intelligent, energy-efficient classroom with automated attendance, lighting, and climate control using IoT.',
      skills: ['Raspberry Pi', 'IoT', 'Embedded Programming', 'Circuit Design'],
      image: '🏫'
    }
  ];

  const certifications = [
    {
      title: 'Excellence Award – IEEE IFEC 2025 (Taiwan)',
      issuer: 'IEEE',
      date: 'Jul 2025',
      description: 'Team Collaboration Excellence Award for representing India at IFEC 2025 Taiwan.'
    },
    {
      title: 'Resource Person – PCB Design Workshop',
      issuer: 'Go-Green Technologies Pvt. Ltd.',
      date: 'Mar 2025',
      description: 'Conducted 3-day hands-on training on PCB Design, Circuit Design using Altium, and Thermal Analysis.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            YK
          </div>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <div className="mb-6">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-1 mb-6">
              <img 
                src="C:\Users\91932\Downloads\Potfi\yuvrraj.jpeg"
                alt="Yuvraj Kshirsagar"
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-6xl">👨‍💻</div>';
                }}
              />
            </div>
          </div>
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Yuvraj Kshirsagar
          </h1>
          <p className="text-2xl text-cyan-400 mb-6">Electronic Engineer</p>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            IEEE IFEC 2025 3rd Runner Up | Final Year Student @SPIT | Power Electronics & Embedded Systems Specialist
          </p>
          <div className="flex gap-4 justify-center mb-12">
            <a href="mailto:your.email@example.com" className="p-3 bg-slate-800 rounded-full hover:bg-cyan-600 transition-all transform hover:scale-110">
              <Mail size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-cyan-600 transition-all transform hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-cyan-600 transition-all transform hover:scale-110">
              <Github size={24} />
            </a>
          </div>
          <ChevronDown className="mx-auto animate-bounce text-cyan-400" size={32} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">About Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all">
              <GraduationCap className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold mb-4">Education</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-cyan-400">BTech, Electronics & Telecommunications</h4>
                  <p className="text-slate-300">Bhartiya Vidya Bhavans SPIT, Mumbai</p>
                  <p className="text-slate-400 text-sm">Sep 2023 - Apr 2026</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-cyan-400">Diploma, Electronics & Telecommunications</h4>
                  <p className="text-slate-300">Government Polytechnic, Amravati</p>
                  <p className="text-slate-400 text-sm">Jan 2021 - Apr 2023</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all">
              <Award className="text-cyan-400 mb-4" size={40} />
              <h3 className="text-2xl font-bold mb-4">Achievements</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">🏆</span>
                  <span>IEEE IFEC 2025 3rd Runner-Up (Taiwan Finals)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">🇮🇳</span>
                  <span>Sole qualifying team from India at IFEC 2025</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">🎓</span>
                  <span>Resource Person for PCB Design Workshop</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">⚡</span>
                  <span>DST-Sponsored Research Project Contributor</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Code className="text-cyan-400 mr-3" size={32} />
              Technical Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span key={index} className="px-4 py-2 bg-slate-700/50 rounded-full text-sm border border-slate-600 hover:border-cyan-500 hover:bg-slate-700 transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-cyan-400">{exp.title}</h3>
                    <p className="text-lg text-slate-300">{exp.company}</p>
                    <p className="text-sm text-slate-400">{exp.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-300">{exp.period}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-cyan-600/20 text-cyan-400 rounded-full text-sm">
                      {exp.type}
                    </span>
                  </div>
                </div>
                <p className="text-slate-300 mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs border border-slate-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Featured Projects</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all hover:transform hover:scale-105">
                <div className="text-6xl mb-4">{project.image}</div>
                <h3 className="text-xl font-bold mb-2 text-cyan-400">{project.title}</h3>
                <p className="text-sm text-slate-400 mb-3">{project.period}</p>
                {project.achievement && (
                  <div className="mb-3 px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-sm inline-block">
                    {project.achievement}
                  </div>
                )}
                <p className="text-slate-300 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.slice(0, 3).map((skill, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-700/50 rounded-full text-xs border border-slate-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Certifications & Awards</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all">
                <h3 className="text-xl font-bold mb-2 text-cyan-400">{cert.title}</h3>
                <p className="text-slate-300 mb-1">{cert.issuer}</p>
                <p className="text-sm text-slate-400 mb-3">{cert.date}</p>
                <p className="text-slate-300 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Get In Touch</span>
          </h2>
          <p className="text-xl text-slate-300 mb-12">
            Open to opportunities in Electronic Engineering, Power Electronics, and Embedded Systems
          </p>
          <div className="flex gap-6 justify-center">
            <a href="mailto:your.email@example.com" className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center gap-2">
              <Mail size={20} />
              Email Me
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-slate-800 rounded-full font-semibold hover:bg-slate-700 transition-all transform hover:scale-105 flex items-center gap-2">
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 Yuvraj Kshirsagar. Built with React & Tailwind CSS</p>
          <p className="text-sm mt-2">Mumbai, Maharashtra, India</p>
        </div>
      </footer>
    </div>
  );
}