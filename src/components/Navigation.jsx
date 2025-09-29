import React, { useState, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Button from './Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(new Audio('/audio/loop.mp3'));

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.loop = true;
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    // Initial navbar animation
    gsap.fromTo('.navbar',
      {
        y: -100,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.5,
        ease: 'power2.out'
      }
    );
  });

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#features', label: 'Features' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' }
  ];

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className={`navbar fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-5 sm:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="font-zentry text-2xl md:text-3xl font-black text-white uppercase">
                Z<span className="text-yellow-300">e</span>ntry
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="nav-hover-btn"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button
                title={isPlaying ? "Pause" : "Play Now"}
                containerClass="bg-yellow-300 hover:bg-yellow-400 transition-colors duration-300"
                onClick={toggleAudio}
              />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-8 h-8 focus:outline-none"
            >
              <div className={`absolute w-6 h-0.5 bg-white transition-all duration-300 ${
                isOpen ? 'rotate-45 top-3.5' : 'top-2'
              }`}></div>
              <div className={`absolute w-6 h-0.5 bg-white transition-all duration-300 top-3.5 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}></div>
              <div className={`absolute w-6 h-0.5 bg-white transition-all duration-300 ${
                isOpen ? '-rotate-45 top-3.5' : 'top-5'
              }`}></div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-b border-white/10 transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          <div className="container mx-auto px-5 py-6">
            <div className="space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="block w-full text-left text-white hover:text-yellow-300 font-general text-sm uppercase tracking-wider transition-colors duration-300"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/10">
                <Button
                  title={isPlaying ? "Pause" : "Play Now"}
                  containerClass="w-full bg-yellow-300 hover:bg-yellow-400 transition-colors duration-300 justify-center"
                  onClick={toggleAudio}
                />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;