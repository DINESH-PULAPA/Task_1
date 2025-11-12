export default function Footer({ currentSection, isBlurred }) {
  return (
    <div
      id="footer"
      className={`footer col-span-12 self-end pb-[5vh] text-[10vw] leading-[0.78] text-center text-text-primary will-change-[transform,filter,opacity] transition-[filter,opacity] duration-500 ${
        isBlurred ? 'blur-md opacity-30' : ''
      }`}
    >
      <div className="header-row block  uppercase tracking-tight">BEYOND</div>
      <div className="header-row block  uppercase tracking-tight">THINKING</div>
      <div className="progress-indicator w-40 h-px mt-[2vh] mx-auto relative bg-text-primary/30">
        <div
          id="progress-fill"
          className="progress-fill absolute top-0 left-0 h-full bg-text-primary transition-all duration-300"
          style={{ width: `${(currentSection / 9) * 100}%` }}
        />
  <div className="progress-numbers absolute top-0 left-0 right-0 flex justify-between text-[0.7rem] text-text-primary font-primary -translate-y-1/2 mx-[-1.5625rem]">
          <span id="current-section">
            {(currentSection + 1).toString().padStart(2, '0')}
          </span>
          <span id="total-sections">10</span>
        </div>
      </div>
    </div>
  );
}

