import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Button from './Button';
import { TiLocationArrow } from 'react-icons/ti';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const [activeCard, setActiveCard] = useState(0);

  const gameFeatures = [
    {
      number: "01",
      title: "Infinite Worlds",
      description: "Explore unlimited realms where every choice creates new possibilities and every adventure is unique.",
      icon: "🌍",
      color: "from-blue-500 to-cyan-500"
    },
    {
      number: "02", 
      title: "Revolutionary Gameplay",
      description: "Experience next-generation mechanics that blur the lines between reality and digital fantasy.",
      icon: "⚡",
      color: "from-purple-500 to-pink-500"
    },
    {
      number: "03",
      title: "Unified Universe",
      description: "Connect with players across dimensions in the largest shared gaming ecosystem ever created.",
      icon: "🔗",
      color: "from-orange-500 to-red-500"
    }
  ];

  useGSAP(() => {
    // Main title animation with stagger effect
    const titleChars = gsap.utils.toArray('.title-char');
    gsap.fromTo(titleChars, 
      {
        opacity: 0,
        y: 100,
        rotateX: -90
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.about-title',
          start: 'top 85%',
        }
      }
    );

    // Welcome text animation
    gsap.fromTo('.welcome-text',
      {
        opacity: 0,
        y: -30
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.welcome-text',
          start: 'top 90%',
        }
      }
    );

    // Subtext animation
    gsap.fromTo('.about-subtext',
      {
        opacity: 0,
        y: 50
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.5,
        scrollTrigger: {
          trigger: '.about-subtext',
          start: 'top 85%',
        }
      }
    );

    // Feature cards animation
    gsap.fromTo('.feature-card',
      {
        opacity: 0,
        x: -100,
        rotation: -5
      },
      {
        opacity: 1,
        x: 0,
        rotation: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 80%',
        }
      }
    );

    // Stats counter animation
    gsap.fromTo('.stat-number',
      {
        textContent: 0
      },
      {
        textContent: (i, el) => el.getAttribute('data-count'),
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 80%',
        }
      }
    );

    // Floating elements animation
    gsap.to('.floating-orb', {
      y: -20,
      duration: 4,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
      stagger: 1
    });
  });

  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className="title-char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <div id='about' ref={aboutRef} className='min-h-screen bg-black w-screen bg-blue-75 relative overflow-hidden'>
      {/* Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-orb absolute top-20 left-10 w-32 h-32 bg-violet-300/20 rounded-full blur-xl"></div>
        <div className="floating-orb absolute top-32 right-20 w-24 h-24 bg-yellow-300/20 rounded-full blur-lg"></div>
        <div className="floating-orb absolute bottom-40 left-1/4 w-40 h-40 bg-blue-200/20 rounded-full blur-2xl"></div>
        <div className="floating-orb absolute bottom-20 right-1/3 w-28 h-28 bg-purple-400/20 rounded-full blur-xl"></div>
      </div>

      <div className='relative mb-8 pt-20 pb-10 flex flex-col items-center gap-8 z-10'>
        {/* Welcome Text */}
        <h2 className='welcome-text font-general text-sm uppercase md:text-base text-violet-300 tracking-[0.2em]'>
          Welcome to Zentry
        </h2>

        {/* Main Title */}
        <div className='about-title mt-5 text-4xl uppercase text-center md:text-[5rem] lg:text-[6rem] leading-[0.9] font-zentry font-black text-blue-200 max-w-6xl'>
          {splitText("Disc")}
          <b className="text-yellow-300">{splitText("o")}</b>
          {splitText("ver the world's l")}
          <b className="text-yellow-300">{splitText("a")}</b>
          {splitText("rgest")}
          <br />
          {splitText("shared Adventure")}
        </div>

        

        {/* Action Button */}
        <div className="mt-8">
          <Button
            title="Begin Your Journey"
            containerClass="bg-yellow-300 hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            leftIcon={<TiLocationArrow className="mr-2" />}
          />
        </div>
      </div>

      {/* Features Grid */}
      <div className="features-grid container mx-auto px-5 sm:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {gameFeatures.map((feature, index) => (
            <div
              key={index}
              className="feature-card group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 cursor-pointer transition-all duration-500 hover:scale-105 hover:bg-white/10"
              onClick={() => setActiveCard(index)}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
              
              <div className="relative z-10">
                {/* Feature Number */}
                <div className="text-6xl font-zentry font-black text-yellow-300/30 mb-4">
                  {feature.number}
                </div>
                
                {/* Feature Icon */}
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                
                {/* Feature Title */}
                <h3 className="font-zentry text-xl md:text-2xl font-bold text-blue-200 mb-4 uppercase group-hover:text-yellow-300 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                {/* Feature Description */}
                <p className="text-blue-200/80 font-robert-regular leading-relaxed group-hover:text-blue-200 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-yellow-300/30 rounded-2xl transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="stats-section grid grid-cols-2 md:grid-cols-4 gap-8 bg-black/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          {[
            { count: 10, label: 'Million Players', suffix: 'M+' },
            { count: 500, label: 'Unique Worlds', suffix: '+' },
            { count: 24, label: 'Hours Daily Play', suffix: '/7' },
            { count: 99, label: 'Satisfaction Rate', suffix: '%' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-zentry text-3xl md:text-4xl lg:text-5xl font-black text-yellow-300 mb-2">
                <span className="stat-number" data-count={stat.count}>0</span>
                {stat.suffix}
              </div>
              <div className="font-robert-regular text-blue-200/60 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16  rounded-2xl p-12 border ">
          <h3 className="font-zentry text-2xl md:text-3xl font-black text-white mb-4 uppercase">
            Ready to <span className="text-yellow-300">Redefine</span> Gaming?
          </h3>
          <p className="text-blue-200/80 font-robert-regular mb-8 max-w-2xl mx-auto text-lg">
            Join millions of players in shaping the future of interactive entertainment. Your adventure awaits in the metaverse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              title="Download Now"
              containerClass="bg-yellow-300 hover:bg-yellow-400 transition-all duration-300"
            />
            <Button
              title="Watch Trailer"
              containerClass="bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 transition-all duration-300"
              leftIcon={<TiLocationArrow className="mr-2" />}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;