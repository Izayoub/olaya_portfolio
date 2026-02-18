import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Mail, Phone } from 'lucide-react';
import Navigation from '../components/Navigation';

gsap.registerPlugin(ScrollTrigger);

export default function Profile() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      // Entrance animations - CRISP
      gsap.fromTo('.profile-hero',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }
      );

      gsap.fromTo('.profile-section',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.3,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.profile-content',
            start: 'top 85%',
          }
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      period: 'Février 2020 – Aujourd\'hui',
      title: 'Responsable Design Graphique',
      company: 'BIGOR (Marrakech-Maroc)',
      tasks: [
        'Supervision de 5 designers et coordination des projets créatifs',
        'Conception de packagings, identité produit et supports marketing',
        'Élaboration et développement de concepts créatifs alignés sur les objectifs marketing',
        'Plus de 120 produits développés et gammes visuelles harmonisées',
        'Gestion des réseaux sociaux et création de contenu visuel pour le digital',
      ],
    },
    {
      period: 'Mars 2019 – Janvier 2020',
      title: 'Créative Designer',
      company: 'NATUS (Marrakech-Maroc)',
      tasks: [
        'Création d\'identités visuelles et supports print & digital',
        'Déclinaison graphique cohérente selon stratégie de marque',
        'Gestion des réseaux sociaux et création de contenu visuel pour le digital',
      ],
    },
    {
      period: 'Mai 2018 – Février 2019',
      title: 'Graphiste',
      company: 'LANDING CREATION (Casablanca-Maroc)',
      tasks: [
        'Création de supports imprimés et numériques',
        'Contribution à la cohérence visuelle des marques',
      ],
    },
  ];

  const skills = [
    'Branding & Identité visuelle',
    'Conception de packaging',
    'Direction artistique & ligne graphique',
    'Design imprimé & digital',
    'Création de contenu social media',
    'Gestion de projets créatifs & supervision d\'équipe',
  ];

  const software = [
    { name: 'Adobe Illustrator', level: 95 },
    { name: 'Photoshop', level: 95 },
    { name: 'InDesign', level: 90 },
    { name: 'After Effects', level: 85 },
  ];

  const languages = [
    { name: 'Français', level: 'Courant' },
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Professionnel' },
    { name: 'Espagnol', level: 'Avancé' },
  ];

  const education = [
    { title: 'TCF - Niveau C1', school: '' },
    { title: 'Diplôme en Design Graphique', school: 'Institut ISGI, Marrakech' },
    { title: 'Baccalauréat Arts Appliqués', school: 'Essaouira' },
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F5F7ED]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="profile-hero pt-28 pb-12 px-6 md:px-12 bg-gradient-to-br from-[#606B3E] to-[#4A5432]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-xl flex-shrink-0">
            <img 
              src="/images/hero_image.jpeg" 
              alt="Olaya Sabrane"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-black text-white mb-2">
              OLAYA SABRANE
            </h1>
            <p className="text-xl md:text-2xl text-[#E0E6CC] mb-4">
              Senior Graphic Designer
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-white/70 text-sm">
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                Marrakech — Open to Montréal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <div className="profile-content max-w-6xl mx-auto px-6 md:px-12 py-12">
        
        {/* About */}
        <section className="profile-section mb-16">
          <h2 className="text-2xl md:text-3xl font-black text-[#2D3320] mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-[#606B3E] rounded-full"></span>
            Profil Professionnel
          </h2>
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#606B3E]/10">
            <p className="text-[#5A6348] leading-relaxed text-base md:text-lg">
              Graphiste senior avec plus de 7 ans d&apos;expérience à concevoir des identités visuelles fortes, 
              des packagings impactants et des univers de marque cohérents. En tant que Responsable Design, 
              je pilote des projets créatifs de A à Z et collabore avec des équipes multidisciplinaires pour 
              transformer des idées en expériences visuelles mémorables.
            </p>
            <p className="text-[#5A6348] leading-relaxed mt-4 text-base md:text-lg">
              À l&apos;aise dans des environnements dynamiques et orientés concept, je développe également du 
              contenu engageant pour les réseaux sociaux et accompagne, en freelance, des marques et agences 
              dans la création d&apos;images distinctives.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Clarté', 'Cohérence', 'Impact'].map((word) => (
                <span 
                  key={word}
                  className="px-4 py-2 bg-[#606B3E]/10 text-[#606B3E] rounded-full text-sm font-medium"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="profile-section mb-16">
          <h2 className="text-2xl md:text-3xl font-black text-[#2D3320] mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-[#606B3E] rounded-full"></span>
            Expérience Professionnelle
          </h2>
          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#606B3E]/10 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#2D3320]">{exp.title}</h3>
                    <p className="text-[#606B3E] font-medium">{exp.company}</p>
                  </div>
                  <span className="label-mono text-[#5A6348] mt-2 md:mt-0">{exp.period}</span>
                </div>
                <ul className="space-y-2">
                  {exp.tasks.map((task, tidx) => (
                    <li key={tidx} className="text-[#5A6348] text-sm md:text-base flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#606B3E] rounded-full mt-2 flex-shrink-0"></span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          {/* Skills */}
          <section className="profile-section">
            <h2 className="text-2xl font-black text-[#2D3320] mb-6 flex items-center gap-3">
              <span className="w-6 h-1 bg-[#606B3E] rounded-full"></span>
              Compétences
            </h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#606B3E]/10">
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-2 bg-[#F5F7ED] text-[#2D3320] rounded-lg text-sm font-medium border border-[#606B3E]/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Software */}
          <section className="profile-section">
            <h2 className="text-2xl font-black text-[#2D3320] mb-6 flex items-center gap-3">
              <span className="w-6 h-1 bg-[#606B3E] rounded-full"></span>
              Logiciels
            </h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#606B3E]/10">
              <div className="space-y-4">
                {software.map((sw, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-[#2D3320]">{sw.name}</span>
                      <span className="text-sm text-[#5A6348]">{sw.level}%</span>
                    </div>
                    <div className="h-2 bg-[#E0E6CC] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#606B3E] rounded-full transition-all duration-1000"
                        style={{ width: `${sw.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Languages & Education */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          {/* Languages */}
          <section className="profile-section">
            <h2 className="text-2xl font-black text-[#2D3320] mb-6 flex items-center gap-3">
              <span className="w-6 h-1 bg-[#606B3E] rounded-full"></span>
              Langues
            </h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#606B3E]/10">
              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang, idx) => (
                  <div key={idx} className="text-center p-4 bg-[#F5F7ED] rounded-xl">
                    <p className="font-bold text-[#2D3320]">{lang.name}</p>
                    <p className="text-sm text-[#5A6348]">{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="profile-section">
            <h2 className="text-2xl font-black text-[#2D3320] mb-6 flex items-center gap-3">
              <span className="w-6 h-1 bg-[#606B3E] rounded-full"></span>
              Formation
            </h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#606B3E]/10">
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#606B3E] rounded-full mt-2 flex-shrink-0"></span>
                    <div>
                      <p className="font-medium text-[#2D3320]">{edu.title}</p>
                      {edu.school && (
                        <p className="text-sm text-[#5A6348]">{edu.school}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Contact CTA */}
        <section className="profile-section">
          <div className="bg-gradient-to-br from-[#606B3E] to-[#4A5432] rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
              Travaillons ensemble
            </h2>
            <p className="text-[#E0E6CC] mb-8 max-w-md mx-auto">
              Vous avez un projet en tête ? Discutons de la façon dont je peux vous aider à créer une identité visuelle impactante.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:oo.graphisme@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#606B3E] rounded-full font-medium hover:bg-[#E0E6CC] transition-colors"
              >
                <Mail size={18} />
                Me contacter
              </a>
              <a 
                href="tel:+212707354800"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors"
              >
                <Phone size={18} />
                +212 707 354 800
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#2D3320] text-white py-8 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#A8B080]">© 2026 Olaya Sabrane. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/olaya.sabran?igsh=bTRjbmdnenZsMXpx&utm_source=qr" className="text-[#A8B080] hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="https://ma.linkedin.com/in/olaya-sabrane-b5b15a168" className="text-[#A8B080] hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a 
              href="https://www.behance.net/aaaeee1" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#A8B080] hover:text-white transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.5 13.5h-3v2h3v-2zm0-3.5h-3v2h3v-2zm3.5 3.5h-2v2h2v-2z"/>
                <path d="M22 7h-7V5h7v2zM7.167 4H1v16h6.5c2.5 0 4.5-1.5 4.5-4 0-1.6-.8-2.8-2-3.4.8-.6 1.3-1.6 1.3-2.7C11.3 5.4 9.5 4 7.167 4zM3.5 6.5h3.3c1 0 1.7.6 1.7 1.6s-.7 1.7-1.7 1.7H3.5V6.5zm3.8 9H3.5v-3.5h3.8c1.1 0 1.9.7 1.9 1.75S8.4 15.5 7.3 15.5zM20.5 14h-5c.2 1.5 1.2 2 2.3 2 .8 0 1.4-.3 1.8-.9h2.7c-.7 2-2.3 3-4.5 3-3 0-5-1.8-5-5s2-5.1 5-5.1c3.1 0 5 2.2 4.7 6zm-2.7-2.5c-.1-1.2-.9-1.9-2-1.9-1.1 0-1.9.7-2.1 1.9h4.1z"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
