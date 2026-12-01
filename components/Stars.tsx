const STAR = "M12 2.6l2.85 6.03 6.55.86-4.8 4.56 1.22 6.5L12 17.4l-5.82 3.15 1.22-6.5-4.8-4.56 6.55-.86L12 2.6Z";

function Row({ size }: { size: number }) {
  return (
    <span className="flex flex-none gap-[3px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="block flex-none" aria-hidden="true">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  );
}

/** Five-star rating with fractional fill (e.g. 4.9 fills 98% of the row). */
export default function Stars({ value, outOf = 5, size = 16, className = "" }: { value: number; outOf?: number; size?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, (value / outOf) * 100));
  return (
    <span role="img" aria-label={`Rated ${value} out of ${outOf}`} className={`relative inline-flex align-middle ${className}`}>
      <span className="flex opacity-25">
        <Row size={size} />
      </span>
      <span className="absolute inset-y-0 left-0 flex overflow-hidden" style={{ width: `${pct}%` }}>
        <Row size={size} />
      </span>
    </span>
  );
}
