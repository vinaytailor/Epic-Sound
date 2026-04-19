import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  Mic, 
  Battery, 
  Zap, 
  Star, 
  ShoppingCart, 
  Bluetooth, 
  Music, 
  Volume2, 
  ChevronRight,
  Headphones,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Social Icon SVGs
const SocialIcons = {
  Instagram: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  ),
  Twitter: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
  ),
  Facebook: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
  Youtube: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.42 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.42-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
  )
};

// Assets
import heroImg from '../assets/images/hero.png';
import yellowImg from '../assets/images/yellow.png';
import redImg from '../assets/images/red.png';
import blackImg from '../assets/images/black.png';
import silverImg from '../assets/images/silver.png';
import blueImg from '../assets/images/blue.png';

const LandingPage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });

    const ctx = gsap.context(() => {
      // Parallax Content
      gsap.to('.parallax-content', {
        yPercent: -10,
        scrollTrigger: {
          trigger: '.parallax-content',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, containerRef);

    // Mouse Parallax for Hero
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to('.mouse-parallax', {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-[#f5ebe6] text-black font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex flex-col md:grid md:grid-cols-2 items-center px-6 lg:px-24 py-20 gap-12 overflow-hidden">
        {/* Glow Background (Subtle) */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f97316]/5 blur-[120px] rounded-full pointer-events-none" />
        
        {/* Left: Big Headphone Image */}
        <div className="relative flex justify-center items-center z-10 mouse-parallax" data-aos="zoom-in">
          <div className="absolute w-[300px] h-[300px] bg-white rounded-full shadow-2xl" />
          <img 
            src={heroImg} 
            alt="Premium Headphones" 
            className="w-full max-w-[500px] h-auto drop-shadow-2xl animate-float relative z-10"
          />
        </div>

        {/* Right: Content */}
        <div className="flex flex-col space-y-8 z-10" data-aos="fade-left">
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
            Award-Winning True <br />
            <span className="text-[#f97316]">Wireless</span> Headphones
          </h1>
          
          <div className="space-y-6">
            <FeatureLine icon={<Mic className="text-[#f97316]" size={20} />} text="Voice Assistant Support" />
            <FeatureLine icon={<Zap className="text-[#f97316]" size={20} />} text="Fast Charging Technology" />
            <FeatureLine icon={<Battery className="text-[#f97316]" size={20} />} text="1500mah Battery Life" />
          </div>

          <button className="w-fit bg-[#f97316] hover:bg-[#ea580c] text-white px-10 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-[#f97316]/20 flex items-center gap-2 group">
            Shop Now <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* 2. HOT PRODUCTS SECTION */}
      <section className="py-24 px-6 lg:px-24">
        <div className="flex justify-between items-end mb-16" data-aos="fade-up">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              The Market Provides <br />
              Hot <span className="text-[#f97316]">Products</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProductCard img={yellowImg} title="Unique Headphone" price="20.50" rating={5} />
          <ProductCard img={redImg} title="Colored Headphones" price="36.50" rating={5} />
          <ProductCard img={blackImg} title="Modern Headphone" price="24.00" rating={5} />
        </div>
      </section>

      {/* 3. FEATURES PRODUCT SECTION (REDESIGNED) */}
      <section className="py-24 px-6 lg:px-24 bg-[#f5ebe6]">
        <h2 className="text-4xl lg:text-5xl font-bold mb-16" data-aos="fade-in">
          Features Of <br />
          <span className="text-[#f97316]">Product</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* BIG CARD (01) */}
          <div 
            className="bg-white rounded-[3rem] p-8 md:p-12 relative overflow-hidden group min-h-[500px] flex flex-col md:flex-row items-center justify-between shadow-sm hover:shadow-2xl transition-all duration-500"
            data-aos="fade-right"
          >
            {/* Faded Background Number */}
            <span className="absolute -top-10 -left-6 text-[250px] font-black text-gray-100/60 pointer-events-none select-none z-0">
              01
            </span>

            <div className="z-10 relative flex-1 text-center md:text-left mb-8 md:mb-0">
              <h3 className="text-3xl md:text-4xl font-black mb-4 leading-tight">Perfect Sound <br /> Quality</h3>
              <p className="text-gray-500 max-w-xs mb-8">
                Experience crystal clear audio with our proprietary acoustic engine and spatial audio technology.
              </p>
              <button className="bg-[#f97316] text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 group/btn w-fit mx-auto md:mx-0">
                Learn More <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="relative z-10 w-full md:w-1/2 flex justify-center md:justify-end -mr-12 md:-mr-20">
              <img 
                src={heroImg} 
                alt="Feature 1" 
                className="w-4/5 md:w-full h-auto drop-shadow-3xl transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6 will-change-transform" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* SMALL CARD (02) */}
            <div 
              className="bg-white rounded-[3rem] p-8 relative overflow-hidden group flex flex-row items-center justify-between shadow-sm hover:shadow-xl transition-all duration-500"
              data-aos="fade-left"
            >
              <span className="absolute -top-6 -right-6 text-[120px] font-black text-gray-100/60 pointer-events-none select-none">02</span>
              <div className="z-10 flex-1">
                <h3 className="text-2xl font-black mb-4">Awesome <br /> Microphone</h3>
                <button className="text-[#f97316] font-bold flex items-center gap-1 group/link">
                  Learn More <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="w-1/3 z-10">
                <img src={silverImg} alt="Microphone" className="w-full h-auto drop-shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500" />
              </div>
            </div>

            {/* SMALL CARD (03) */}
            <div 
              className="bg-white rounded-[3rem] p-8 relative overflow-hidden group flex flex-row items-center justify-between shadow-sm hover:shadow-xl transition-all duration-500"
              data-aos="fade-left"
              data-aos-delay="200"
            >
               <span className="absolute -bottom-6 -left-6 text-[120px] font-black text-gray-100/60 pointer-events-none select-none">03</span>
               <div className="z-10 flex-1">
                <h3 className="text-2xl font-black mb-4">Easy To Control <br /> Bluetooth</h3>
                <button className="text-[#f97316] font-bold flex items-center gap-1 group/link">
                  Learn More <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="w-1/3 z-10">
                <img src={blueImg} alt="Bluetooth" className="w-full h-auto drop-shadow-xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROMO SECTION */}
      <section className="py-24 px-6 lg:px-24">
        <div className="relative rounded-[3rem] bg-gradient-to-r from-[#f97316] to-[#f43f5e] p-12 lg:p-20 overflow-hidden flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-12" data-aos="fade-up">
          <div className="relative z-10 flex flex-col space-y-6 max-w-xl text-white">
            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              Musical Sound, <br /> Stylish Quality
            </h2>
            <button className="w-fit bg-white text-[#f97316] px-10 py-4 rounded-full font-bold transition-all hover:scale-105 mx-auto md:mx-0">
              Explore More
            </button>
          </div>
          <div className="relative z-10">
            <img src={heroImg} alt="Promo" className="w-72 md:w-96 h-auto drop-shadow-2xl animate-float" />
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="py-20 px-6 lg:px-24 border-t border-gray-200 bg-white">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="space-y-6 max-w-sm">
            <h2 className="text-3xl font-bold tracking-tighter flex items-center gap-2 text-black">
              Epic<span className="text-[#f97316]">-Sound</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Design for the future of sound. We bring award-winning wireless technology to your ears.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full md:w-auto">
            <FooterLinkGroup title="Menu" links={['Home', 'Features', 'About Us', 'Product']} />
          </div>
          
          <div className="flex gap-4">
            <SocialIcon icon={<SocialIcons.Instagram />} />
            <SocialIcon icon={<SocialIcons.Twitter />} />
            <SocialIcon icon={<SocialIcons.Facebook />} />
            <SocialIcon icon={<SocialIcons.Youtube />} />
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© 2026 Epic-Sound. All rights VINAY.</p>
        </div>
      </footer>
    </div>
  );
};

// --- Sub-components ---

const FeatureLine = ({ icon, text }) => (
  <div className="flex items-center gap-3">
    <div className="p-2 bg-white rounded-lg shadow-sm">{icon}</div>
    <span className="font-semibold text-gray-700">{text}</span>
  </div>
);

const ProductCard = ({ img, title, price, rating }) => (
  <div className="bg-white rounded-[2.5rem] p-8 group transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-black/5">
    <div className="relative aspect-square mb-6 flex justify-center items-center bg-[#f5ebe6] rounded-3xl overflow-hidden">
      <img 
        src={img} 
        alt={title} 
        className="w-3/4 h-auto transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" 
      />
    </div>
    <div className="space-y-4">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-xl">{title}</h3>
        <span className="text-[#f97316] font-black">${price}</span>
      </div>
      <div className="flex items-center gap-1">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={14} className="fill-[#f97316] text-[#f97316]" />
        ))}
      </div>
      <button className="w-full bg-black text-white hover:bg-[#f97316] py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2">
        <ShoppingCart size={18} /> Add to Cart
      </button>
    </div>
  </div>
);

const FooterLinkGroup = ({ title, links }) => (
  <div className="space-y-4">
    <h4 className="font-bold text-black uppercase text-xs tracking-widest">{title}</h4>
    <ul className="space-y-2">
      {links.map(link => (
        <li key={link}>
          <a href="#" className="text-gray-400 hover:text-[#f97316] transition text-sm">{link}</a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-[#f97316] hover:border-[#f97316] hover:text-white transition duration-300">
    {icon}
  </a>
);

export default LandingPage;