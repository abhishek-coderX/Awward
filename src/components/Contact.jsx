import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Button from './Button';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const contactRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useGSAP(() => {
    // Animated contact form
    gsap.fromTo('.contact-form',
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 1.2, scrollTrigger: { trigger: '.contact-form', start: 'top 80%' } }
    );

    // Animated contact info
    gsap.fromTo('.contact-info',
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 1.2, delay: 0.3, scrollTrigger: { trigger: '.contact-info', start: 'top 80%' } }
    );

    // Title animation
    gsap.fromTo('.contact-title',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: '.contact-title', start: 'top 85%' } }
    );
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" ref={contactRef} className="min-h-screen w-screen bg-black py-20">
      <div className="container mx-auto px-5 sm:px-10">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="contact-title font-zentry text-4xl md:text-6xl lg:text-8xl font-black text-white uppercase mb-6">
            Join the <span className="text-yellow-300">Adventure</span>
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg font-robert-regular">
            Ready to embark on your gaming journey? Get in touch and become part of the Zentry community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="contact-form">
            <div className="bg-blue-75/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="font-zentry text-2xl font-bold text-white mb-8 uppercase">
                Start Your Quest
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-blue-100 text-sm font-general uppercase tracking-wider mb-2">
                    Player Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-yellow-300 transition-colors duration-300"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-blue-100 text-sm font-general uppercase tracking-wider mb-2">
                    Email Portal
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-yellow-300 transition-colors duration-300"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-blue-100 text-sm font-general uppercase tracking-wider mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-yellow-300 transition-colors duration-300 resize-none"
                    placeholder="Tell us about your gaming dreams..."
                  ></textarea>
                </div>

                <Button
                  title="Send Message"
                  containerClass="w-full bg-yellow-300 hover:bg-yellow-400 transition-colors duration-300 justify-center"
                  onClick={handleSubmit}
                />
              </form>
            </div>
          </div>

          {/* Contact Info + Battle CTA */}
          <div className="contact-info space-y-8">
            {/* Join Community */}
            <div className="bg-gradient-to-br from-green-500/20 to-teal-500/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="font-zentry text-xl font-bold text-yellow-300 mb-4 uppercase">
                Join Our Community
              </h3>
              <p className="text-blue-100 font-robert-regular leading-relaxed mb-6">
                Connect with fellow gamers, share strategies, and stay updated on the latest Zentry adventures.
              </p>

              <div className="flex space-x-4 flex-wrap">
                {['Discord', 'Twitter', 'YouTube', 'Twitch'].map((platform) => (
                  <button
                    key={platform}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg font-general text-sm transition-colors duration-300 uppercase tracking-wider"
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            {/* Ready to Battle CTA with Video */}
            <div className="battle-cta relative rounded-2xl overflow-hidden border border-yellow-400/30 shadow-lg shadow-yellow-300/10">
              {/* Background video */}
              <video
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/arena.mp4" type="video/mp4" />
              </video>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60"></div>

              <div className="relative z-10 text-center p-10">
                <h3 className="font-zentry text-3xl md:text-4xl font-extrabold text-yellow-300 uppercase mb-6 tracking-widest">
                  Ready to Battle?
                </h3>
                <p className="text-blue-100 font-robert-regular max-w-md mx-auto mb-8">
                  Prove your skills in the ultimate challenge. Join forces with warriors across the globe.
                </p>
                <Button
                  title="Enter the Arena"
                  containerClass="bg-yellow-300 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl transition-transform duration-300 hover:scale-105 shadow-md shadow-yellow-300/30"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
