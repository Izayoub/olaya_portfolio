import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animation - CRISP
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      heroTl.fromTo('.hero-image', 
        { opacity: 0, x: '-6vw', scale: 0.97 },
        { opacity: 1, x: 0, scale: 1, duration: 0.45 }
      )
      .fromTo('.hero-headline span',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.04 },
        '-=0.25'
      )
      .fromTo('.hero-sub',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3 },
        '-=0.15'
      )
      .fromTo('.hero-cta',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3 },
        '-=0.2'
      );

      // Hero scroll exit animation - CRISP
      const heroScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.15,
          onLeaveBack: () => {
            gsap.set('.hero-image, .hero-headline span, .hero-sub, .hero-cta', { 
              opacity: 1, x: 0, y: 0 
            });
          }
        }
      });

      heroScrollTl
        .fromTo('.hero-image', 
          { x: 0, opacity: 1 },
          { x: '-45vw', opacity: 0, ease: 'power2.in' },
          0.6
        )
        .fromTo('.hero-headline',
          { x: 0, opacity: 1 },
          { x: '45vw', opacity: 0, ease: 'power2.in' },
          0.6
        )
        .fromTo('.hero-sub, .hero-cta',
          { y: 0, opacity: 1 },
          { y: '6vh', opacity: 0, ease: 'power2.in' },
          0.65
        );

      if (heroScrollTl.scrollTrigger) {
        triggersRef.current.push(heroScrollTl.scrollTrigger);
      }

      // Selected Work Section - CRISP
      const selectedWorkTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#selected-work',
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.15,
        }
      });

      selectedWorkTl
        .fromTo('.sw-title',
          { x: '-25vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo('.sw-project',
          { x: '25vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.01, ease: 'none' },
          0
        )
        .to('.sw-title',
          { x: '-12vw', opacity: 0, ease: 'power2.in' },
          0.6
        )
        .to('.sw-project',
          { x: '12vw', opacity: 0, stagger: 0.006, ease: 'power2.in' },
          0.6
        );

      if (selectedWorkTl.scrollTrigger) {
        triggersRef.current.push(selectedWorkTl.scrollTrigger);
      }

      // Project sections - CRISP
      const projectIds = ['tresors', 'jardine', 'caiac', 'blink', 'fleuvia'];
      
      projectIds.forEach((id) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: `#${id}`,
            start: 'top top',
            end: '+=110%',
            pin: true,
            scrub: 0.15,
          }
        });

        tl
          .fromTo(`#${id} .project-image`,
            { x: '-40vw', opacity: 0, scale: 0.97 },
            { x: 0, opacity: 1, scale: 1, ease: 'none' },
            0
          )
          .fromTo(`#${id} .project-text`,
            { x: '40vw', opacity: 0 },
            { x: 0, opacity: 1, ease: 'none' },
            0
          )
          .fromTo(`#${id} .olive-rule-line`,
            { scaleX: 0 },
            { scaleX: 1, ease: 'none' },
            0.05
          )
          .to(`#${id} .project-image`,
            { x: '-40vw', opacity: 0, ease: 'power2.in' },
            0.6
          )
          .to(`#${id} .project-text`,
            { x: '40vw', opacity: 0, ease: 'power2.in' },
            0.6
          );

        if (tl.scrollTrigger) {
          triggersRef.current.push(tl.scrollTrigger);
        }
      });

      // More Projects section (lighter trigger)
      gsap.utils.toArray<HTMLElement>('.more-project-card').forEach((card) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
        
        gsap.fromTo(card.querySelector('.mp-image'),
          { x: -30, opacity: 0, scale: 0.98 },
          { 
            x: 0, 
            opacity: 1, 
            scale: 1, 
            duration: 0.5, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        gsap.fromTo(card.querySelector('.mp-text'),
          { x: 30, opacity: 0 },
          { 
            x: 0, 
            opacity: 1, 
            duration: 0.5, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

      // Contact section (lighter)
      gsap.fromTo('.contact-title',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo('.contact-col',
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, mainRef);

    // Global snap - CRISP
    const setupSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;

            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.08, max: 0.18 },
          delay: 0,
          ease: 'power3.inOut',
        }
      });
    };

    const snapTimeout = setTimeout(setupSnap, 150);

    return () => {
      clearTimeout(snapTimeout);
      triggersRef.current.forEach(st => st.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const projects = [
    { num: '01', name: 'Trésors de la nature sud', cat: 'Branding & Packaging', href: '/project/tresors', id: 'tresors' },
    { num: '02', name: 'Jardine', cat: 'Branding & Logo Design', href: '/project/jardine', id: 'jardine' },
    { num: '03', name: 'CAIAC', cat: 'Logo Design', href: '/project/caiac', id: 'caiac' },
    { num: '04', name: 'Blink Café', cat: 'Branding & Packaging', href: '/project/blink', id: 'blink' },
    { num: '05', name: 'Fleuvia', cat: 'Branding & Logo Design', href: '/project/fleuvia', id: 'fleuvia' },
    { num: '06', name: 'Dalina + Guides', cat: 'Packaging & Editorial', href: '/#more-projects', id: 'dalina' },
  ];

  return (
    <div ref={mainRef} className="relative">
      {/* Paper texture overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 paper-texture opacity-40" />

      <Navigation isHome />

      {/* Section 1: Hero */}
      <section id="hero" className="section-pinned bg-[#F5F7ED] flex items-center z-10">
        <div className="w-full h-full flex flex-col md:flex-row items-center px-[6vw] py-[14vh]">
          <div className="hero-image image-card w-full md:w-[40vw] h-[45vh] md:h-[70vh] flex-shrink-0 mb-8 md:mb-0 rounded-lg">
            <img 
              src="/images/hero_image.jpeg" 
              alt="Olaya Sabrane"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="md:ml-[8vw] flex flex-col justify-center">
            <span className="label-mono text-[#5A6348] mb-4 md:mb-6 hidden md:block">OLAYA SABRANE</span>
            
            <h1 className="hero-headline text-[clamp(36px,4.5vw,68px)] font-black leading-[1.05] tracking-tight text-[#2D3320]">
              <span className="block">CREATIVE</span>
              <span className="block">DESIGNER</span>
              <span className="block">PORTFOLIO</span>
            </h1>
            
            <p className="hero-sub mt-6 md:mt-8 text-base md:text-lg text-[#5A6348] max-w-md">
              Senior Graphic Designer — Branding, Packaging, Digital
            </p>
            
            <Link 
              to="/profile"
              className="hero-cta cta-link mt-6 md:mt-8"
            >
              View profile
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Selected Work */}
      <section id="selected-work" className="section-pinned bg-[#F5F7ED] flex items-center z-20">
        <div className="w-full h-full flex flex-col md:flex-row px-[6vw] py-[14vh]">
          <div className="sw-title w-full md:w-[34vw] mb-6 md:mb-0">
            <h2 className="text-[clamp(30px,3.2vw,52px)] font-black text-[#2D3320] leading-tight">
              SELECTED<br />WORK
            </h2>
            <p className="mt-4 md:mt-6 text-[#5A6348] max-w-sm text-sm md:text-base">
              Six recent projects in branding, packaging, and visual identity.
            </p>
          </div>
          
          <div className="w-full md:w-[42vw] md:ml-auto">
            {projects.map((project) => (
              <Link
                key={project.num}
                to={project.href}
                className="sw-project w-full flex items-center justify-between py-3 md:py-4 border-b border-[rgba(96,107,62,0.12)] group hover:bg-[rgba(96,107,62,0.04)] transition-colors px-2 -mx-2 rounded"
              >
                <div className="flex items-center gap-4 md:gap-6">
                  <span className="font-mono text-xs text-[#5A6348]">{project.num}</span>
                  <span className="text-base md:text-lg font-semibold text-[#2D3320] group-hover:text-[#606B3E] transition-colors">
                    {project.name}
                  </span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="font-mono text-xs text-[#5A6348] hidden md:block">{project.cat}</span>
                  <ArrowRight size={14} className="text-[#5A6348] group-hover:translate-x-1.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Project Sections */}
      {projects.slice(0, 5).map((project) => (
        <section 
          key={project.id} 
          id={project.id} 
          className="section-pinned bg-[#F5F7ED] flex items-center"
          style={{ zIndex: 30 + parseInt(project.num) }}
        >
          <div className="w-full h-full flex flex-col md:flex-row px-[6vw] py-[12vh]">
            <div className="project-image image-card w-full md:w-[44vw] h-[40vh] md:h-[72vh] flex-shrink-0 mb-6 md:mb-0 rounded-lg overflow-hidden">
              <img 
                src={`/images/${project.id === 'tresors' ? 'tresors_packaging' : project.id === 'jardine' ? 'jardine_packaging' : project.id === 'caiac' ? 'caiac_2' : project.id === 'blink' ? 'blink_3' : 'fleuvia_4'}.jpeg`}
                alt={project.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <div className="project-text md:ml-[6vw] flex flex-col justify-center max-w-md">
              <span className="label-mono text-[#606B3E]">{project.cat.toUpperCase()}</span>
              <div className="olive-rule-line h-[2px] bg-[#606B3E] w-10 mt-2 origin-left" />
              <h2 className="text-[clamp(24px,2.8vw,44px)] font-black text-[#2D3320] mt-4 md:mt-6 leading-tight">
                {project.name}
              </h2>
              <p className="mt-4 text-[#5A6348] leading-relaxed text-sm md:text-base">
                {project.id === 'tresors' && "A warm, premium skincare identity built around natural ingredients and tactile packaging."}
                {project.id === 'jardine' && "Minimal, botanical identity for an Algerian skincare brand—soft tones, clear hierarchy."}
                {project.id === 'caiac' && "Identity for an African innovation center—geometric clarity, strong symbol, credible typography."}
                {project.id === 'blink' && "High-contrast identity and packaging system for a Saudi café—fast, friendly, unmistakable."}
                {project.id === 'fleuvia' && "Packaging family for Moroccan cakes—color-coded flavors, premium finish, shelf presence."}
              </p>
              <Link to={`/project/${project.id}`} className="cta-link mt-6 md:mt-8">
                See the case study
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* Section 8: More Projects */}
      <section id="more-projects" className="bg-[#F5F7ED] py-[8vh] px-[6vw] relative" style={{ zIndex: 80 }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[clamp(28px,3.2vw,52px)] font-black text-[#2D3320] mb-3">
            More Projects
          </h2>
          <p className="text-[#5A6348] mb-10 md:mb-12 text-sm md:text-base">
            Packaging, editorial, and digital work.
          </p>
          
          <div className="more-project-card flex flex-col md:flex-row gap-6 md:gap-8 mb-12 md:mb-16">
            <div className="mp-image image-card w-full md:w-[55vw] h-[35vh] md:h-[58vh] rounded-lg overflow-hidden">
              <img 
                src="/images/dalina_packaging.jpeg" 
                alt="Dalina"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="mp-text flex flex-col justify-center max-w-sm">
              <span className="label-mono text-[#606B3E]">PACKAGING</span>
              <h3 className="text-2xl md:text-3xl font-black text-[#2D3320] mt-3">Dalina</h3>
              <p className="mt-3 text-[#5A6348] leading-relaxed text-sm md:text-base">
                Premium biscuit packaging with appetite-led photography and a refined color system.
              </p>
              <Link to="/project/dalina" className="cta-link mt-5 md:mt-6">
                View project
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          
          <div className="more-project-card flex flex-col md:flex-row gap-6 md:gap-8">
            <div className="mp-image image-card w-full md:w-[55vw] h-[35vh] md:h-[58vh] rounded-lg overflow-hidden">
              <img 
                src="/images/guides_editorial.jpg" 
                alt="Guides du Maroc"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="mp-text flex flex-col justify-center max-w-sm">
              <span className="label-mono text-[#606B3E]">EDITORIAL / DIGITAL</span>
              <h3 className="text-2xl md:text-3xl font-black text-[#2D3320] mt-3">Guides du Maroc</h3>
              <p className="mt-3 text-[#5A6348] leading-relaxed text-sm md:text-base">
                Printed tourist guides and a digital pocket guide for Marrakech—clear maps, honest recommendations.
              </p>
              <Link to="/project/guides" className="cta-link mt-5 md:mt-6">
                View project
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Contact */}
      <section id="contact" className="bg-[#2D3320] text-white py-[10vh] px-[6vw] relative" style={{ zIndex: 90 }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="contact-title text-[clamp(28px,3.5vw,56px)] font-black text-center mb-12 md:mb-16">
            Clarté, Cohérence, Impact.
          </h2>
          
          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-12 mb-12 md:mb-16">
            <div className="contact-col">
              <p className="text-lg md:text-xl text-[#A8B080] mb-5 md:mb-6">Let&apos;s build something precise.</p>
              <a 
                href="mailto:oo.graphisme@gmail.com" 
                className="flex items-center gap-3 text-white hover:text-[#A8B080] transition-colors mb-3 text-sm md:text-base"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                oo.graphisme@gmail.com
              </a>
              <a 
                href="tel:+212707354800" 
                className="flex items-center gap-3 text-white hover:text-[#A8B080] transition-colors text-sm md:text-base"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +212 707 354 800
              </a>
            </div>
            
            <div className="contact-col">
              <div className="flex items-center gap-3 text-[#A8B080] mb-5 md:mb-6 text-sm md:text-base">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Marrakech — Open to Montréal
              </div>
              <div className="flex gap-5 md:gap-6">
                <a href="https://www.instagram.com/olaya.sabran?igsh=bTRjbmdnenZsMXpx&utm_source=qr" className="text-white hover:text-[#A8B080] transition-colors">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="https://ma.linkedin.com/in/olaya-sabrane-b5b15a168" className="text-white hover:text-[#A8B080] transition-colors">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a 
                  href="https://www.behance.net/aaaeee1" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-[#A8B080] transition-colors"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.5 13.5h-3v2h3v-2zm0-3.5h-3v2h3v-2zm3.5 3.5h-2v2h2v-2z"/>
                    <path d="M22 7h-7V5h7v2zM7.167 4H1v16h6.5c2.5 0 4.5-1.5 4.5-4 0-1.6-.8-2.8-2-3.4.8-.6 1.3-1.6 1.3-2.7C11.3 5.4 9.5 4 7.167 4zM3.5 6.5h3.3c1 0 1.7.6 1.7 1.6s-.7 1.7-1.7 1.7H3.5V6.5zm3.8 9H3.5v-3.5h3.8c1.1 0 1.9.7 1.9 1.75S8.4 15.5 7.3 15.5zM20.5 14h-5c.2 1.5 1.2 2 2.3 2 .8 0 1.4-.3 1.8-.9h2.7c-.7 2-2.3 3-4.5 3-3 0-5-1.8-5-5s2-5.1 5-5.1c3.1 0 5 2.2 4.7 6zm-2.7-2.5c-.1-1.2-.9-1.9-2-1.9-1.1 0-1.9.7-2.1 1.9h4.1z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs md:text-sm text-[#A8B080]">© Olaya Sabrane</p>
            <Link 
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-xs md:text-sm text-[#A8B080] hover:text-white transition-colors"
            >
              Back to top
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
