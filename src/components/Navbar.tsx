"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ScanLine, BarChart2, Info, Satellite, ChevronUp, ChevronDown, Waves } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { name: 'Colorization', path: '/new-analysis', icon: ScanLine },
    { name: 'Flood Analysis', path: '/dashboard', icon: Waves },
    { name: 'Metrics', path: '/results', icon: BarChart2 },
    { name: 'About', path: '/about', icon: Info },
  ];

  const isOtherPage = pathname !== '/';

  // Automatically uncollapse when returning to home
  useEffect(() => {
    if (!isOtherPage) setIsCollapsed(false);
  }, [isOtherPage]);

  if (isCollapsed && isOtherPage) {
    return (
      <button 
        onClick={() => setIsCollapsed(false)}
        className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-14 h-14 flex items-center justify-center bg-[#1C1C1C] rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-[var(--color-brand-accent)] hover:bg-[#2A2A2A] hover:scale-105 transition-all duration-300 group"
        title="Show Navbar"
      >
        <Satellite className="w-5 h-5 absolute group-hover:opacity-0 transition-opacity" />
        <ChevronDown className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>
    );
  }

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between w-11/12 max-w-5xl px-6 py-2 bg-[#1C1C1C] rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300">
      
      <Link href="/" className="flex items-center gap-2 group mr-8">
        <Satellite className="w-6 h-6 text-[var(--color-brand-accent)] group-hover:rotate-12 transition-transform" />
        <span className="font-heading font-bold text-lg tracking-wider text-white hidden sm:block">
          वर्ण
        </span>
      </Link>

      <div className="flex items-center gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <div 
              key={item.path} 
              className="relative flex items-center justify-center group"
              onMouseEnter={() => setHovered(item.name)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Tooltip */}
              <div 
                className={`absolute -bottom-14 px-3 py-1.5 bg-[#E0E0E0] text-[#1C1C1C] text-xs font-semibold rounded-lg whitespace-nowrap transition-all duration-200 pointer-events-none md:hidden ${
                  hovered === item.name ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
              >
                {item.name}
                {/* Tooltip Arrow */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#E0E0E0] rotate-45"></div>
              </div>

              <Link
                href={item.path}
                className={`flex items-center justify-center gap-2 transition-all duration-300 ease-out ${
                  isActive 
                    ? 'h-12 px-4 bg-[var(--color-brand-accent)] rounded-full text-[#1C1C1C]' 
                    : 'h-12 px-3 bg-[#2A2A2A] hover:bg-[#333333] rounded-full text-[#888888] hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-xs font-semibold whitespace-nowrap hidden md:inline ${isActive ? 'inline' : ''}`}>
                  {item.name}
                </span>
              </Link>
            </div>
          );
        })}

        {isOtherPage && (
          <>
            <div className="w-px h-8 bg-[#333333] mx-1"></div>
            <div 
              className="relative flex items-center justify-center group"
              onMouseEnter={() => setHovered('Hide Navbar')}
              onMouseLeave={() => setHovered(null)}
            >
              <div 
                className={`absolute -bottom-14 px-3 py-1.5 bg-[#E0E0E0] text-[#1C1C1C] text-xs font-semibold rounded-lg whitespace-nowrap transition-all duration-200 pointer-events-none ${
                  hovered === 'Hide Navbar' ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
              >
                Hide Navbar
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#E0E0E0] rotate-45"></div>
              </div>
              <button
                onClick={() => setIsCollapsed(true)}
                className="w-12 h-12 flex items-center justify-center bg-[#2A2A2A] hover:bg-[#333333] rounded-full text-[#888888] hover:text-white transition-all duration-300"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
