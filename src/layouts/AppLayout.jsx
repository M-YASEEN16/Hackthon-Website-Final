import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Navbar } from '../components/layout/Navbar';

export function AppLayout() {
  const contentRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Reset scroll and animate page entry
    window.scrollTo(0, 0);
    
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#F0EDE8]">
      <Navbar />
      <main className="page-container" ref={contentRef}>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
      
      <footer className="py-8 text-center text-gray-400 text-xs mt-auto">
        <p>&copy; 2026 HelpHub AI Community. Driven by intelligence, solved by people.</p>
      </footer>
    </div>
  );
}
