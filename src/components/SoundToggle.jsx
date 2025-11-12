import { useState, useEffect } from 'react';

export default function SoundToggle({ soundManager }) {
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSound = () => {
    if (!isEnabled) {
      soundManager.enableAudio();
      setIsEnabled(true);
    } else {
      setIsEnabled(false);
    }
  };

  return (
    <button
      className={`sound-toggle fixed top-5 right-5 w-10 h-10 rounded-full cursor-pointer flex items-center justify-center z-[1000] transition-all duration-300 backdrop-blur-[10px] ${
        isEnabled
          ? 'bg-white/10 border border-white/20 hover:bg-white/15 hover:border-white/30 hover:scale-105'
          : 'bg-white/5 border border-white/10 hover:bg-white/8'
      }`}
      onClick={toggleSound}
      aria-label="Toggle sound"
    >
      <div className="sound-dots relative w-1 h-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`sound-dot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full ${
              isEnabled ? 'animated' : 'opacity-30'
            }`}
            style={{
              animationDelay: isEnabled ? `${i * 0.5}s` : '0s',
            }}
          />
        ))}
      </div>
    </button>
  );
}

