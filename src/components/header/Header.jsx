"use client";
import { useEffect, useState } from "react";
import MoblieNavigation from "./MoblieNavigation";
import DesktopNavigation from "./DesktopNavigation";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full bg-white z-30 border-b border-[#E9EAF0] ${scrolled ? "header-slide-in shadow-md" : ""}`}
    >
      <MoblieNavigation />
      <DesktopNavigation />
    </div>
  );
};

export default Header;
