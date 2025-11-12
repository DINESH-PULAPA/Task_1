import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function LoadingOverlay({ onComplete }) {
  const [counter, setCounter] = useState(0);
  const counterRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
  // Keep scrollbar visible while overlay is active to avoid horizontal layout shifts
  const prevOverflowYDoc = document.documentElement.style.overflowY;
  const prevOverflowYBody = document.body.style.overflowY;
  document.documentElement.style.overflowY = 'scroll';
  document.body.style.overflowY = 'scroll';

    let counterInterval;
    let counterValue = 0;

    counterInterval = setInterval(() => {
      counterValue += Math.random() * 3 + 1;
      if (counterValue >= 100) {
        counterValue = 100;
        clearInterval(counterInterval);
        setCounter(100);

  // Animate the counter first (bottom -> top), then slide the overlay up
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

        // make counter pop in from bottom to its place
        tl.fromTo(
          counterRef.current,
          { y: 40, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1.05, duration: 0.35 }
        )
          // then push it up and fade out
          .to(counterRef.current, { y: -80, opacity: 0, duration: 0.45 }, '+=0.08')
          // slide the overlay itself up and fade
          .to(
            overlayRef.current,
            {
              yPercent: -110,
              opacity: 0,
              duration: 0.6,
            },
            '-=0.15'
          )
          .call(() => {
            // restore overflow before leaving
            document.documentElement.style.overflowY = prevOverflowYDoc || '';
            document.body.style.overflowY = prevOverflowYBody || '';
            // call onComplete after the visual exit
            onComplete();
          });
      } else {
        setCounter(counterValue);
      }
    }, 30);

    return () => {
      if (counterInterval) clearInterval(counterInterval);
      // restore overflow if component unmounts before completion
      document.documentElement.style.overflowY = prevOverflowYDoc || '';
      document.body.style.overflowY = prevOverflowYBody || '';
    };
  }, [onComplete]);

  return (
    <div
      id="loading-overlay"
      ref={overlayRef}
      className="fixed top-0 left-0 bg-white flex justify-center items-center z-[9999] text-black text-2xl font-primary uppercase"
      style={{ letterSpacing: '-0.02em', width: '100vw', height: '100vh' }}
    >
      Loading{' '}
      <span ref={counterRef} className="loading-counter ml-2 inline-block">
        [{Math.floor(counter).toString().padStart(2, '0')}]
      </span>
    </div>
  );
}

