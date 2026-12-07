import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  from: string;
  to: string;
  angle?: number;
  className?: string;
  transitionName?: string;
  image?: { src: string; alt: string };
  /** Decorative fine grid that reads as "image placeholder" without copying anyone's photo. */
  texture?: boolean;
  children?: React.ReactNode;
};

export function CoverPlaceholder({ from, to, angle = 135, className, transitionName, image, texture = true, children }: Props) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-[12px]", className)}
      data-project-cover={transitionName}
      style={transitionName ? { viewTransitionName: transitionName } : undefined}
      aria-hidden={image || children ? undefined : true}
    >
      <div
        className="absolute inset-0 transition-transform duration-[240ms] ease-out motion-safe:group-hover:scale-[1.035]"
        style={{ backgroundImage: `linear-gradient(${angle}deg, ${from} 0%, ${to} 100%)` }}
        aria-hidden={image ? undefined : true}
      >
        {image && <Image src={image.src} alt={image.alt} fill className="object-cover" />}
        {!image && texture && (
          <div
            className="absolute inset-0 opacity-[0.18] mix-blend-soft-light"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        )}
        {!image && <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_0%,rgba(255,255,255,0.22),transparent_60%)]" />}
      </div>
      {children}
    </div>
  );
}
