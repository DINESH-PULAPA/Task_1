export default function Content({
  currentSection,
  artists,
  categories,
  featuredContents,
  onNavigate,
  soundManager,
  isBlurred,
  featuredRefs,
  artistRefs,
  categoryRefs,
}) {
  return (
    <div
      id="content"
      className={`content col-span-12 flex justify-between items-center w-full absolute top-1/2 left-0 -translate-y-1/2 will-change-transform ${
        isBlurred ? 'blur-md opacity-30' : ''
      }`}
      style={{ paddingLeft: '6vw', paddingRight: '6vw' }}
    >
      <div
        id="left-column"
        className={`left-column w-[18%] flex flex-col gap-0 text-left will-change-[filter,opacity] transition-[filter,opacity] duration-500 ${
          isBlurred ? 'blur-md opacity-30' : ''
        }`}
        style={{ alignItems: 'flex-start' }}
      >
        {artists.map((artist, index) => (
          <div
            key={index}
            ref={(el) => (artistRefs.current[index] = el)}
            id={`artist-${index}`}
            data-index={index}
            className={`artist transition-opacity duration-500 text-text-primary cursor-pointer relative ${
              index === currentSection
                ? 'opacity-100 font-bold active'
                : 'opacity-30 font-bold'
            } hover:opacity-100`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(index);
            }}
            onMouseEnter={() => {
              soundManager.enableAudio();
              soundManager.play('hover');
            }}
          >
            {artist}
          </div>
        ))}
      </div>

      <div
        id="featured"
        className={`featured w-[44%] flex justify-center items-center text-center text-[1.8vw] relative h-[10vh] overflow-hidden will-change-[filter,opacity] transition-[filter,opacity] duration-500 z-[30] ${
          isBlurred ? 'blur-md opacity-30' : ''
        }`}>
      
        {featuredContents.map((content, index) => (
          <div
            key={index}
            ref={(el) => (featuredRefs.current[index] = el)}
            id={`featured-${index}`}
            data-index={index}
            className={`featured-content absolute top-0 left-0 w-full h-full flex justify-center items-center z-[40] ${
              index === currentSection
                ? 'opacity-100 visible'
                : 'opacity-0 invisible'
            }`}
          >
            <h3 className="whitespace-nowrap absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full m-0 font-medium text-text-primary text-[1.8vw]">
              {content}
            </h3>
          </div>
        ))}
      </div>

      <div
        id="right-column"
        className={`right-column w-[18%] flex flex-col gap-0 text-right will-change-[filter,opacity] transition-[filter,opacity] duration-500 ${
          isBlurred ? 'blur-md opacity-30' : ''
        }`}
        style={{ alignItems: 'flex-end' }}
      >
        {categories.map((category, index) => (
          <div
            key={index}
            ref={(el) => (categoryRefs.current[index] = el)}
            id={`category-${index}`}
            data-index={index}
            className={`category transition-opacity duration-500 text-text-primary cursor-pointer relative ${
              index === currentSection
                ? 'opacity-100 font-bold active'
                : 'opacity-30 font-bold'
            } hover:opacity-100`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(index);
            }}
            onMouseEnter={() => {
              soundManager.enableAudio();
              soundManager.play('hover');
            }}
          >
            {category}
          </div>
        ))}
      </div>
    </div>
  );
}

