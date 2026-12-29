import { cn } from "@/lib/utils";

interface HeroBackgroundWithSkeletonProps {
  src: string;
  scrollY: number;
  className?: string;
}

// The gradient holds the background until the browser can paint the cover.
// Do not gate the first image on hydration or an opacity transition.
const HeroBackgroundWithSkeleton = ({ src, scrollY, className }: HeroBackgroundWithSkeletonProps) => (
  <div aria-hidden="true" className={cn("absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted", className)}>
    <div className="absolute inset-0" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
      <img
        src={src}
        alt=""
        width={1920}
        height={1080}
        {...{ fetchpriority: "high" }}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
    </div>
  </div>
);

export default HeroBackgroundWithSkeleton;
