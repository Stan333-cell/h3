import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause } from 'lucide-react';

const galleryItems = [
  {
    before: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1200',
    after: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=1200',
    title: 'Detailing Exterior - Compartiment motor',
    description: 'Transformare completă motor'
  },
  {
    before: 'https://images.pexels.com/photos/6873019/pexels-photo-6873019.jpeg?auto=compress&cs=tinysrgb&w=1200',
    after: 'https://images.pexels.com/photos/6872664/pexels-photo-6872664.jpeg?auto=compress&cs=tinysrgb&w=1200',
    title: 'Curățare Interior Profunzime',
    description: 'Restaurare completă interior'
  },
  {
    before: 'https://images.pexels.com/photos/7144222/pexels-photo-7144222.jpeg?auto=compress&cs=tinysrgb&w=1200',
    after: 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=1200',
    title: 'Polish & Ceramică',
    description: 'Finisaj profesional exterior'
  }
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <section id="gallery" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Portofoliu</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Vezi Diferența
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Trage cursorul pentru a vedea înainte și după.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-orange-600 text-white p-3 rounded-full transition-all duration-300 border border-white/20 hover:border-orange-500"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-orange-600 text-white p-3 rounded-full transition-all duration-300 border border-white/20 hover:border-orange-500"
            >
              <ChevronRight size={24} />
            </button>

            {/* Comparison Container */}
            <div
              ref={containerRef}
              className="relative aspect-video rounded-2xl overflow-hidden border-4 border-orange-500/30 shadow-2xl cursor-ew-resize select-none"
              onMouseMove={handleMouseMove}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onTouchMove={handleTouchMove}
              onTouchStart={handleMouseDown}
              onTouchEnd={handleMouseUp}
            >
              {/* After Image (Full) */}
              <img
                src={galleryItems[currentIndex].after}
                alt={`${galleryItems[currentIndex].title} - După`}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={galleryItems[currentIndex].before}
                  alt={`${galleryItems[currentIndex].title} - Înainte`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Slider Line and Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg cursor-ew-resize">
                  <div className="flex gap-1">
                    <ChevronLeft size={16} className="text-white" />
                    <ChevronRight size={16} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Instruction Text */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20">
                <div className="flex items-center gap-2 text-white text-sm">
                  <Pause size={16} className="rotate-90" />
                  <span>Trage pentru a compara</span>
                </div>
              </div>
            </div>

            {/* Title and Description */}
            <div className="mt-6 text-center bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {galleryItems[currentIndex].title}
              </h3>
              <p className="text-gray-400">{galleryItems[currentIndex].description}</p>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {galleryItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? 'bg-orange-500 w-8'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300">
            Vezi Galeria
          </button>
        </div>
      </div>
    </section>
  );
}
