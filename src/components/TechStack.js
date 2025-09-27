'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  {
    category: 'Frontend',
    techs: [
      { name: 'React', icon: '⚛️' },
      { name: 'Next.js', icon: '🔺' },
      { name: 'Vue.js', icon: '💚' },
      { name: 'Angular', icon: '🅰️' },
      { name: 'TypeScript', icon: '📘' },
      { name: 'Tailwind CSS', icon: '🎨' },
    ],
  },
  {
    category: 'Backend',
    techs: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Python', icon: '🐍' },
      { name: 'Java', icon: '☕' },
      { name: 'C#', icon: '🔷' },
      { name: 'Go', icon: '🐹' },
      { name: 'PHP', icon: '🐘' },
    ],
  },
  {
    category: 'Mobile',
    techs: [
      { name: 'React Native', icon: '📱' },
      { name: 'Flutter', icon: '🦋' },
      { name: 'Swift', icon: '🍎' },
      { name: 'Kotlin', icon: '🤖' },
      { name: 'Xamarin', icon: '🔵' },
      { name: 'Ionic', icon: '⚡' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    techs: [
      { name: 'AWS', icon: '☁️' },
      { name: 'Azure', icon: '🌐' },
      { name: 'Docker', icon: '🐳' },
      { name: 'Kubernetes', icon: '⚙️' },
      { name: 'Jenkins', icon: '🔧' },
      { name: 'Terraform', icon: '🏗️' },
    ],
  },
  {
    category: 'Database',
    techs: [
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'MySQL', icon: '🗄️' },
      { name: 'Redis', icon: '🔴' },
      { name: 'Firebase', icon: '🔥' },
      { name: 'Elasticsearch', icon: '🔍' },
    ],
  },
  {
    category: 'AI & ML',
    techs: [
      { name: 'TensorFlow', icon: '🧠' },
      { name: 'PyTorch', icon: '🔥' },
      { name: 'OpenAI', icon: '🤖' },
      { name: 'Hugging Face', icon: '🤗' },
      { name: 'Scikit-learn', icon: '📊' },
      { name: 'Pandas', icon: '🐼' },
    ],
  },
];

export default function TechStack() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const techRef = useRef(null);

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

      // Tech categories animation
      gsap.fromTo(
        techRef.current.children,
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
            trigger: techRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-20">
          <div className="text-primary font-bold text-sm uppercase tracking-wider mb-4">
            Technology Stack
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            Cutting-Edge
            <span className="text-primary block">Technologies</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            We leverage the latest and most powerful technologies to build scalable, 
            performant, and future-proof solutions for your business.
          </p>
        </div>

        {/* Technology Categories */}
        <div ref={techRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 hover:border-primary/30 transition-all duration-500"
            >
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {category.techs.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="group flex flex-col items-center p-4 bg-gray-800/30 rounded-xl hover:bg-gray-700/50 hover:scale-105 transition-all duration-300 cursor-pointer"
                  >
                    <div className="text-2xl mb-2 group-hover:scale-125 transition-transform duration-300">
                      {tech.icon}
                    </div>
                    <span className="text-sm text-gray-300 text-center group-hover:text-primary transition-colors duration-300">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '50+', label: 'Technologies Mastered' },
            { number: '100+', label: 'Projects Delivered' },
            { number: '5+', label: 'Years Experience' },
            { number: '24/7', label: 'Support Available' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}