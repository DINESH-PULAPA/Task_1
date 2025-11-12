import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { SoundManager } from './utils/soundManager';
import LoadingOverlay from './components/LoadingOverlay';
// Sound toggle removed from UI per user request
import BackgroundContainer from './components/BackgroundContainer';
import Header from './components/Header';
import Content from './components/Content';
import Footer from './components/Footer';
import EndSection from './components/EndSection';

gsap.registerPlugin(ScrollTrigger);

// Custom ease function
gsap.registerEase('customEase', (t) => {
  return t < 0.5
    ? 0.86 * t
    : 0.07 + 0.93 * (t - 0.5) * 2;
});

const artists = [
  'Silence',
  'Meditation',
  'Intuition',
  'Authenticity',
  'Presence',
  'Listening',
  'Curiosity',
  'Patience',
  'Surrender',
  'Simplicity',
];

const categories = [
  'Reduction',
  'Essence',
  'Space',
  'Resonance',
  'Truth',
  'Feeling',
  'Clarity',
  'Emptiness',
  'Awareness',
  'Minimalism',
];

const featuredContents = [
  'Creative Elements',
  'Inner Stillness',
  'Deep Knowing',
  'True Expression',
  'Now Moment',
  'Deep Attention',
  'Open Exploration',
  'Calm Waiting',
  'Let Go Control',
  'Pure Essence',
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const [isBlurred, setIsBlurred] = useState(false);
  const soundManagerRef = useRef(new SoundManager());
  const lenisRef = useRef(null);
  const fixedSectionRef = useRef(null);
  const fixedContainerRef = useRef(null);
  const headerRef = useRef(null);
  const contentRef = useRef(null);
  const footerRef = useRef(null);
  const featuredRefs = useRef([]);
  const backgroundRefs = useRef([]);
  const artistRefs = useRef([]);
  const categoryRefs = useRef([]);
  const isAnimatingRef = useRef(false);
  const isSnappingRef = useRef(false);
  const lastProgressRef = useRef(0);
  const scrollDirectionRef = useRef(0);
  const sectionPositionsRef = useRef([]);
  const currentSectionRef = useRef(currentSection);
  // guard to prevent duplicate rapid transitions to the same section
  const _lastRequestedSectionRef = useRef(null);
  const _lastRequestedAtRef = useRef(0);
  const _lastAnimationCompleteRef = useRef(0);
  const _scrollTriggerBusyRef = useRef(false);
  const transitionLockRef = useRef(false);

  useEffect(() => {
    currentSectionRef.current = currentSection;
  }, [currentSection]);

  useEffect(() => {
    // Enable audio on first user interaction
    const enableAudioOnInteraction = () => {
      soundManagerRef.current.enableAudio();
    };
    document.addEventListener('click', enableAudioOnInteraction, { once: true });
    return () => {
      document.removeEventListener('click', enableAudioOnInteraction);
    };
  }, []);

  // Disable browser scroll restoration so reloads don't jump back to previous scroll position
  useEffect(() => {
    try {
      if (history && 'scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
    } catch (e) {}
  }, []);

  const initLenis = () => {
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    lenisRef.current.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenisRef.current.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  };

  const animateColumns = () => {
    artistRefs.current.forEach((item, index) => {
      if (item) {
        setTimeout(() => {
          item.classList.add('loaded');
        }, index * 60);
      }
    });

    categoryRefs.current.forEach((item, index) => {
      if (item) {
        setTimeout(() => {
          item.classList.add('loaded');
        }, index * 60 + 200);
      }
    });
  };

  // Entrance sequence: after loading, reveal UI bottom -> top
  const animateEntranceSequence = () => {
    // Freeze ScrollTrigger during entrance to avoid accidental onUpdate calls
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onStart: () => {
        try {
          ScrollTrigger.getAll().forEach((st) => st.disable(false));
        } catch (e) {}
        _scrollTriggerBusyRef.current = true;
      },
      onComplete: () => {
        // Re-enable triggers after DOM/classes settle
        setTimeout(() => {
          try {
            ScrollTrigger.getAll().forEach((st) => st.enable(false));
            ScrollTrigger.refresh();
          } catch (e) {}
          _scrollTriggerBusyRef.current = false;
        }, 150);
      },
    });

    // 1) Footer (bottom)
    if (footerRef.current) {
      tl.fromTo(
        footerRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45 }
      );
    }

    // 2) Right column (categories) - animate bottom to top (from bottom of list)
    const categories = categoryRefs.current.filter(Boolean);
    if (categories.length) {
      tl.fromTo(
        categories,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: { each: 0.06, from: 'end' },
        },
        '-=0.25'
      );
    }

    // 3) Featured center (active)
    const activeFeatured = featuredRefs.current[currentSectionRef.current];
    if (activeFeatured) {
      const h3 = activeFeatured.querySelector('h3');
      // animate including xPercent so GSAP doesn't overwrite Tailwind centering (-translate-x-1/2)
      if (h3)
        tl.fromTo(
          h3,
          { xPercent: -50, y: 40, opacity: 0 },
          { xPercent: -50, y: 0, opacity: 1, duration: 0.45 },
          '-=0.2'
        );
    }

    // 4) Left column (artists) - bottom to top
    const artists = artistRefs.current.filter(Boolean);
    if (artists.length) {
      tl.fromTo(
        artists,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: { each: 0.06, from: 'end' },
        },
        '-=0.35'
      );
    }

    // 5) Header (top) - already set to visible in handleLoadingComplete
    // No animation needed, header stays static

    // ensure 'loaded' classes are set so other code that depends on them sees them
    tl.call(() => {
      artists.forEach((a) => {
        a.classList.add('loaded');
        // clear inline transform/opacity GSAP left so Tailwind transforms (if any) apply
        a.style.transform = '';
        a.style.opacity = '';
      });
      categories.forEach((c) => {
        c.classList.add('loaded');
        c.style.transform = '';
        c.style.opacity = '';
      });
      // clear header/footer transforms
      if (headerRef.current) {
        headerRef.current.style.transform = '';
        headerRef.current.style.opacity = '';
      }
      if (footerRef.current) {
        footerRef.current.style.transform = '';
        footerRef.current.style.opacity = '';
      }
      // clear featured transform if present
      if (activeFeatured) {
        const h3 = activeFeatured.querySelector('h3');
        if (h3) {
          h3.style.transform = '';
          h3.style.opacity = '';
        }
      }
    });
  };

  const navigateToSection = (index) => {
    if (index === currentSectionRef.current || isAnimatingRef.current || isSnappingRef.current || transitionLockRef.current) return;

    soundManagerRef.current.enableAudio();
    soundManagerRef.current.play('click');

    isSnappingRef.current = true;
    const targetPosition = sectionPositionsRef.current[index];

    changeSection(index);

    lenisRef.current.scrollTo(targetPosition, {
      duration: 0.45,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      lock: true,
      onComplete: () => {
        isSnappingRef.current = false;
      },
    });
  };

  const changeSection = (newSection) => {
  if (newSection === currentSectionRef.current || isAnimatingRef.current || transitionLockRef.current) return;
    
    const now = Date.now();
    // Prevent any animation if the last one finished less than 700ms ago
    if (now - _lastAnimationCompleteRef.current < 700) {
      return;
    }
    
    // ignore repeated requests to the same section within 800ms
    if (newSection === _lastRequestedSectionRef.current && now - _lastRequestedAtRef.current < 800) {
      return;
    }
  _lastRequestedSectionRef.current = newSection;
  _lastRequestedAtRef.current = now;

  // set immediate lock to prevent overlapping transitions
  transitionLockRef.current = true;
  isAnimatingRef.current = true;
  const isScrollingDown = newSection > currentSectionRef.current;
  const previousSection = currentSectionRef.current;
  // Reduced duration for snappier transitions
  const duration = 0.45;
    const parallaxAmount = 5;

    setCurrentSection(newSection);
    currentSectionRef.current = newSection;

    // Update featured content
    featuredRefs.current.forEach((content, i) => {
      if (content && i !== newSection && i !== previousSection) {
        content.classList.remove('active');
        gsap.set(content, {
          visibility: 'hidden',
          opacity: 0,
        });
      }
    });

    // Animate previous featured content out: always move downwards so transition is top->bottom
    if (previousSection !== null && featuredRefs.current[previousSection]) {
      const prevContent = featuredRefs.current[previousSection];
      const prevH3 = prevContent?.querySelector('h3');
      if (prevH3) {
        // stop any in-flight tweens to avoid double-running visuals
        gsap.killTweensOf(prevH3);
        // ensure xPercent is preserved so Tailwind -translate-x-1/2 centering is not lost
        gsap.set(prevH3, { xPercent: -50 });
        gsap.to(prevH3, {
          yPercent: 100, // move down offscreen
          xPercent: -50,
          opacity: 0,
          duration: duration * 0.6,
          ease: 'customEase',
          onComplete: () => {
            prevContent.classList.remove('active');
            gsap.set(prevContent, {
              visibility: 'hidden',
            });
          },
        });
      }
    }

    // Animate new featured content in: always enter from top -> center (top-to-bottom)
    if (featuredRefs.current[newSection]) {
      const newContent = featuredRefs.current[newSection];
      const newH3 = newContent?.querySelector('h3');
      if (newH3) {
        soundManagerRef.current.play('textChange', 250);
        newContent.classList.add('active');
        gsap.set(newContent, {
          visibility: 'visible',
          opacity: 1,
        });
        // stop any in-flight tweens to avoid double-running visuals
        gsap.killTweensOf(newH3);
        // set xPercent to preserve horizontal centering and start above (-100 y)
        gsap.set(newH3, {
          xPercent: -50,
          yPercent: -100,
          opacity: 0,
        });
        gsap.to(newH3, {
          xPercent: -50,
          yPercent: 0,
          opacity: 1,
          duration: duration,
          ease: 'customEase',
        });
      }
    }

    // Animate backgrounds
    backgroundRefs.current.forEach((bg, i) => {
      if (!bg) return;
      bg.classList.remove('previous', 'active');
      if (i === newSection) {
        if (isScrollingDown) {
          gsap.set(bg, {
            opacity: 1,
            y: 0,
            clipPath: 'inset(100% 0 0 0)',
          });
          gsap.to(bg, {
            clipPath: 'inset(0% 0 0 0)',
            duration: duration,
            ease: 'customEase',
          });
        } else {
          gsap.set(bg, {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 100% 0)',
          });
          gsap.to(bg, {
            clipPath: 'inset(0 0 0% 0)',
            duration: duration,
            ease: 'power2.inOut',
          });
        }
        bg.classList.add('active');
      } else if (i === previousSection) {
        bg.classList.add('previous');
        gsap.to(bg, {
          y: isScrollingDown ? `${parallaxAmount}%` : `-${parallaxAmount}%`,
          duration: duration,
          ease: 'customEase',
        });
        gsap.to(bg, {
          opacity: 0,
          delay: duration * 0.5,
          duration: duration * 0.5,
          ease: 'customEase',
          onComplete: () => {
            bg.classList.remove('previous');
            gsap.set(bg, {
              y: 0,
            });
          },
        });
      } else {
        gsap.to(bg, {
          opacity: 0,
          duration: duration * 0.3,
          ease: 'customEase',
        });
      }
    });

    // Ensure we clear animation state exactly once after the main duration
    try {
      gsap.delayedCall(duration + 0.05, () => {
        isAnimatingRef.current = false;
        transitionLockRef.current = false;
        _lastAnimationCompleteRef.current = Date.now();
      });
    } catch (e) {
      setTimeout(() => {
        isAnimatingRef.current = false;
        transitionLockRef.current = false;
        _lastAnimationCompleteRef.current = Date.now();
      }, (duration + 0.05) * 1000);
    }

    // Animate artists
    artistRefs.current.forEach((artist, i) => {
      if (!artist) return;
      if (i === newSection) {
        artist.classList.add('active');
        gsap.to(artist, {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        artist.classList.remove('active');
        gsap.to(artist, {
          opacity: 0.3,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    });

    // Animate categories
    categoryRefs.current.forEach((category, i) => {
      if (!category) return;
      if (i === newSection) {
        category.classList.add('active');
        gsap.to(category, {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        category.classList.remove('active');
        gsap.to(category, {
          opacity: 0.3,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    });
  };

  const snapToSection = (targetSection) => {
    if (
      targetSection < 0 ||
      targetSection > 9 ||
      targetSection === currentSectionRef.current ||
      isAnimatingRef.current ||
      isSnappingRef.current ||
      transitionLockRef.current
    )
      return;

    // Additional guard: prevent rapid calls to snapToSection for same target
    const now = Date.now();
    if (targetSection === _lastRequestedSectionRef.current && now - _lastRequestedAtRef.current < 400) {
      return;
    }

    isSnappingRef.current = true;
    changeSection(targetSection);
    const targetPosition = sectionPositionsRef.current[targetSection];
    lenisRef.current.scrollTo(targetPosition, {
      duration: 0.6,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      lock: true,
      onComplete: () => {
        isSnappingRef.current = false;
      },
    });
  };

  useEffect(() => {
    if (isLoading) return;

    setTimeout(() => {
      document.fonts.ready.then(() => {
        initLenis();
        initScrollTriggers();
      });
    }, 500);

    return () => {
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isLoading]);

  const initScrollTriggers = () => {
    if (!fixedSectionRef.current || !fixedContainerRef.current) return;

    const fixedSectionTop = fixedSectionRef.current.offsetTop;
    const fixedSectionHeight = fixedSectionRef.current.offsetHeight;

    // Calculate section positions
    // reset positions (avoid duplicates if init re-runs)
    sectionPositionsRef.current = [];
    for (let i = 0; i < 10; i++) {
      sectionPositionsRef.current.push(
        fixedSectionTop + (fixedSectionHeight * i) / 10
      );
    }

    gsap.set(fixedContainerRef.current, {
      height: '100vh',
    });

    // Ensure we start at the first section on reload
    try {
      // Set React state and refs so UI mounts at section 0
      setCurrentSection(0);
      currentSectionRef.current = 0;
      // If Lenis is initialized, snap to the first position immediately
      if (lenisRef.current && sectionPositionsRef.current[0] != null) {
        // duration 0 to jump instantly
        lenisRef.current.scrollTo(sectionPositionsRef.current[0], { duration: 0, lock: true });
      } else {
        // fallback: ensure native scroll is at top
        window.scrollTo(0, 0);
      }
      // refresh ScrollTrigger so pinning/measurements are correct
      try { ScrollTrigger.refresh(); } catch (e) {}
    } catch (e) {}

    // Main scroll trigger
    ScrollTrigger.create({
      trigger: fixedSectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      pin: fixedContainerRef.current,
      pinSpacing: true,
      onUpdate: (self) => {
        if (isSnappingRef.current || _scrollTriggerBusyRef.current || transitionLockRef.current) return;
        
        const progress = self.progress;
        const progressDelta = progress - lastProgressRef.current;

        if (Math.abs(progressDelta) > 0.001) {
          scrollDirectionRef.current = progressDelta > 0 ? 1 : -1;
        }

        const targetSection = Math.min(9, Math.floor(progress * 10));

        if (targetSection !== currentSectionRef.current && !isAnimatingRef.current) {
          const nextSection =
            currentSectionRef.current + (targetSection > currentSectionRef.current ? 1 : -1);
          
          // Determine if this is upward or downward scroll
          const isScrollingUp = nextSection < currentSectionRef.current;
          
          // Prevent rapid successive calls - use longer debounce for upward scrolling
          const now = Date.now();
          const debounceTime = isScrollingUp ? 500 : 200; // Longer debounce for upward scroll
          
          if (nextSection !== _lastRequestedSectionRef.current || now - _lastRequestedAtRef.current > debounceTime) {
            _scrollTriggerBusyRef.current = true;
            snapToSection(nextSection);
            // Clear the busy flag after a short delay
            setTimeout(() => {
              _scrollTriggerBusyRef.current = false;
            }, 300);
          }
        }
        lastProgressRef.current = progress;
      },
    });

    // End section scroll handling
    ScrollTrigger.create({
      trigger: '.end-section',
      start: 'top center',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (self.progress > 0.1) {
          setIsBlurred(true);
          const newHeight = Math.max(
            0,
            100 - ((self.progress - 0.1) / 0.9) * 100
          );
          if (fixedContainerRef.current) {
            gsap.to(fixedContainerRef.current, {
              height: `${newHeight}vh`,
              duration: 0.1,
              ease: 'power1.out',
            });
          }
          const moveY = (-(self.progress - 0.1) / 0.9) * 200;
          if (headerRef.current) {
            gsap.to(headerRef.current, {
              y: moveY * 1.5,
              duration: 0.1,
              ease: 'power1.out',
            });
          }
          if (contentRef.current) {
            gsap.to(contentRef.current, {
              y: `calc(${moveY}px + (-50%))`,
              duration: 0.1,
              ease: 'power1.out',
            });
          }
          if (footerRef.current) {
            gsap.to(footerRef.current, {
              y: moveY * 0.5,
              duration: 0.1,
              ease: 'power1.out',
            });
          }
        } else {
          setIsBlurred(false);
          if (fixedContainerRef.current) {
            gsap.to(fixedContainerRef.current, {
              height: '100vh',
              duration: 0.1,
              ease: 'power1.out',
            });
          }
          if (headerRef.current) {
            gsap.to(headerRef.current, {
              y: 0,
              duration: 0.1,
              ease: 'power1.out',
            });
          }
          if (contentRef.current) {
            gsap.to(contentRef.current, {
              y: '-50%',
              duration: 0.1,
              ease: 'power1.out',
            });
          }
          if (footerRef.current) {
            gsap.to(footerRef.current, {
              y: 0,
              duration: 0.1,
              ease: 'power1.out',
            });
          }
        }
      },
    });
  };

  const handleLoadingComplete = () => {
    // Set header to be visible immediately (before entrance animations)
    if (headerRef.current) {
      gsap.set(headerRef.current, { y: 0, opacity: 1 });
    }
    
    // remove overlay, then run entrance animations
    // Ensure we start at section 0 when loading finishes
    setCurrentSection(0);
    currentSectionRef.current = 0;
    // If Lenis is ready, snap instantly to the first section, otherwise fall back to native scroll
    if (lenisRef.current && sectionPositionsRef.current[0] != null) {
      try {
        lenisRef.current.scrollTo(sectionPositionsRef.current[0], { duration: 0, lock: true });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }

    setIsLoading(false);
    setTimeout(() => {
      try { ScrollTrigger.refresh(); } catch (e) {}
      animateEntranceSequence();
    }, 120);
  };

  return (
    <div className="scroll-container relative bg-white">
      {isLoading && <LoadingOverlay onComplete={handleLoadingComplete} />}
      
      <div
        className="fixed-section h-[1100vh] relative bg-white"
        ref={fixedSectionRef}
      >
        <div
          id="fixed-container"
          className="fixed-container sticky top-0 left-0 w-full h-screen overflow-hidden will-change-[transform,height] origin-top bg-white"
          ref={fixedContainerRef}
        >
          <BackgroundContainer
            currentSection={currentSection}
            backgroundRefs={backgroundRefs}
          />
          <div className="grid-container grid grid-cols-12 gap-4 px-8 h-full relative z-[2]">
            <div ref={headerRef}>
              <div className="absolute top-0 left-0 w-full z-[10] pointer-events-none">
                <Header />
              </div>
            </div>
            <div ref={contentRef}>
              <Content
                currentSection={currentSection}
                artists={artists}
                categories={categories}
                featuredContents={featuredContents}
                onNavigate={navigateToSection}
                soundManager={soundManagerRef.current}
                isBlurred={isBlurred}
                featuredRefs={featuredRefs}
                artistRefs={artistRefs}
                categoryRefs={categoryRefs}
              />
            </div>
            <div ref={footerRef}>
              <div className="absolute bottom-0 left-0 w-full z-[10] pointer-events-none">
                <Footer currentSection={currentSection} isBlurred={isBlurred} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <EndSection />
    </div>
  );
}

