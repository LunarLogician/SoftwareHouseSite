'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'CEO, TechStart Inc.',
    company: 'TechStart Inc.',
    image: '/api/placeholder/80/80',
    rating: 5,
    testimonial: 'Working with this team was an absolute game-changer for our business. They delivered a robust e-commerce platform that exceeded our expectations in every way. The attention to detail and technical expertise is unmatched.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    position: 'CTO, InnovateLabs',
    company: 'InnovateLabs',
    image: '/api/placeholder/80/80',
    rating: 5,
    testimonial: 'The mobile app they developed for us has received incredible user feedback. The performance is outstanding, and the user experience is seamless. They truly understand modern development practices.',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    position: 'Product Manager, DataFlow',
    company: 'DataFlow',
    image: '/api/placeholder/80/80',
    rating: 5,
    testimonial: 'Their AI-powered analytics solution transformed how we understand our data. The insights we now have access to have directly contributed to a 40% increase in our operational efficiency.',
  },
  {
    id: 4,
    name: 'David Thompson',
    position: 'Founder, HealthTech Solutions',
    company: 'HealthTech Solutions',
    image: '/api/placeholder/80/80',
    rating: 5,
    testimonial: 'The healthcare management system they built for us is nothing short of exceptional. It\'s improved our patient care delivery and streamlined our operations significantly.',
  },
  {
    id: 5,
    name: 'Lisa Wang',
    position: 'Operations Director, SmartHome Co.',
    company: 'SmartHome Co.',
    image: '/api/placeholder/80/80',
    rating: 5,
    testimonial: 'The IoT dashboard they created gives us real-time visibility into all our connected devices. The interface is intuitive and the performance is reliable. Highly recommended!',
  },
  {
    id: 6,
    name: 'James Wilson',
    position: 'Head of IT, Financial Plus',
    company: 'Financial Plus',
    image: '/api/placeholder/80/80',
    rating: 5,
    testimonial: 'Security was our top priority, and they delivered a blockchain solution that not only met but exceeded our security requirements. The team\'s expertise in emerging technologies is impressive.',
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const testimonialsRef = useRef(null);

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

      // Testimonials animation
      gsap.fromTo(
        testimonialsRef.current.children,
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
            trigger: testimonialsRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-600'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section ref={sectionRef} className="py-24 bg-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-20">
          <div className="text-primary font-bold text-sm uppercase tracking-wider mb-4">
            Client Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            What Our Clients
            <span className="text-primary block">Say About Us</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say 
            about their experience working with our team.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div ref={testimonialsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-8 hover:border-primary/30 hover:bg-gray-800/50 transition-all duration-500"
            >
              {/* Quote Icon */}
              <div className="text-primary/30 mb-6">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 leading-relaxed mb-6 group-hover:text-gray-200 transition-colors duration-300">
                "{testimonial.testimonial}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-white font-semibold group-hover:text-primary transition-colors duration-300">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonial.position}
                  </div>
                  <div className="text-primary text-sm font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: '98%', label: 'Client Satisfaction' },
            { number: '150+', label: 'Happy Clients' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '100%', label: 'On-Time Delivery' },
          ].map((stat, index) => (
            <div key={index} className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-800/30">
              <div className="text-3xl md:text-4xl font-black text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="inline-flex flex-col items-center gap-6 p-8 bg-gradient-to-r from-primary/10 to-transparent rounded-2xl border border-primary/20">
            <h3 className="text-2xl font-bold text-white">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-gray-300 max-w-2xl">
              Let's work together to create something amazing that your customers will love 
              and that will drive your business forward.
            </p>
            <a 
              href="#contact" 
              className="pill text-lg px-8 py-4 inline-block"
            >
              Start Your Success Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}