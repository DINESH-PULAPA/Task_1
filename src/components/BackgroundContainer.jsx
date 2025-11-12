import { useEffect, useRef } from 'react';

export default function BackgroundContainer({ currentSection, backgroundRefs }) {
  const backgrounds = [
    { id: 1, src: 'https://assets.codepen.io/7558/flame-glow-blur-001.jpg', alt: 'Background 1' },
    { id: 2, src: 'https://assets.codepen.io/7558/flame-glow-blur-002.jpg', alt: 'Background 2' },
    { id: 3, src: 'https://assets.codepen.io/7558/flame-glow-blur-003.jpg', alt: 'Background 3' },
    { id: 4, src: 'https://assets.codepen.io/7558/flame-glow-blur-004.jpg', alt: 'Background 4' },
    { id: 5, src: 'https://assets.codepen.io/7558/flame-glow-blur-005.jpg', alt: 'Background 5' },
    { id: 6, src: 'https://assets.codepen.io/7558/flame-glow-blur-006.jpg', alt: 'Background 6' },
    { id: 7, src: 'https://assets.codepen.io/7558/flame-glow-blur-007.jpg', alt: 'Background 7' },
    { id: 8, src: 'https://assets.codepen.io/7558/flame-glow-blur-008.jpg', alt: 'Background 8' },
    { id: 9, src: 'https://assets.codepen.io/7558/flame-glow-blur-009.jpg', alt: 'Background 9' },
    { id: 10, src: 'https://assets.codepen.io/7558/flame-glow-blur-010.jpg', alt: 'Background 10' },
  ];

  useEffect(() => {
    // Set initial active state
    backgrounds.forEach((bg, index) => {
      if (backgroundRefs.current[index]) {
        if (index === currentSection) {
          backgroundRefs.current[index].classList.add('active');
          backgroundRefs.current[index].style.opacity = '1';
        } else {
          backgroundRefs.current[index].classList.remove('active');
          backgroundRefs.current[index].style.opacity = '0';
        }
      }
    });
  }, [currentSection]);

  return (
    <div
      id="background-container"
      className="absolute top-0 left-0 w-full h-full z-[1] overflow-hidden bg-black"
    >
      {backgrounds.map((bg, index) => (
        <img
          key={bg.id}
          ref={(el) => (backgroundRefs.current[index] = el)}
          id={`background-${bg.id}`}
          src={bg.src}
          alt={bg.alt}
          className={`background-image absolute -top-[10%] left-0 w-full h-[120%] object-cover brightness-[0.8] will-change-transform origin-center ${
            index === currentSection ? 'opacity-100 z-[2]' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
}

