import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';

/**
 * LandingLayout — minimal layout for public landing page (no Navbar/App chrome)
 */
export default function LandingLayout() {
  const ref = useRef(null);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (ref.current) {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#F0EDE8]" ref={ref}>
      <Outlet />
    </div>
  );
}
