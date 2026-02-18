import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, MapPin, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Navigation from '../components/Navigation';

gsap.registerPlugin(ScrollTrigger);

interface ProjectData {
  id: string;
  title: string;
  category: string;
  location: string;
  mandat: string;
  intervention: string;
  resultat: string;
  colors: { hex: string; name: string }[];
  logoImage: string[];
  mainImage: string;
  brandingImages: string[];
}

const projectsData: Record<string, ProjectData> = {
  tresors: {
    id: 'tresors',
    title: 'Trésors de la nature sud',
    category: 'Branding & Packaging Design',
    location: 'Marque de skincare basée au Maroc',
    mandat: 'créer une identité de marque distinctive pour une gamme de soins skincare et huiles corporelles naturelles.',
    intervention: 'conception du logo et développement de l\'univers visuel : couleurs, typographies et lignes graphiques, pour un branding cohérent et premium.',
    resultat: 'une identité élégante et harmonieuse, reflétant la naturalité et le luxe accessible, prête à être déployée sur packaging et supports marketing.',
    logoImage: ['/images/tresors_logo_1.jpeg', '/images/tresors_logo_2.jpeg'],
    colors: [
      { hex: '#9C6E46', name: 'Terracotta' },
      { hex: '#D5C09F', name: 'Sand' },
      { hex: '#E79737', name: 'Amber' },
      { hex: '#80451D', name: 'Cocoa' },
    ],
    mainImage: '/images/tresors_product1.jpeg',
    brandingImages: ['/images/tresors_packaging.jpeg', '/images/tresors_branding.jpeg'],
  },
  jardine: {
    id: 'jardine',
    title: 'Jardine',
    category: 'Branding & Logo Design',
    location: 'Marque de skincare basée en Algérie',
    mandat: 'créer une identité de marque forte et distinctive pour une nouvelle marque de soins.',
    intervention: 'conception du logo et développement de l\'univers visuel (palette, typographies, lignes directrices graphiques).',
    resultat: 'une identité élégante et cohérente, reflétant la naturalité et le positionnement premium de la marque, prête à être déployée sur packaging et supports marketing.',
    logoImage: ['/images/jardine_logo.jpeg'],
    colors: [
      { hex: '#F7F2E9', name: 'Terracotta' },
      { hex: '#E0E6CC', name: 'Sand' },
      { hex: '#606B3E', name: 'Amber' },

    ],
    mainImage: '/images/jardine_packaging.jpeg',
    brandingImages: ['/images/jardine_1.jpeg', '/images/jardine_2.jpeg', '/images/jardine_3.jpeg'],
  },
  caiac: {
    id: 'caiac',
    title: 'CAIAC',
    category: 'Logo Design',
    location: 'Centre basé au Maroc',
    mandat: 'créer une identité visuelle distinctive pour le centre africain d\'innovation agroalimentaire et de cosmétique (CAIAC), reflétant son rôle dans l\'innovation agroalimentaire et cosmétique en Afrique.',
    intervention: 'création du logo et définition d\'une direction graphique cohérente, incluant la recherche conceptuelle, la symbolique des formes et des couleurs.',
    resultat: 'une identité visuelle forte et crédible, exprimant l\'innovation et le professionnalisme du centre, tout en offrant une base graphique solide et adaptable pour l\'ensemble de ses supports de communication.',
    logoImage: ['/images/caiac_logo.jpeg'],
    colors: [
      { hex: '#B33920', name: 'Terracotta' },
      { hex: '#EAA139', name: 'Gold' },
      { hex: '#92AC45', name: 'Olive' },
    
    ],
    mainImage: '/images/caiac_2.jpeg',
    brandingImages: ['/images/caiac_1.jpeg','/images/caiac_3.jpeg','/images/caiac_4.jpeg'],
  },
  blink: {
    id: 'blink',
    title: 'Blink Café',
    category: 'Branding & Packaging Design',
    location: 'Client basé en Arabie Saoudite',
    mandat: 'développer une identité visuelle complète pour un café proposant une offre diversifiée de boissons et produits gourmands.',
    intervention: 'conception du logo, création du système graphique et design des packagings (gobelets, boîtes, sacs).',
    resultat: 'mise en place d\'une image moderne, cohérente et adaptable, soutenant le positionnement premium de la marque et assurant une forte reconnaissance visuelle sur l\'ensemble des points de contact.',
    logoImage: ['/images/blink_logo.jpeg'],
    colors: [
      { hex: '#E52421', name: 'Red' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#000000', name: 'Black' },
      { hex: '#192D45', name: 'Navy' },
    ],
    mainImage: '/images/blink_branding.jpeg',
    brandingImages: ['/images/blink_1.jpeg','/images/blink_2.jpeg','/images/blink_3.jpeg','/images/blink_4.jpeg ','/images/blink_5.jpeg'],
  },
  fleuvia: {
    id: 'fleuvia',
    title: 'Fleuvia',
    category: 'Branding & Logo Design',
    location: 'Marque de biscuiterie basée au Maroc',
    mandat: 'créer un packaging attrayant pour une gamme de cakes génoise aux trois saveurs : fraise, vanille et cacao.',
    intervention: 'conception graphique du packaging avec univers visuel distinct pour chaque saveur : choix des couleurs, typographies et illustrations gourmandes pour valoriser l\'authenticité et le côté premium.',
    resultat: 'une gamme cohérente et élégante, mettant en valeur la gourmandise et la qualité des ingrédients, prête à séduire les consommateurs en rayon et sur les supports marketing.',
    logoImage: ['/images/fleuvia_logo.jpeg'],
    colors: [
      { hex: '#2C2E7B', name: 'Blueberry' },
      { hex: '#1B93D2', name: 'Sky' },
      { hex: '#E0E6CC', name: 'Vanilla' },
      { hex: '#606B3E', name: 'Pistachio' },
    ],
    mainImage: '/images/fleuvia_1.jpeg',
    brandingImages: ['/images/fleuvia_2.jpeg','/images/fleuvia_3.jpeg','/images/fleuvia_4.jpeg','/images/fleuvia_5.jpeg','/images/fleuvia_6.jpeg','/images/fleuvia_7.jpeg','/images/fleuvia_8.jpeg','/images/fleuvia_9.jpeg'],
  },
  dalina: {
    id: 'dalina',
    title: 'Dalina',
    category: 'Branding & Packaging Design',
    location: 'Marque de biscuiterie basée au Maroc',
    mandat: 'créer un packaging attractif pour la gamme maamoule (3 saveurs).',
    intervention: 'conception de packagings distincts pour chaque saveur. Développement de l\'univers visuel : palette de couleurs, typographies. Mise en avant du logo et des illustrations des biscuits pour stimuler l\'appétit.',
    resultat: 'une gamme cohérente et élégante, immédiatement identifiable en rayon. Packaging premium et gourmand, valorisant la naturalité et la qualité des ingrédients.',
    logoImage: ['/images/dalina_logo.jpeg'],
    colors: [
      { hex: '#A81A17', name: 'Cherry' },
      { hex: '#381210', name: 'Chocolate' },
      { hex: '#019839', name: 'Pistachio' },
      { hex: '#B49A54', name: 'Gold' },
    ],
    mainImage: '/images/dalina_packaging.jpeg',
    brandingImages: ['/images/dalina_1.jpeg','/images/dalina_2.jpeg','/images/dalina_3.jpeg'],
  },
  guides: {
    id: 'guides',
    title: 'Guides du Maroc',
    category: 'Editorial & Digital Design',
    location: 'Projet au Maroc',
    mandat: 'concevoir une collection de guides touristiques imprimés destinée aux voyageurs visitant le Maroc et un guide digital pratique pour Marrakech.',
    intervention: 'recherche, sélection et rédaction de contenus mettant en avant lieux incontournables, tourisme rural, expériences culturelles et aventures, ainsi que les services de guides et circuits d\'exploration.',
    resultat: 'des guides pratiques et inspirants permettant de découvrir le Maroc à travers des expériences authentiques adaptées à tous les profils de voyageurs. Un guide mobile intuitif et attractif.',
    logoImage: ['/images/guides_logo.jpeg', '/images/guides_logo2.jpeg'],
    colors: [
      { hex: '#C9A86A', name: 'Sand' },
      { hex: '#606B3E', name: 'Olive' },
      { hex: '#D45D32', name: 'Terracotta' },
      { hex: '#2D3320', name: 'Forest' },
    ],
    mainImage: '/images/guides_editorial.jpg',
    brandingImages: ['/images/guides_editorial.jpg'],
  },
};

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectsData[id] : null;
  const pageRef = useRef<HTMLDivElement>(null);

  // Lightbox state
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const openLightbox = useCallback((images: string[], index: number) => {
    setLightbox({ images, index });
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    document.body.style.overflow = '';
  }, []);

  const prevImage = useCallback(() => {
    setLightbox(prev => prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null);
  }, []);

  const nextImage = useCallback(() => {
    setLightbox(prev => prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, closeLightbox, prevImage, nextImage]);

  // Cleanup on unmount
  useEffect(() => {
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      // Entrance animations - CRISP
      gsap.fromTo('.pd-header',
        { y: -15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }
      );

      gsap.fromTo('.pd-left',
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.35, delay: 0.08, ease: 'power3.out' }
      );

      gsap.fromTo('.pd-right',
        { x: 20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.35, delay: 0.12, ease: 'power3.out' }
      );

      gsap.fromTo('.pd-color',
        { scale: 0.75, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.25, stagger: 0.04, delay: 0.2, ease: 'back.out(1.7)' }
      );

      gsap.fromTo('.pd-image',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.07, delay: 0.25, ease: 'power3.out' }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#2D3320] flex items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-3xl font-bold mb-4">Project not found</h1>
          <Link to="/" className="text-[#A8B080] hover:underline">Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-gradient-to-br from-[#2D3320] via-[#3A4228] to-[#2D3320]">
      <Navigation isDark />
      
      {/* Header */}
      <div className="pd-header pt-24 pb-6 px-6 md:px-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>
      </div>

      {/* Main Content */}
      <div className="px-6 md:px-12 pb-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Left Column - Project Info */}
          <div className="pd-left lg:w-[45%] text-white">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 leading-tight">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl text-[#A8B080] mb-4">
              {project.category}
            </p>
            <div className="flex items-center gap-2 text-white/60 mb-10">
              <MapPin size={16} />
              <span className="text-sm">{project.location}</span>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-[#A8B080] mb-2">Mandat :</h3>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  {project.mandat}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#A8B080] mb-2">Intervention :</h3>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  {project.intervention}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#A8B080] mb-2">Résultat :</h3>
                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                  {project.resultat}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Visuals */}
          <div className="pd-right lg:w-[55%]">
            {/* Logo Display */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <h3 className="label-mono text-[#A8B080] mb-4">Logo :</h3>
              <div className="flex gap-6 flex-wrap items-center">
                {project.logoImage.map((logo, idx) => (
                  <img
                    key={idx}
                    src={logo}
                    alt={`${project.title} logo ${idx + 1}`}
                    className="max-h-40 max-w-[500px] object-contain"
                  />
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6">
              <h3 className="label-mono text-[#A8B080] mb-4">Palette :</h3>
              <div className="flex gap-4 flex-wrap">
                {project.colors.map((color, idx) => (
                  <div key={idx} className="pd-color flex flex-col items-center gap-2">
                    <div 
                      className="color-swatch shadow-lg"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-xs text-white/50 font-mono">{color.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Branding Images Grid */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="label-mono text-[#A8B080] mb-4">Branding :</h3>
              <div className="branding-grid">
                {[...project.brandingImages, project.mainImage].map((img, idx, arr) => (
                  <div
                    key={idx}
                    className="pd-image rounded-xl overflow-hidden shadow-xl relative group cursor-zoom-in"
                    onClick={() => openLightbox(arr, idx)}
                  >
                    <img 
                      src={img} 
                      alt={`${project.title} branding ${idx + 1}`}
                      className="w-full h-48 md:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                        <ZoomIn size={28} className="text-white drop-shadow-lg" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Project */}
      <div className="px-6 md:px-12 py-12 border-t border-white/10">
        <div className="flex justify-between items-center">
          <Link 
            to="/" 
            className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            All projects
          </Link>
          <Link 
            to="/profile" 
            className="text-[#A8B080] hover:text-white transition-colors text-sm flex items-center gap-2"
          >
            View profile
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* ─── Lightbox ─── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center"
          style={{ animation: 'lightboxIn 0.25s ease-out forwards' }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
            onClick={closeLightbox}
          />

          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-10 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          {/* Image counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 font-mono text-xs text-white/50 tracking-widest">
            {lightbox.index + 1} / {lightbox.images.length}
          </div>

          {/* Prev button */}
          {lightbox.images.length > 1 && (
            <button
              onClick={prevImage}
              className="absolute left-4 md:left-8 z-10 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Main image */}
          <div className="relative z-10 max-w-[90vw] max-h-[85vh] flex items-center justify-center">
            <img
              key={lightbox.index}
              src={lightbox.images[lightbox.index]}
              alt={`Image ${lightbox.index + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
              style={{ animation: 'imageSlideIn 0.2s ease-out forwards' }}
            />
          </div>

          {/* Next button */}
          {lightbox.images.length > 1 && (
            <button
              onClick={nextImage}
              className="absolute right-4 md:right-8 z-10 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Thumbnail strip */}
          {lightbox.images.length > 1 && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex gap-2 max-w-[90vw] overflow-x-auto pb-1">
              {lightbox.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setLightbox(prev => prev ? { ...prev, index: idx } : null)}
                  className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                    idx === lightbox.index ? 'border-white scale-110' : 'border-white/20 opacity-50 hover:opacity-80'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
