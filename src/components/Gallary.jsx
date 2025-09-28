import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const galleryRef = useRef(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const galleryItems = [
    {
      id: 1,
      title: 'Entrance',
      category: 'Worlds',
      size: 'large',
      type: 'image',
      src: '/img/about.webp',
      description: 'The mystical gateway to adventures'
    },
    {
      id: 2,
      title: 'Swordman',
      category: 'Combat',
      size: 'normal',
      type: 'image',
      src: '/img/swordman.webp',
      description: 'A legendary fighter ready for battle'
    },
    {
      id: 3,
      title: 'Crystal Stones',
      category: 'Items',
      size: 'normal',
      type: 'image',
      src: '/img/contact-1.webp',
      description: 'Ancient stones infused with power'
    },
    {
      id: 4,
      title: 'Epic Feature 1',
      category: 'Videos',
      size: 'large',
      type: 'video',
      src: '/videos/hero-1.mp4',
      description: 'Cinematic gameplay showcase'
    },
    {
      id: 5,
      title: 'Epic Feature 2',
      category: 'Videos',
      size: 'normal',
      type: 'video',
      src: '/videos/hero-2.mp4',
      description: 'Unleashing epic powers'
    },
    {
      id: 6,
      title: 'Gallery World',
      category: 'Worlds',
      size: 'normal',
      type: 'image',
      src: '/img/gallery-3.webp',
      description: 'A snapshot of the mystical universe'
    }
  ];

  const filterCategories = ['All', 'Combat', 'Worlds', 'Items', 'Videos'];

  // Filter items
  const filteredItems =
    activeFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  useGSAP(() => {
    gsap.fromTo(
      '.gallery-title',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.gallery-title',
          start: 'top 85%'
        }
      }
    );
  }, []);

  useGSAP(() => {
    const items = gsap.utils.toArray('.gallery-item');
    gsap.fromTo(
      items,
      { opacity: 0, scale: 0.8, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
    );
  }, [activeFilter]);

  const handleFilterChange = (filter) => {
    if (filter === activeFilter) return;
    gsap.to('.gallery-item', {
      opacity: 0,
      scale: 0.8,
      y: -20,
      duration: 0.3,
      stagger: 0.05,
      onComplete: () => setActiveFilter(filter)
    });
  };

  return (
    <section
      id="gallery"
      ref={galleryRef}
      className="min-h-screen w-screen bg-black py-20"
    >
      <div className="container mx-auto px-5 sm:px-10">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="gallery-title font-zentry text-4xl md:text-6xl lg:text-8xl font-black text-white uppercase mb-6">
            Game <span className="text-yellow-300">Gallery</span>
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto text-lg font-robert-regular">
            Explore the breathtaking visuals and epic moments from the Zentry
            universe
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filterCategories.map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterChange(filter)}
              className={`px-6 py-3 rounded-full font-general text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105 ${
                activeFilter === filter
                  ? 'bg-yellow-300 text-black shadow-lg scale-105'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {filter}
              <span className="ml-2 text-xs opacity-70">
                {filter === 'All'
                  ? galleryItems.length
                  : galleryItems.filter((item) => item.category === filter).length}
              </span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 min-h-[400px]">
          {filteredItems.map((item) => (
            <div
              key={`${item.id}-${activeFilter}`}
              className={`gallery-item relative overflow-hidden rounded-2xl cursor-pointer group transition-all duration-500 ${
                item.size === 'large' ? 'col-span-2 row-span-2 h-80 md:h-96' : 'h-40 md:h-48'
              } ${hoveredItem === item.id ? 'scale-105 z-10' : 'hover:scale-102'}`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Media */}
              {item.type === 'image' ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-6">
                <div className="flex justify-between items-start">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-general uppercase tracking-wider">
                    {item.category}
                  </span>
                  {hoveredItem === item.id && (
                    <div className="w-6 h-6 bg-yellow-300 rounded-full flex items-center justify-center text-black font-bold text-xs transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      ↗
                    </div>
                  )}
                </div>
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-zentry text-lg md:text-xl font-bold text-white group-hover:text-yellow-300 transition-colors duration-300 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm font-robert-regular opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Border + Corner Accent */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-yellow-300/50 rounded-2xl transition-colors duration-300"></div>
              <div className="absolute top-0 right-0 w-0 h-0 border-l-[60px] border-l-transparent border-t-[60px] border-t-yellow-300/0 group-hover:border-t-yellow-300/30 transition-colors duration-300 rounded-tr-2xl"></div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <div className="text-white/40 font-zentry text-2xl mb-4">No items found</div>
            <button
              onClick={() => handleFilterChange('All')}
              className="text-yellow-300 hover:text-yellow-400 font-general uppercase tracking-wider"
            >
              Show All Items
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-white/10">
          {[
            { number: filteredItems.length, label: 'Current Items', suffix: '' },
            { number: galleryItems.length, label: 'Total Gallery', suffix: '' },
            { number: filterCategories.length - 1, label: 'Categories', suffix: '' },
            { number: '∞', label: 'New Content', suffix: '' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-zentry text-3xl md:text-4xl font-black text-yellow-300 mb-2">
                {stat.number}
                {stat.suffix}
              </div>
              <div className="font-robert-regular text-white/60 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
