import { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavigationProps {
  isDark?: boolean;
  isHome?: boolean;
}

export default function Navigation({ isDark = false }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const menuItems = [
    { label: 'Home', href: '/', cat: '' },
    { label: 'Profile', href: '/profile', cat: '' },
    { label: 'Selected Work', href: '/#selected-work', cat: '' },
    { label: 'Trésors de la nature sud', href: '/project/tresors', cat: 'Branding & Packaging' },
    { label: 'Jardine', href: '/project/jardine', cat: 'Branding & Logo' },
    { label: 'CAIAC', href: '/project/caiac', cat: 'Logo Design' },
    { label: 'Blink Café', href: '/project/blink', cat: 'Branding & Packaging' },
    { label: 'Fleuvia', href: '/project/fleuvia', cat: 'Branding & Logo' },
    { label: 'Dalina', href: '/project/dalina', cat: 'Packaging' },
    { label: 'Guides du Maroc', href: '/project/guides', cat: 'Editorial & Digital' },
  ];

  const textColor = isDark ? 'text-white' : 'text-[#2D3320]';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 px-6 md:px-10 py-6 flex justify-between items-center ${isHome ? 'mix-blend-difference' : ''}`}>
        <Link to="/" className={`${isHome ? 'text-white' : textColor} font-bold tracking-wider text-sm hover:opacity-70 transition-opacity`}>
          OLAYA SABRANE
        </Link>
        <div className="flex items-center gap-6">
          <Link 
            to="/profile" 
            className={`${isHome ? 'text-white' : textColor} font-mono text-xs tracking-widest hover:opacity-70 transition-opacity hidden md:block`}
          >
            PROFILE
          </Link>
          <button 
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className={`${isHome ? 'text-white' : textColor} font-mono text-xs tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity cursor-pointer`}
          >
            MENU
          </button>
        </div>
      </nav>

      {/* Full screen menu — z-[200] to sit above paper texture (z-50) and everything else */}
      <div
        className={`fixed inset-0 z-[200] bg-[#2D3320] flex flex-col justify-center items-center transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button 
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className="absolute top-6 right-8 text-white hover:text-[#A8B080] transition-colors cursor-pointer"
        >
          <X size={28} />
        </button>

        {/* Logo top-left inside menu */}
        <div className="absolute top-6 left-8 font-bold tracking-wider text-sm text-white/50">
          OLAYA SABRANE
        </div>

        <div className="flex flex-col gap-1 md:gap-2 text-center px-6 w-full max-w-lg">
          {menuItems.map((item, idx) => {
            const isSeparator = idx === 3; // separator before projects list
            return (
              <div key={item.href}>
                {isSeparator && (
                  <div className="w-12 h-px bg-white/20 mx-auto my-3 md:my-4" />
                )}
                <Link
                  to={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-center gap-3 py-1.5 md:py-2"
                  style={{
                    transitionDelay: menuOpen ? `${idx * 30}ms` : '0ms',
                  }}
                >
                  <span className={`font-bold transition-colors ${
                    item.cat 
                      ? 'text-base md:text-xl text-white/80 group-hover:text-[#A8B080]' 
                      : 'text-xl md:text-3xl text-white group-hover:text-[#A8B080]'
                  }`}>
                    {item.label}
                  </span>
                  {item.cat && (
                    <span className="font-mono text-[10px] text-white/30 tracking-widest hidden md:block">
                      {item.cat.toUpperCase()}
                    </span>
                  )}
                  <ArrowRight 
                    size={item.cat ? 14 : 18} 
                    className="text-[#A8B080] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
                  />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Footer inside menu */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-8 text-white/30 font-mono text-xs tracking-widest">
          <a href="mailto:oo.graphisme@gmail.com" className="hover:text-white/60 transition-colors">EMAIL</a>
          <a href="https://www.instagram.com/olaya.sabran" target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition-colors">INSTAGRAM</a>
          <a href="https://ma.linkedin.com/in/olaya-sabrane-b5b15a168" target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition-colors">LINKEDIN</a>
        </div>
      </div>
    </>
  );
}
