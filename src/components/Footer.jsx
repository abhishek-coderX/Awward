import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Footer = () => {
  useGSAP(() => {
    gsap.fromTo('.footer-content',
      {
        opacity: 0,
        y: 50
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.footer-content',
          start: 'top 90%',
        }
      }
    );
  });

  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="footer-content container mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-zentry text-3xl font-black text-white uppercase mb-4">
              Z<span className="text-yellow-300">e</span>ntry
            </h3>
            <p className="text-blue-100 font-robert-regular max-w-md mb-6">
              Redefining the gaming experience through immersive worlds, epic adventures, 
              and revolutionary gameplay mechanics that bring players together.
            </p>
            <div className="flex space-x-4">
              {['Discord', 'Twitter', 'YouTube', 'Twitch'].map((platform) => (
                <button
                  key={platform}
                  className="w-10 h-10 bg-white/10 hover:bg-yellow-300 hover:text-black rounded-full flex items-center justify-center text-white transition-all duration-300"
                >
                  {platform.charAt(0)}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-general text-white uppercase tracking-wider mb-4 font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Features', 'Story', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <button className="text-blue-100 hover:text-yellow-300 transition-colors duration-300 font-robert-regular">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Game Info */}
          <div>
            <h4 className="font-general text-white uppercase tracking-wider mb-4 font-semibold">
              Game Info
            </h4>
            <ul className="space-y-2">
              {['Download', 'System Requirements', 'Support', 'Community', 'Press Kit', 'Careers'].map((link) => (
                <li key={link}>
                  <button className="text-blue-100 hover:text-yellow-300 transition-colors duration-300 font-robert-regular">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <div className="text-blue-100/60 font-robert-regular text-sm mb-4 md:mb-0">
            © 2024 Zentry Gaming. All rights reserved. Built with passion for gamers worldwide.
          </div>
          <div className="flex space-x-6 text-sm">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
              <button
                key={link}
                className="text-blue-100/60 hover:text-white transition-colors duration-300 font-robert-regular"
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;