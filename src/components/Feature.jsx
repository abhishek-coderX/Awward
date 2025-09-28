import React, { useRef } from 'react'; 
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const featuresRef = useRef(null);

  useGSAP(() => {
    const features = gsap.utils.toArray('.feature-card');
    
    features.forEach((feature, index) => {
      gsap.fromTo(feature, 
        {
          opacity: 0,
          y: 100,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: index * 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: feature,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Animated title
    gsap.fromTo('.features-title',
      {
        opacity: 0,
        y: 50
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.features-title',
          start: "top 85%",
        }
      }
    );
  });

  const features = [
    {
      title: "Immersive Gameplay",
      description: "Experience next-generation gaming with cutting-edge graphics and immersive storylines.",
      src: "/videos/feature-1.mp4"
    },
    {
      title: "Multiplayer Battles",
      description: "Join epic multiplayer battles with players from around the world in real-time combat.",
      src: "/videos/feature-2.mp4"
    },
    {
      title: "Endless Adventures",
      description: "Explore vast open worlds filled with quests, treasures, and mysterious creatures.",
      src: "/videos/feature-3.mp4"
    },
    {
      title: "Character Evolution",
      description: "Customize and evolve your character with unique skills, weapons, and abilities.",
      src: "/videos/feature-4.mp4"
    }
  ];

  return (
    <section id="features" ref={featuresRef} className="min-h-screen w-screen bg-black py-20">
      <div className="container mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="features-title font-zentry text-4xl md:text-6xl lg:text-8xl font-black text-white uppercase mb-6">
            Game <span className="text-yellow-300">Features</span>
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg font-robert-regular">
            Discover the revolutionary features that make our gaming experience extraordinary
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card group relative overflow-hidden rounded-2xl bg-gradient-to-br p-8 hover:scale-105 transition-all duration-300 cursor-pointer"
              style={{
                background: `linear-gradient(135deg, rgba(95, 63, 211, 0.1) 0%, rgba(29, 78, 216, 0.1) 100%)`
              }}
            >
              {/* Video */}
              <video
                src={feature.src}
                autoPlay
                loop
                muted
                playsInline
  className="w-full h-64 md:h-72 lg:h-80 object-cover object-top rounded-xl mb-4"
              />

              <div className="relative z-10">
                <h3 className="font-zentry text-xl font-bold text-white mb-4 uppercase">
                  {feature.title}
                </h3>
                <p className="text-blue-100 font-robert-regular leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-300 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
