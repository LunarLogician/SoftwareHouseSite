'use client';

import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import gsap from 'gsap';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';

const heroSlides = [
  {
    id: 1,
    background: '/eyeVideo.mp4',
    type: 'video',
    eyebrow: 'Innovation • Technology • Growth',
    title: 'Drive Tomorrow\'s Possibilities',
    subtitle: 'We help companies redefine the future through technology, delivering cutting-edge solutions that transform businesses.',
  },
  {
    id: 2,
    background: '/eyeVideo.mp4',
    type: 'video',
    eyebrow: '',
    title: 'Alchemative is Now Part of Devsinc!',
    subtitle: 'We\'re excited to announce the acquisition of Alchemative, a leader in e-commerce solutions. This marks a new chapter of innovation and growth as we bolster our e-commerce & digital retail services worldwide.',
    buttonText: 'Read Press Release',
  },
];

export default function HeroSlider() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animation for hero content
      gsap.fromTo(
        contentRef.current.children,
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          delay: 0.3,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSlideChange = (swiper) => {
    setCurrentSlide(swiper.realIndex);
    
    // Animate content on slide change
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }
  };

  return (
    <section ref={heroRef} className="relative h-screen overflow-hidden">
      {/* Swiper Slider */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={1000}
        className="w-full h-full"
        onSlideChange={handleSlideChange}
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              {/* Background Media */}
              {slide.type === 'video' ? (
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src={slide.background} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${slide.background})` }}
                />
              )}
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Hero Content */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="container mx-auto px-6">
          <div ref={contentRef} className="max-w-4xl">
            {heroSlides[currentSlide]?.eyebrow && (
              <div className="text-primary font-bold text-sm uppercase tracking-wider mb-4">
                {heroSlides[currentSlide].eyebrow}
              </div>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight mb-6">
              {heroSlides[currentSlide]?.title}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed mb-8 max-w-4xl">
              {heroSlides[currentSlide]?.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {heroSlides[currentSlide]?.buttonText ? (
                <a href="#press" className="pill text-lg px-8 py-4">
                  {heroSlides[currentSlide].buttonText}
                </a>
              ) : (
                <>
                  <a href="#contact" className="pill text-lg px-8 py-4">
                    Get In Touch
                  </a>
                  <a 
                    href="#work" 
                    className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-white rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                  >
                    Explore Our Work
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-sm uppercase tracking-wider">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
