'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A comprehensive e-commerce solution with real-time inventory management, payment processing, and advanced analytics.',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: '#',
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    category: 'Mobile Development',
    description: 'Secure mobile banking application with biometric authentication, transaction history, and budget tracking.',
    image: '/api/placeholder/600/400',
    technologies: ['React Native', 'Firebase', 'Redux', 'Biometrics'],
    link: '#',
  },
  {
    id: 3,
    title: 'AI-Powered Analytics',
    category: 'AI & Machine Learning',
    description: 'Advanced analytics platform using machine learning to provide business insights and predictive modeling.',
    image: '/api/placeholder/600/400',
    technologies: ['Python', 'TensorFlow', 'AWS', 'Docker'],
    link: '#',
  },
  {
    id: 4,
    title: 'Healthcare Management',
    category: 'Web Development',
    description: 'Complete healthcare management system with patient records, appointment scheduling, and telemedicine features.',
    image: '/api/placeholder/600/400',
    technologies: ['Vue.js', 'Laravel', 'PostgreSQL', 'WebRTC'],
    link: '#',
  },
  {
    id: 5,
    title: 'IoT Dashboard',
    category: 'IoT & Cloud',
    description: 'Real-time IoT device monitoring dashboard with data visualization and automated alert systems.',
    image: '/api/placeholder/600/400',
    technologies: ['Angular', 'Node.js', 'InfluxDB', 'MQTT'],
    link: '#',
  },
  {
    id: 6,
    title: 'Blockchain Wallet',
    category: 'Blockchain',
    description: 'Secure cryptocurrency wallet with multi-coin support, DeFi integration, and advanced security features.',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'Web3.js', 'Solidity', 'MetaMask'],
    link: '#',
  },
];

const categories = ['All', 'Web Development', 'Mobile Development', 'AI & Machine Learning', 'IoT & Cloud', 'Blockchain'];

export default function Portfolio() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const filterRef = useRef(null);
  const gridRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [filteredProjects, setFilteredProjects] = useState(projects);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current.children,
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );

      // Filter buttons animation
      gsap.fromTo(
        filterRef.current.children,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: filterRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );

      // Projects animation
      gsap.fromTo(
        gridRef.current.children,
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleFilter = (category) => {
    setActiveFilter(category);
    
    if (category === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === category));
    }

    // Animate filtered projects
    gsap.fromTo(
      gridRef.current.children,
      {
        scale: 0.8,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
      }
    );
  };

  return (
    <section ref={sectionRef} className="py-24 bg-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-20">
          <div className="text-primary font-bold text-sm uppercase tracking-wider mb-4">
            Our Work
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Featured
            <span className="text-primary block">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Discover some of our most innovative projects that showcase our expertise 
            in delivering cutting-edge solutions across various industries.
          </p>
        </div>

        {/* Filter Buttons */}
        <div ref={filterRef} className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilter(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-primary text-black'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gray-800 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="text-primary text-sm font-medium mb-2">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all duration-300"
                >
                  View Project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <p className="text-lg text-gray-300 mb-8">
            Have a project in mind?
          </p>
          <a 
            href="#contact" 
            className="pill text-lg px-8 py-4 inline-block"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}