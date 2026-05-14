'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Play, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { id: 'soul', label: 'Platform' },
  { id: 'streets', label: 'Vision' },
  { id: 'taste', label: 'Advantage' },
  { id: 'gallery', label: 'Ecosystem' },
];

const galleryImages = Array.from({ length: 9 }, (_, i) => `/gallery-${i + 1}.jpg`);
const heroVideos = ['/hero-video.mp4', '/hero-video-2.mp4', '/hero-video-3.mp4', '/hero-video-4.mp4', '/hero-video-5.mp4', '/hero-video-6.mp4'];

const foodDishes = [
  { name: 'Amritsari Kulcha', desc: 'Flaky bread stuffed with spiced potatoes', image: '/amritsari-kulcha.jpg', color: 'from-orange-400 to-red-500' },
  { name: 'Lassi', desc: 'Creamy yogurt drink, sweet or salty', image: '/lassi.jpg', color: 'from-yellow-400 to-orange-500' },
  { name: 'Chole Bhature', desc: 'Spicy chickpeas with fried bread', image: '/chole-bhature.jpg', color: 'from-amber-400 to-orange-600' },
  { name: 'Jalebi', desc: 'Crispy, syrup-soaked pretzels', image: '/jalebi.jpg', color: 'from-pink-400 to-purple-500' }
];

const advantageFeatures = [
  {
    title: 'End-to-End Intelligence',
    description: 'From discovery to booking to on-ground support, AI powers every step of your journey.',
    icon: '🧠'
  },
  {
    title: 'Real Locals. Real Verification.',
    description: 'Every recommendation comes from trusted locals who actually live and breathe the culture.',
    icon: '🎯'
  },
  {
    title: 'Works Everywhere, Instantly.',
    description: 'Access travel insights anytime, anywhere with instant synchronization across all devices.',
    icon: '⚡'
  },
  {
    title: 'Anywhere You Go',
    description: 'Your travel experience stays personalized and consistent across every destination.',
    icon: '🌍'
  },
  {
    title: 'One Connection to Everything',
    description: 'Flights, stays, experiences, and experts—all unified in one intelligent platform.',
    icon: '🔗'
  },
  {
    title: 'Gets Smarter Every Trip',
    description: 'The platform learns your preferences and continuously improves your travel experiences.',
    icon: '📈'
  }
];

const floatingFeatures = [
  {
    title: 'AI-Powered Itineraries',
    description: 'Personalized journeys crafted by machine learning that adapt to your preferences in real-time.',
    icon: '✨',
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Immersive AR Experiences',
    description: 'Explore destinations before you arrive with augmented reality previews and virtual tours.',
    icon: '🔮',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Real-Time Translation',
    description: 'Break language barriers with instant voice translation that works offline in 100+ languages.',
    icon: '🗣️',
    color: 'from-green-500 to-emerald-500'
  },
  {
    title: 'Smart Budget Tracking',
    description: 'AI-driven expense management that helps you travel smarter without compromising experiences.',
    icon: '💰',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    title: 'Local Expert Network',
    description: 'Connect with verified local guides and experts who share insider knowledge and hidden gems.',
    icon: '🎯',
    color: 'from-red-500 to-rose-500'
  },
  {
    title: 'Seamless Booking',
    description: 'One-click access to flights, hotels, and experiences with AI-optimized pricing and availability.',
    icon: '🚀',
    color: 'from-indigo-500 to-purple-500'
  }
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseGlowRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const nextVideoRef = useRef<HTMLVideoElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [nextVideoIndex, setNextVideoIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorHover, setCursorHover] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [foodCardRotation, setFoodCardRotation] = useState({ x: 0, y: 0 });
  const [circleRotation, setCircleRotation] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [cardTilt, setCardTilt] = useState<{ [key: number]: { x: number; y: number } }>({});
  const [galleryCardTilt, setGalleryCardTilt] = useState<{ [key: number]: { x: number; y: number; lightingX: number; lightingY: number } }>({});
  const circleRef = useRef<HTMLDivElement>(null);
  const targetRotation = useRef(0);
  const currentRotation = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      duration: 1.6,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: true,
      wheelMultiplier: 0.7,
      touchMultiplier: 2,
      gestureDirection: 'vertical',
      infinite: false,
    } as any);

    let animationFrame = 0;

    function raf(time: number) {
      lenis.raf(time);
      animationFrame = requestAnimationFrame(raf);
    }

    animationFrame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Food card rotation based on mouse position
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const rotateX = (e.clientY - centerY) / 50;
      const rotateY = (centerX - e.clientX) / 50;
      setFoodCardRotation({ x: rotateX, y: rotateY });

      // Custom cursor movement
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX - 10}px`;
        cursorRef.current.style.top = `${e.clientY - 10}px`;
      }
    };

    const handleCardMouseMove = (e: MouseEvent, cardIndex: number) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = (e.clientY - centerY) / 20;
      const rotateY = (centerX - e.clientX) / 20;

      setCardTilt(prev => ({
        ...prev,
        [cardIndex]: { x: rotateX, y: rotateY }
      }));
    };

    const handleCardMouseLeave = (cardIndex: number) => {
      setCardTilt(prev => ({
        ...prev,
        [cardIndex]: { x: 0, y: 0 }
      }));
    };

    const handleGalleryCardMouseMove = (e: MouseEvent, cardIndex: number) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = (e.clientY - centerY) / 15;
      const rotateY = (centerX - e.clientX) / 15;
      const lightingX = ((e.clientX - rect.left) / rect.width) * 100;
      const lightingY = ((e.clientY - rect.top) / rect.height) * 100;

      setGalleryCardTilt(prev => ({
        ...prev,
        [cardIndex]: { x: rotateX, y: rotateY, lightingX, lightingY }
      }));
    };

    const handleGalleryCardMouseLeave = (cardIndex: number) => {
      setGalleryCardTilt(prev => ({
        ...prev,
        [cardIndex]: { x: 0, y: 0, lightingX: 50, lightingY: 50 }
      }));
    };

    const handleMouseEnter = () => setCursorVisible(true);
    const handleMouseLeave = () => setCursorVisible(false);

    const handleHoverEnter = () => setCursorHover(true);
    const handleHoverLeave = () => setCursorHover(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .cursor-hover');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverEnter);
      el.addEventListener('mouseleave', handleHoverLeave);
    });

    // Add card-specific mouse move listeners
    const cardElements = document.querySelectorAll('.floating-card');
    cardElements.forEach((el, index) => {
      el.addEventListener('mousemove', (e) => handleCardMouseMove(e as MouseEvent, index));
      el.addEventListener('mouseleave', () => handleCardMouseLeave(index));
    });

    // Add gallery card listeners
    const galleryCardElements = document.querySelectorAll('.gallery-card');
    galleryCardElements.forEach((el, index) => {
      el.addEventListener('mousemove', (e) => handleGalleryCardMouseMove(e as MouseEvent, index));
      el.addEventListener('mouseleave', () => handleGalleryCardMouseLeave(index));
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverEnter);
        el.removeEventListener('mouseleave', handleHoverLeave);
      });
      cardElements.forEach((el, index) => {
        el.removeEventListener('mousemove', (e) => handleCardMouseMove(e as MouseEvent, index));
        el.removeEventListener('mouseleave', () => handleCardMouseLeave(index));
      });
      galleryCardElements.forEach((el, index) => {
        el.removeEventListener('mousemove', (e) => handleGalleryCardMouseMove(e as MouseEvent, index));
        el.removeEventListener('mouseleave', () => handleGalleryCardMouseLeave(index));
      });
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setNextVideoIndex((prev) => (prev + 1) % heroVideos.length);
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentVideoIndex((prev) => (prev + 1) % heroVideos.length);
        setIsTransitioning(false);
      }, 1000);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Preloader animation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Rotating circle animation with inertia
  useEffect(() => {
    const animate = () => {
      const ease = 0.08;
      const diff = targetRotation.current - currentRotation.current;
      currentRotation.current += diff * ease;
      setCircleRotation(currentRotation.current);

      // Calculate active feature based on rotation
      const anglePerItem = 360 / advantageFeatures.length;
      const normalizedRotation = ((currentRotation.current % 360) + 360) % 360;
      const activeIndex = Math.round(normalizedRotation / anglePerItem) % advantageFeatures.length;
      setActiveFeature(activeIndex);

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Click handler for direct feature selection
  const handleFeatureClick = (index: number) => {
    const anglePerItem = 360 / advantageFeatures.length;
    const targetAngle = index * anglePerItem;
    targetRotation.current = targetAngle;
  };

  // Scroll handler for circle rotation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!circleRef.current) return;

      const rect = circleRef.current.getBoundingClientRect();
      const isInCircle = e.clientY >= rect.top && e.clientY <= rect.bottom;

      if (isInCircle) {
        e.preventDefault();
        targetRotation.current += e.deltaY * 0.5;
      }
    };

    // Touch handler for mobile
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!circleRef.current) return;

      const rect = circleRef.current.getBoundingClientRect();
      const isInCircle = e.touches[0].clientY >= rect.top && e.touches[0].clientY <= rect.bottom;

      if (isInCircle) {
        const touchY = e.touches[0].clientY;
        const diff = touchStartY - touchY;
        targetRotation.current += diff * 0.5;
        touchStartY = touchY;
      }
    };

    const circleElement = circleRef.current;
    if (circleElement) {
      circleElement.addEventListener('wheel', handleWheel, { passive: false });
      circleElement.addEventListener('touchstart', handleTouchStart, { passive: false });
      circleElement.addEventListener('touchmove', handleTouchMove, { passive: false });
    }

    return () => {
      if (circleElement) {
        circleElement.removeEventListener('wheel', handleWheel);
        circleElement.removeEventListener('touchstart', handleTouchStart);
        circleElement.removeEventListener('touchmove', handleTouchMove);
      }
    };
  }, []);

  useEffect(() => {
    // GSAP animations for parallax effects
    gsap.to('.parallax-bg', {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      },
    });

    // Scroll progress indicator
    gsap.to('#scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });

    // Scroll-triggered animations for sections
    gsap.utils.toArray('section').forEach((section: any) => {
      gsap.fromTo(
        section.children,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Text reveal animations
    gsap.utils.toArray('.reveal-text').forEach((text: any) => {
      gsap.fromTo(
        text,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: text,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Image parallax effects
    gsap.utils.toArray('.parallax-image').forEach((image: any) => {
      gsap.fromTo(
        image,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: image,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Preloader */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="text-center"
          >
            <img src="/logo.webp" alt="Movodream Logo" className="h-20 w-auto mx-auto mb-4" />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="h-1 bg-gradient-to-r from-accent to-purple-600 rounded-full max-w-xs mx-auto"
            />
          </motion.div>
        </div>
      )}

      {/* Custom Cursor */}
      {cursorVisible && (
        <div
          ref={cursorRef}
          className={`custom-cursor hidden md:block ${cursorHover ? 'hover' : ''}`}
        />
      )}

      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-accent to-purple-600 z-50 origin-left" style={{ transform: 'scaleX(0)' }} id="scroll-progress" />

      {/* Mouse Glow Effect */}
      <div
        ref={mouseGlowRef}
        className="fixed pointer-events-none z-50 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-0 transition-opacity duration-300"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          opacity: 0.3,
        }}
      />

      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/20 glass-dark">
        <div className="flex items-center justify-between w-full px-6 py-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <img src="/logo.webp" alt="Movodream Logo" className="h-10 w-auto" />
          </a>

          {/* Nav Menu - Desktop */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-label={`Navigate to ${item.label} section`}
                className="text-sm uppercase tracking-[0.15em] text-text-muted hover:text-accent transition duration-300 font-medium relative group"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Section - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <button aria-label="Contact us" className="px-6 py-2 text-sm uppercase tracking-[0.15em] text-text-muted hover:text-accent transition duration-300 font-medium">
              Contact
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Start planning your trip"
              className="px-6 py-2 bg-accent text-white text-sm uppercase tracking-[0.15em] font-semibold rounded-full hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 hover:glow"
            >
              Start Planning
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex flex-col gap-1.5 p-2"
            >
              <span
                className={`w-6 h-0.5 bg-accent transition duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-accent transition duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-accent transition duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/20 glass-dark"
          >
            <div className="px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={`Navigate to ${item.label} section`}
                  className="block text-sm uppercase tracking-[0.15em] text-text-muted hover:text-accent transition duration-300 font-medium"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-text-light/20">
                <button aria-label="Contact us" className="w-full px-6 py-2 text-sm uppercase tracking-[0.15em] text-accent border border-accent rounded-full hover:bg-accent/10 transition duration-300 font-medium">
                  Contact
                </button>
                <button aria-label="Start planning your trip" className="w-full px-6 py-2 bg-accent text-white text-sm uppercase tracking-[0.15em] font-semibold rounded-full hover:shadow-lg hover:shadow-accent/30 transition duration-300">
                  Start Planning
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        {/* Current Video */}
        <video
          ref={videoRef}
          key={`current-${heroVideos[currentVideoIndex]}`}
          className={`absolute inset-0 w-full h-full object-cover parallax-bg transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={heroVideos[currentVideoIndex]} type="video/mp4" />
        </video>
        {/* Next Video for crossfade */}
        <video
          ref={nextVideoRef}
          key={`next-${heroVideos[nextVideoIndex]}`}
          className={`absolute inset-0 w-full h-full object-cover parallax-bg transition-opacity duration-1000 ${isTransitioning ? 'opacity-100' : 'opacity-0'}`}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={heroVideos[nextVideoIndex]} type="video/mp4" />
        </video>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="relative z-20 text-center px-6 max-w-4xl"
        >
          <p className="mb-4 uppercase tracking-[0.35em] text-sm font-semibold text-accent">
            AI-driven cinematic travel
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black leading-[0.92] tracking-[-0.03em] text-white">
            Amritsar Through the Eyes of Movodream
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl font-medium text-gray-200">
            A cinematic, AI-powered travel documentary that reveals the soul of Punjab beyond traditional tourism.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Start your journey - Watch the cinematic experience"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-[0_20px_60px_rgba(215,23,137,0.2)] transition-all duration-300"
            >
              <Play size={18} className="mr-2" />
              Start Your Journey
            </motion.button>
            <motion.a
              href="#experience"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Experience Amritsar - Explore the platform"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:border-white/40 hover:bg-white/10"
            >
              Experience Amritsar
              <ArrowRight size={18} className="ml-2" />
            </motion.a>
          </div>
        </motion.div>


        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <ChevronDown size={32} className="text-accent" />
        </motion.div>
      </section>

      {/* Spiritual Soul Section - Premium Cinematic Experience */}
      <section id="soul" className="relative min-h-screen py-20 overflow-hidden">
        {/* Soft luxury background - theme colors */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-purple-50/20 to-bg" />

        {/* Pink/purple ambient radial gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(215,23,137,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(168,85,247,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.04),transparent_60%)]" />

        {/* Fog/mist layers */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-full h-32 fog-layer"
              style={{
                top: `${20 + i * 25}%`,
                animationDelay: `${i * 7}s`,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                filter: 'blur(40px)',
              }}
            />
          ))}
        </div>

        {/* Floating glow particles - pink theme */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-pink-300/40 spiritual-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
                boxShadow: '0 0 10px rgba(215,23,137,0.5)',
              }}
            />
          ))}
        </div>

        {/* Soft moving light rays - pink */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-[600px] h-[800px] light-ray opacity-20"
              style={{
                background: `conic-gradient(from ${i * 120}deg, transparent, rgba(215,23,137,0.15), transparent)`,
                left: `${10 + i * 40}%`,
                top: '-20%',
                animationDelay: `${i * 8}s`,
                filter: 'blur(60px)',
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12 max-w-7xl mx-auto">
          {/* Premium typography header */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="text-center mb-16 lg:mb-24"
          >
            {/* Floating spiritual chips */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-8"
            >
              {['Sacred Heritage', 'Spiritual Harmony', 'Divine Reflection', 'AI Curated'].map((chip, i) => (
                <span
                  key={chip}
                  className="px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-pink-200/50 text-accent text-xs font-semibold uppercase tracking-wider spiritual-float shadow-lg shadow-pink-100/50"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 text-accent text-reveal">
              The Spiritual Soul
            </h2>
            <p className="text-xl md:text-2xl font-body font-light text-text-muted max-w-3xl mx-auto leading-relaxed">
              Where faith meets eternity in the divine embrace of the Harmandir Sahib
            </p>
          </motion.div>

          {/* Bento-style layout with overlapping cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Large hero image - spans 7 columns */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-7 lg:row-span-2 relative group"
            >
              <div className="relative aspect-[4/3] lg:aspect-[16/10] rounded-3xl overflow-hidden" style={{ boxShadow: '0 0 40px rgba(215,23,137,0.3), 0 0 80px rgba(215,23,137,0.2)' }}>
                {/* Shimmer overlay - pink */}
                <div className="absolute inset-0 z-10 pointer-events-none" style={{
                  background: 'linear-gradient(90deg, transparent, rgba(215,23,137,0.2), transparent)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 3s ease-in-out infinite'
                }} />

                <Image
                  src="/golden-temple.jpg"
                  alt="Golden Temple"
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  priority
                />

                {/* Pink gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/40 via-transparent to-purple-100/10" />

                {/* Water reflection effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-pink-200/20 to-transparent water-reflection" />

                {/* Floating info overlay */}
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                      Featured
                    </span>
                    <span className="px-3 py-1 rounded-full bg-pink-400/80 text-white text-xs font-bold uppercase tracking-wider">
                      4K Cinematic
                    </span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white drop-shadow-lg">
                    Harmandir Sahib
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Glassmorphism storytelling cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="lg:col-span-5 spiritual-float"
              style={{ animationDelay: '0.5s' }}
            >
              <div className="h-full glass bg-white/40 backdrop-blur-xl rounded-3xl p-8 border border-white/60 hover:shadow-[0_30px_80px_rgba(215,23,137,0.2)] transition-all duration-700 group" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-2xl shadow-lg shadow-pink-200">
                    ✨
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-text-secondary">
                    Golden Temple
                  </h3>
                </div>
                <p className="font-body text-text-muted leading-relaxed mb-6">
                  The Harmandir Sahib stands as a beacon of peace and equality. Its golden dome reflects not just light, but the souls of millions who find solace in its serene waters.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Unity', 'Peace', 'Equality'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-pink-100/60 text-accent text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Second storytelling card - offset */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="lg:col-span-5 lg:-mt-4 spiritual-float"
              style={{ animationDelay: '1s' }}
            >
              <div className="h-full glass bg-white/40 backdrop-blur-xl rounded-3xl p-8 border border-white/60 hover:shadow-[0_30px_80px_rgba(215,23,137,0.2)] transition-all duration-700" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-200">
                    🌊
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-text-secondary">
                    Eternal Reflection
                  </h3>
                </div>
                <p className="font-body text-text-muted leading-relaxed mb-6">
                  The surrounding sarovar creates perfect reflections, symbolizing the unity between the divine and the devotee. Every ripple tells a story of faith.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Sacred Waters', 'Purity', 'Devotion'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-purple-100/60 text-purple-600 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Third card - spiritual essence */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="lg:col-span-12 spiritual-float"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="glass bg-gradient-to-r from-pink-50/60 via-white/40 to-purple-50/60 backdrop-blur-xl rounded-3xl p-8 border border-white/60" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-1">
                    <h3 className="text-3xl font-display font-bold text-text-secondary mb-4">
                      A Living Sanctuary
                    </h3>
                    <p className="font-body text-text-muted leading-relaxed text-lg">
                      Experience the world's largest free kitchen, where 100,000+ visitors are fed daily regardless of faith or background. A testament to the Sikh principle of langar - community sharing.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    {['Immersive Story', 'AI Experience', '360° View'].map((chip) => (
                      <span
                        key={chip}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-accent to-purple-500 text-white text-sm font-semibold shadow-lg shadow-pink-200/50"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Streets of Amritsar - Premium Cinematic Experience */}
      <section id="streets" className="relative min-h-screen py-20 overflow-hidden">
        {/* Soft luxury background - theme colors */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-purple-50/20 to-bg" />

        {/* Pink/purple ambient radial gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(215,23,137,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.04),transparent_60%)]" />

        {/* Fog/mist layers */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-full h-32 fog-layer"
              style={{
                top: `${15 + i * 30}%`,
                animationDelay: `${i * 6}s`,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                filter: 'blur(40px)',
              }}
            />
          ))}
        </div>

        {/* Floating glow particles - theme colors */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-pink-300/40 spiritual-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
                boxShadow: '0 0 10px rgba(215,23,137,0.5)',
              }}
            />
          ))}
        </div>

        {/* Soft moving light rays - pink/purple */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-[500px] h-[700px] light-ray opacity-20"
              style={{
                background: `conic-gradient(from ${i * 120}deg, transparent, rgba(168,85,247,0.15), transparent)`,
                left: `${15 + i * 35}%`,
                top: '-10%',
                animationDelay: `${i * 7}s`,
                filter: 'blur(60px)',
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12 max-w-7xl mx-auto">
          {/* Premium typography header */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="text-center mb-16 lg:mb-24"
          >
            {/* Floating chips */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-8"
            >
              {['Urban Heritage', 'Cinematic Journey', 'Cultural Fusion', 'AI Curated'].map((chip, i) => (
                <span
                  key={chip}
                  className="px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-pink-200/50 text-accent text-xs font-semibold uppercase tracking-wider spiritual-float shadow-lg shadow-pink-100/50"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 text-accent text-reveal">
              Streets of Amritsar
            </h2>
            <p className="text-xl md:text-2xl font-body font-light text-text-muted max-w-3xl mx-auto leading-relaxed">
              Where colonial architecture meets vibrant commerce in a living tapestry of culture
            </p>
          </motion.div>

          {/* Bento-style layout with cinematic cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Heritage Street - Large card */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-7 relative group spiritual-float"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden" style={{ boxShadow: '0 0 40px rgba(215,23,137,0.3), 0 0 80px rgba(215,23,137,0.2)' }}>
                {/* Shimmer overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none" style={{
                  background: 'linear-gradient(90deg, transparent, rgba(215,23,137,0.2), transparent)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 3s ease-in-out infinite'
                }} />

                <Image
                  src="/heritage-street.jpg"
                  alt="Heritage Street - Colonial architecture in Amritsar"
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/50 via-transparent to-purple-100/10" />

                {/* Floating info overlay */}
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                      Colonial Era
                    </span>
                    <span className="px-3 py-1 rounded-full bg-purple-500/80 text-white text-xs font-bold uppercase tracking-wider">
                      Heritage
                    </span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-display font-bold text-white drop-shadow-lg">
                    Heritage Street
                  </h3>
                </div>
              </div>

              {/* Glassmorphism info card */}
              <div className="mt-6 glass bg-white/40 backdrop-blur-xl rounded-3xl p-6 border border-white/60" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <p className="font-body text-text-muted leading-relaxed">
                  A living museum of colonial architecture, where Victorian buildings stand guard over stories of resilience and cultural fusion.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {['Victorian', 'Architecture', 'History'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-purple-100/60 text-purple-600 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Hall Bazaar - Side cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="lg:col-span-5 flex flex-col gap-6"
            >
              {/* Hall Bazaar Image Card */}
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden group spiritual-float" style={{ animationDelay: '0.6s', boxShadow: '0 0 30px rgba(168,85,247,0.3)' }}>
                <Image
                  src="/hall-bazaar.jpg"
                  alt="Hall Bazaar - Historic market in Amritsar"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <span className="px-3 py-1 rounded-full bg-accent/80 text-white text-xs font-bold uppercase tracking-wider">
                    Commerce Hub
                  </span>
                  <h3 className="text-xl font-display font-bold text-white drop-shadow-lg mt-2">
                    Hall Bazaar
                  </h3>
                </div>
              </div>

              {/* Glassmorphism info card */}
              <div className="glass bg-white/40 backdrop-blur-xl rounded-3xl p-6 border border-white/60 spiritual-float" style={{ animationDelay: '0.8s', boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-xl shadow-lg shadow-purple-200">
                    🏪
                  </div>
                  <h4 className="text-xl font-display font-semibold text-text-secondary">
                    The Heartbeat
                  </h4>
                </div>
                <p className="font-body text-text-muted leading-relaxed text-sm">
                  Where spices dance in the air and artisans craft dreams from metal and thread. The pulse of Amritsar&apos;s commerce.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {['Spices', 'Artisans', 'Commerce'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-pink-100/60 text-accent text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom wide card - additional info */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="lg:col-span-12 spiritual-float"
              style={{ animationDelay: '1s' }}
            >
              <div className="glass bg-gradient-to-r from-purple-50/60 via-white/40 to-pink-50/60 backdrop-blur-xl rounded-3xl p-8 border border-white/60" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-1">
                    <h3 className="text-3xl font-display font-bold text-text-secondary mb-4">
                      A Living Storybook
                    </h3>
                    <p className="font-body text-text-muted leading-relaxed text-lg">
                      Every street corner tells a tale of resilience, creativity, and cultural fusion. From the echoes of history in Heritage Street to the vibrant chaos of Hall Bazaar, Amritsar&apos;s streets are a cinematic journey through time.
                    </p>
                  </div>
                  <div className="flex gap-4 flex-wrap justify-center">
                    {['Immersive Walk', 'AI Guide', '360° Tour'].map((chip) => (
                      <span
                        key={chip}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-accent to-purple-500 text-white text-sm font-semibold shadow-lg shadow-pink-200/50"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Taste of Punjab - Premium Cinematic Experience */}
      <section id="taste" className="relative min-h-screen py-20 overflow-hidden">
        {/* Soft luxury background - theme colors */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-pink-50/20 to-bg" />

        {/* Pink/purple ambient radial gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(215,23,137,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(168,85,247,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.04),transparent_60%)]" />

        {/* Fog/mist layers */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-full h-32 fog-layer"
              style={{
                top: `${20 + i * 25}%`,
                animationDelay: `${i * 6}s`,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                filter: 'blur(40px)',
              }}
            />
          ))}
        </div>

        {/* Floating glow particles - theme colors */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-pink-300/40 spiritual-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
                boxShadow: '0 0 10px rgba(215,23,137,0.5)',
              }}
            />
          ))}
        </div>

        {/* Soft moving light rays - pink */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-[500px] h-[700px] light-ray opacity-20"
              style={{
                background: `conic-gradient(from ${i * 120}deg, transparent, rgba(215,23,137,0.15), transparent)`,
                left: `${15 + i * 35}%`,
                top: '-10%',
                animationDelay: `${i * 7}s`,
                filter: 'blur(60px)',
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12 max-w-7xl mx-auto">
          {/* Premium typography header */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="text-center mb-16 lg:mb-24"
          >
            {/* Floating chips */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-8"
            >
              {['Culinary Heritage', 'Street Food', 'Sacred Kitchens', 'AI Curated'].map((chip, i) => (
                <span
                  key={chip}
                  className="px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-pink-200/50 text-accent text-xs font-semibold uppercase tracking-wider spiritual-float shadow-lg shadow-pink-100/50"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 text-accent text-reveal">
              Taste of Punjab
            </h2>
            <p className="text-xl md:text-2xl font-body font-light text-text-muted max-w-3xl mx-auto leading-relaxed">
              Each plate is a cinematic moment, a rich sensory frame from street kitchens to sacred tables
            </p>
          </motion.div>

          {/* Bento-style food grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {/* Featured Dish - Large (First Item) */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="md:col-span-2 relative group spiritual-float"
              style={{ animationDelay: '0.3s' }}
            >
              <div
                className="relative rounded-3xl overflow-hidden aspect-[21/9] shadow-2xl"
                style={{ boxShadow: '0 0 40px rgba(215,23,137,0.2), 0 0 80px rgba(215,23,137,0.1)' }}
              >
                {/* Shimmer overlay */}
                <div
                  className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(215,23,137,0.2), transparent)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 3s ease-in-out infinite'
                  }}
                />

                <Image
                  src={foodDishes[0].image}
                  alt={foodDishes[0].name}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  priority
                />

                {/* Pink gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-purple-100/10" />

                {/* Floating info overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-accent/80 text-white">
                      Signature
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white drop-shadow-lg text-3xl">
                    {foodDishes[0].name}
                  </h3>
                </div>
              </div>

              {/* Glassmorphism info card below image */}
              <div className="mt-4 glass bg-white/40 backdrop-blur-xl rounded-2xl p-4 border border-white/60" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <p className="font-body text-text-muted text-sm leading-relaxed">
                  {foodDishes[0].desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2 py-1 rounded-full bg-pink-100/60 text-accent text-xs">Spicy</span>
                </div>
              </div>
            </motion.div>

            {/* Other Dishes - 3-column grid for remaining items */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {foodDishes.slice(1).map((dish, index) => (
                <motion.div
                  key={dish.name}
                  initial={{ opacity: 0, y: 60, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 1.2, delay: (index + 1) * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="relative group spiritual-float"
                  style={{ animationDelay: `${(index + 1) * 0.3}s` }}
                >
                  <div
                    className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl"
                    style={{ boxShadow: '0 0 30px rgba(215,23,137,0.15)' }}
                  >
                    {/* Shimmer overlay */}
                    <div
                      className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(215,23,137,0.2), transparent)',
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 3s ease-in-out infinite'
                      }}
                    />

                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                      loading="lazy"
                    />

                    {/* Pink gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-purple-100/10" />

                    {/* Floating info overlay */}
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md text-white">
                          Must Try
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-white drop-shadow-lg text-xl">
                        {dish.name}
                      </h3>
                    </div>
                  </div>

                  {/* Glassmorphism info card below image */}
                  <div className="mt-4 glass bg-white/40 backdrop-blur-xl rounded-2xl p-4 border border-white/60" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                    <p className="font-body text-text-muted text-sm leading-relaxed">
                      {dish.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {index === 0 && <span className="px-2 py-1 rounded-full bg-purple-100/60 text-purple-600 text-xs">Sweet</span>}
                      {index === 1 && <span className="px-2 py-1 rounded-full bg-orange-100/60 text-orange-600 text-xs">Savory</span>}
                      {index === 2 && <span className="px-2 py-1 rounded-full bg-amber-100/60 text-amber-600 text-xs">Crispy</span>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom wide card - additional info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="lg:col-span-12 mt-12 spiritual-float"
            style={{ animationDelay: '1s' }}
          >
            <div className="glass bg-gradient-to-r from-pink-50/60 via-white/40 to-purple-50/60 backdrop-blur-xl rounded-3xl p-8 border border-white/60" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-1">
                  <h3 className="text-3xl font-display font-bold text-text-secondary mb-4">
                    Langar: The Community Kitchen
                  </h3>
                  <p className="font-body text-text-muted leading-relaxed text-lg">
                    Experience the world's largest free kitchen at the Golden Temple, where 100,000+ visitors daily share a meal regardless of faith. A testament to equality and community service.
                  </p>
                </div>
                <div className="flex gap-4 flex-wrap justify-center">
                  {['Free Meals', 'Equality', 'Community'].map((chip) => (
                    <span
                      key={chip}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-accent to-purple-500 text-white text-sm font-semibold shadow-lg shadow-pink-200/50"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* History & Emotion - Premium Cinematic Experience */}
      <section id="history" data-scroll className="relative min-h-screen py-20 overflow-hidden">
        {/* Soft luxury background - theme colors */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-pink-50/20 to-bg" />

        {/* Pink/purple ambient radial gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_75%,rgba(215,23,137,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(168,85,247,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.04),transparent_60%)]" />

        {/* Fog/mist layers */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-full h-32 fog-layer"
              style={{
                top: `${20 + i * 25}%`,
                animationDelay: `${i * 7}s`,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                filter: 'blur(40px)',
              }}
            />
          ))}
        </div>

        {/* Floating glow particles - theme colors */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-pink-300/40 spiritual-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 4}s`,
                boxShadow: '0 0 10px rgba(215,23,137,0.5)',
              }}
            />
          ))}
        </div>

        {/* Soft moving light rays - pink */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute w-[500px] h-[700px] light-ray opacity-20"
              style={{
                background: `conic-gradient(from ${i * 120}deg, transparent, rgba(215,23,137,0.15), transparent)`,
                left: `${15 + i * 35}%`,
                top: '-10%',
                animationDelay: `${i * 7}s`,
                filter: 'blur(60px)',
              }}
            />
          ))}
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12 max-w-7xl mx-auto">
          {/* Premium typography header */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="text-center mb-16 lg:mb-24"
          >
            {/* Floating chips */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-8"
            >
              {['Historic Memorial', 'Freedom Struggle', 'Emotional Journey', 'AI Curated'].map((chip, i) => (
                <span
                  key={chip}
                  className="px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-pink-200/50 text-accent text-xs font-semibold uppercase tracking-wider spiritual-float shadow-lg shadow-pink-100/50"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6 text-accent text-reveal">
              History & Emotion
            </h2>
            <p className="text-xl md:text-2xl font-body font-light text-text-muted max-w-3xl mx-auto leading-relaxed">
              The wounds that shaped a nation, the courage that defined a people
            </p>
          </motion.div>

          {/* Bento-style layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Main Jallianwala Bagh Card - Large */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-8 spiritual-float"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden" style={{ boxShadow: '0 0 40px rgba(215,23,137,0.3), 0 0 80px rgba(215,23,137,0.2)' }}>
                {/* Shimmer overlay */}
                <div
                  className="absolute inset-0 z-10 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(215,23,137,0.2), transparent)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 3s ease-in-out infinite'
                  }}
                />

                <Image
                  src="/jallianwala-bagh.jpg"
                  alt="Jallianwala Bagh Memorial - Historic site in Amritsar"
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  loading="lazy"
                />

                {/* Pink gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-purple-100/10" />

                {/* Floating info overlay */}
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                      April 13, 1919
                    </span>
                    <span className="px-3 py-1 rounded-full bg-red-500/80 text-white text-xs font-bold uppercase tracking-wider">
                      Historic Memorial
                    </span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-display font-bold text-white drop-shadow-lg">
                    Jallianwala Bagh
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Info Cards - Side */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="lg:col-span-4 flex flex-col gap-6"
            >
              {/* The Event Card */}
              <div className="glass bg-white/40 backdrop-blur-xl rounded-3xl p-6 border border-white/60 spiritual-float" style={{ animationDelay: '0.5s', boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center text-xl shadow-lg shadow-red-200">
                    🕊️
                  </div>
                  <h4 className="text-xl font-display font-semibold text-text-secondary">
                    The Massacre
                  </h4>
                </div>
                <p className="font-body text-text-muted leading-relaxed text-sm">
                  On April 13, 1919, peaceful protesters gathered to demand justice. What followed was one of history&apos;s darkest moments.
                </p>
              </div>

              {/* The Impact Card */}
              <div className="glass bg-white/40 backdrop-blur-xl rounded-3xl p-6 border border-white/60 spiritual-float" style={{ animationDelay: '0.7s', boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-xl shadow-lg shadow-orange-200">
                    🔥
                  </div>
                  <h4 className="text-xl font-display font-semibold text-text-secondary">
                    The Impact
                  </h4>
                </div>
                <p className="font-body text-text-muted leading-relaxed text-sm">
                  The massacre ignited the flame of India&apos;s freedom struggle, uniting millions in the quest for independence.
                </p>
              </div>
            </motion.div>

            {/* Bottom wide info card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="lg:col-span-12 spiritual-float"
              style={{ animationDelay: '1s' }}
            >
              <div className="glass bg-gradient-to-r from-pink-50/60 via-white/40 to-purple-50/60 backdrop-blur-xl rounded-3xl p-8 border border-white/60" style={{ boxShadow: '0 20px 60px rgba(215,23,137,0.15)' }}>
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-1">
                    <h3 className="text-3xl font-display font-bold text-text-secondary mb-4">
                      A Place of Remembrance
                    </h3>
                    <p className="font-body text-text-muted leading-relaxed text-lg">
                      Today, Jallianwala Bagh stands as a solemn reminder of sacrifice and resilience. The bullet marks on the walls, the Martyrs&apos; Well, and the eternal flame speak of a nation&apos;s determination to never forget.
                    </p>
                  </div>
                  <div className="flex gap-4 flex-wrap justify-center">
                    {['Memorial', 'Bullet Marks', 'Martyrs Well'].map((chip) => (
                      <span
                        key={chip}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-accent to-purple-500 text-white text-sm font-semibold shadow-lg shadow-pink-200/50"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rotating Advantage Circle */}
      <section id="experience" data-scroll className="relative min-h-screen py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-bg via-purple-900/10 to-bg" />
        <div className="relative z-10 w-full px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 text-accent reveal-text">
              Why Movodream
            </h2>
            <p className="text-xl font-body font-light text-text-muted max-w-3xl mx-auto reveal-text">
              Scroll to explore our intelligent travel platform
            </p>
          </motion.div>

          <div ref={circleRef} className="relative flex items-center justify-center min-h-[600px] md:min-h-[700px]">
            {/* Pastel circular background */}
            <div className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full bg-gradient-to-br from-purple-200/20 via-pink-200/20 to-purple-300/20 blur-3xl" />

            {/* Rotating ring */}
            <motion.div
              style={{
                transform: `rotate(${circleRotation}deg)`,
              }}
              className="relative w-[400px] h-[400px] md:w-[600px] md:h-[600px]"
            >
              {/* Gradient ring */}
              <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-accent via-purple-500 to-accent opacity-30" />
              <div className="absolute inset-4 rounded-full border border-white/20" />

              {/* Orbiting icons */}
              {advantageFeatures.map((feature, index) => {
                const angle = (index * 360) / advantageFeatures.length;
                const isActive = index === activeFeature;
                return (
                  <motion.div
                    key={feature.title}
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `rotate(${angle + circleRotation}deg) translateY(-50%) translateX(${isActive ? 220 : 200}px)`,
                    }}
                    animate={{
                      scale: isActive ? 1.2 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    onClick={() => handleFeatureClick(index)}
                  >
                    <div
                      className={`
                        w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-2xl md:text-3xl
                        glass border-2 transition-all duration-300 cursor-pointer
                        ${isActive ? 'border-accent shadow-lg shadow-accent/50' : 'border-white/30 hover:border-white/50'}
                      `}
                      style={{
                        transform: `rotate(${-angle - circleRotation}deg)`,
                      }}
                    >
                      {feature.icon}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Center content */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                key={activeFeature}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-md px-6"
              >
                <div className="text-6xl mb-6">{advantageFeatures[activeFeature].icon}</div>
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-4 text-text-secondary">
                  {advantageFeatures[activeFeature].title}
                </h3>
                <p className="text-lg font-body text-text-muted leading-relaxed">
                  {advantageFeatures[activeFeature].description}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Feature Cards */}
      <section className="relative min-h-screen py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-bg via-purple-900/5 to-bg" />
        <div className="relative z-10 w-full px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 text-accent reveal-text">
              Platform Features
            </h2>
            <p className="text-xl font-body font-light text-text-muted max-w-3xl mx-auto reveal-text">
              Experience the future of travel with our intelligent platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {floatingFeatures.map((feature, index) => {
              const tilt = cardTilt[index] || { x: 0, y: 0 };
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative"
                  style={{
                    perspective: '1000px',
                  }}
                >
                  {/* Layered depth shadows */}
                  <div
                    className="absolute inset-0 rounded-3xl transition-all duration-300"
                    style={{
                      transform: `translateZ(-20px) translateX(${tilt.x * 2}px) translateY(${tilt.y * 2}px)`,
                      background: `linear-gradient(135deg, ${feature.color.split(' ')[0].replace('from-', '')}20, ${feature.color.split(' ')[1].replace('to-', '')}20)`,
                      filter: 'blur(40px)',
                      opacity: 0.4,
                    }}
                  />
                  <div
                    className="absolute inset-0 rounded-3xl transition-all duration-300"
                    style={{
                      transform: `translateZ(-10px) translateX(${tilt.x}px) translateY(${tilt.y}px)`,
                      background: `linear-gradient(135deg, ${feature.color.split(' ')[0].replace('from-', '')}30, ${feature.color.split(' ')[1].replace('to-', '')}30)`,
                      filter: 'blur(20px)',
                      opacity: 0.6,
                    }}
                  />

                  {/* Main card */}
                  <div
                    className="floating-card relative glass p-8 rounded-3xl border-2 border-white/50 shadow-2xl overflow-hidden transition-all duration-300"
                    style={{
                      transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(10px)`,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Gradient overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 hover:opacity-10 transition-opacity duration-500`}
                    />
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-6 shadow-lg`}
                      style={{
                        transform: 'translateZ(20px)',
                      }}
                    >
                      {feature.icon}
                    </div>
                    {/* Content */}
                    <h4
                      className="text-2xl font-display font-semibold mb-4 text-text-secondary"
                      style={{
                        transform: 'translateZ(15px)',
                      }}
                    >
                      {feature.title}
                    </h4>
                    <p
                      className="font-body text-text-muted leading-relaxed"
                      style={{
                        transform: 'translateZ(10px)',
                      }}
                    >
                      {feature.description}
                    </p>
                    {/* Glow effect on hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 hover:opacity-20 blur-3xl transition-opacity duration-500 -z-10`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Experience */}
      <section id="gallery" data-scroll className="relative min-h-screen py-20 overflow-hidden">
        {/* Dynamic gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-blue-900/20 dynamic-mesh" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(120,119,198,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(236,72,153,0.1),transparent_50%)]" />

        {/* Animated grain texture */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxmaWx0ZXIgaWQ9ImdyYWluIj4KICAgICAgPGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOCIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPgogICAgPC9maWx0ZXI+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNncmFpbikiIG9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4=')`,
          animation: 'breathing 8s ease-in-out infinite',
        }} />

        {/* Soft moving light rays */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[800px] h-[800px] light-ray pointer-events-none"
            style={{
              background: `conic-gradient(from ${i * 120}deg, transparent, rgba(255,255,255,0.1), transparent)`,
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
              animationDelay: `${i * 5}s`,
            }}
          />
        ))}

        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 rounded-full bg-white/30 pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          />
        ))}

        <div className="relative z-10 w-full px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 text-accent reveal-text">
              Visual Journey
            </h2>
            <p className="text-xl font-body font-light text-text-muted max-w-3xl mx-auto reveal-text">
              A cinematic exploration of Amritsar&apos;s soul through immersive storytelling
            </p>
          </motion.div>

          {/* Masonry layout with overlapping cards */}
          <div className="relative max-w-7xl mx-auto">
            {/* Large hero card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative aspect-[21/9] rounded-3xl overflow-hidden mb-8 breathing"
              style={{
                perspective: '1000px',
              }}
            >
              <div
                className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl opacity-50"
              />
              <Image
                src="/gallery-1.jpg"
                alt="Hero Gallery - Golden Temple at Dawn"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="floating flex gap-2 mb-4">
                  {['Featured', '4K', 'Cinematic'].map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">
                  Golden Temple at Dawn
                </h3>
                <p className="text-gray-200 font-body">
                  Experience the spiritual awakening in cinematic 4K quality
                </p>
              </div>
            </motion.div>

            {/* Masonry grid with overlapping cards */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {galleryImages.slice(1).map((src, i) => {
                const tilt = galleryCardTilt[i + 1] || { x: 0, y: 0, lightingX: 50, lightingY: 50 };
                const badges = ['HDR', 'AI', 'Pro', 'Live', 'Raw', 'Edit', 'Color', 'Tone', 'Grade'][i % 9];
                const colors = ['from-purple-500 to-pink-500', 'from-blue-500 to-cyan-500', 'from-green-500 to-emerald-500', 'from-yellow-500 to-orange-500', 'from-red-500 to-rose-500', 'from-indigo-500 to-purple-500', 'from-teal-500 to-cyan-500', 'from-amber-500 to-orange-500', 'from-pink-500 to-rose-500'][i % 9];
                const heights = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/3]'][i % 9];
                return (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className={`relative ${heights} break-inside-avoid mb-6 floating`}
                    style={{
                      perspective: '1000px',
                      animationDelay: `${i * 0.5}s`,
                    }}
                  >
                    {/* Layered depth shadows */}
                    <div
                      className="absolute inset-0 rounded-3xl transition-all duration-300"
                      style={{
                        transform: `translateZ(-20px) translateX(${tilt.x * 2}px) translateY(${tilt.y * 2}px)`,
                        background: `linear-gradient(135deg, ${colors.split(' ')[0].replace('from-', '')}20, ${colors.split(' ')[1].replace('to-', '')}20)`,
                        filter: 'blur(40px)',
                        opacity: 0.4,
                      }}
                    />
                    <div
                      className="absolute inset-0 rounded-3xl transition-all duration-300"
                      style={{
                        transform: `translateZ(-10px) translateX(${tilt.x}px) translateY(${tilt.y}px)`,
                        background: `linear-gradient(135deg, ${colors.split(' ')[0].replace('from-', '')}30, ${colors.split(' ')[1].replace('to-', '')}30)`,
                        filter: 'blur(20px)',
                        opacity: 0.6,
                      }}
                    />

                    {/* Main card */}
                    <div
                      className="gallery-card relative glass rounded-3xl border-2 border-white/50 shadow-2xl overflow-hidden cursor-pointer transition-all duration-300 w-full h-full hover:scale-105"
                      style={{
                        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(10px)`,
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      {/* Gradient glow lighting */}
                      <div
                        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at ${tilt.lightingX}% ${tilt.lightingY}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
                        }}
                      />

                      {/* Animated gradient overlay */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${colors} opacity-0 hover:opacity-20 transition-opacity duration-700 animate-gradient pointer-events-none`}
                      />

                      {/* Image */}
                      <Image
                        src={src}
                        alt={`Gallery Image ${i + 2} - Amritsar cinematic view`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700"
                        loading="lazy"
                      />

                      {/* Gradient overlay */}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      />

                      {/* Floating info chip */}
                      <div
                        className={`absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r ${colors} text-white text-xs font-bold uppercase tracking-wider shadow-lg transform hover:scale-110 transition-transform`}
                      >
                        {badges}
                      </div>

                      {/* Content overlay */}
                      <div
                        className="absolute bottom-0 left-0 right-0 p-6 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      >
                        <h4 className="text-white font-display font-semibold text-lg mb-2">
                          Amritsar {i + 2}
                        </h4>
                        <p className="text-gray-200 text-sm font-body">
                          Captured in premium quality
                        </p>
                      </div>

                      {/* Glow effect */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${colors} opacity-0 hover:opacity-30 blur-3xl transition-opacity duration-500 -z-10 pointer-events-none`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative min-h-screen flex items-center justify-center py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-card-bg/30 to-bg" />
        <div className="relative z-10 text-center w-full px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-12"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 text-accent reveal-text">
              Your Journey Awaits
            </h2>
            <p className="text-xl font-body font-light text-text-muted mb-12 reveal-text">
              Step into the heart of Punjab. Experience Amritsar like never before.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Start your journey - Begin the cinematic experience"
              className="px-12 py-6 bg-accent text-white font-semibold text-xl rounded-full glow-hover transition-all duration-300 flex items-center gap-3"
            >
              <Play size={24} className="mr-2" />
              Start Your Journey
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Experience Amritsar - Explore all features"
              className="px-12 py-6 border-2 border-accent text-accent font-semibold text-xl rounded-full hover:bg-accent/10 transition-all duration-300 flex items-center gap-3"
            >
              Experience Amritsar
              <ArrowRight size={24} className="ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <footer className="relative border-t border-text-light/20 bg-card-bg/50 py-12">
        <div className="flex w-full flex-col gap-8 px-6 text-text-secondary md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-3xl border border-text-light/30 bg-text-primary/5 text-accent font-semibold tracking-[0.35em] uppercase">M</div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-text-muted">Movodream</p>
                <p className="font-medium text-text-secondary">A cinematic travel experience</p>
              </div>
            </div>
            <p className="max-w-md text-sm text-text-muted">
              movodream.com — Produced by Movodream. Built as a premium storytelling canvas for Amritsar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
            <a href="https://movodream.com" target="_blank" rel="noreferrer" className="hover:text-accent transition">movodream.com</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-accent transition">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-accent transition">Instagram</a>
          </div>
        </div>

        <div className="absolute right-6 bottom-6 z-50 rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-2xl shadow-black/30 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Link
              href="https://fabulousmedia.in/"
              target="_blank"
              className="block h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-yellow-400"
              aria-label="Fabulous Media"
            >
              <img
                src="/fabulousmedia.webp"
                alt="Fabulous Media"
                className="h-full w-full object-contain"
              />
            </Link>

            <Link
              href="https://gocommercially.com/"
              target="_blank"
              className="block h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-yellow-400"
              aria-label="Go Commercially"
            >
              <img
                src="/gocommercially.webp"
                alt="Go Commercially"
                className="h-full w-full object-contain"
              />
            </Link>
          </div>
        </div>

        <div className="w-full mt-10 px-6 text-xs text-text-light">
          &copy; {new Date().getFullYear()} Movodream. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
