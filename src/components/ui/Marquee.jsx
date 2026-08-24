/**
 * Seamless infinite marquee. Renders two copies of the children in a
 * flex track and animates the track by -50% (pure CSS transform → GPU).
 * Pauses on hover; respects reduced motion via the CSS media query.
 */
export default function Marquee({
  children,
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  className = '',
}) {
  return (
    <div
      className={`group relative flex w-full overflow-hidden ${className}`}
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div
        className={`flex w-max shrink-0 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} ${
          pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''
        }`}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
