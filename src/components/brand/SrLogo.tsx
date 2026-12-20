import React from "react";
import Image from "next/image";

interface SrLogoProps {
  variant?: "horizontal" | "compact" | "mark";
  theme?: "light" | "dark";
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Official SR SOLUTIONS logo component preserving the exact original artwork
 * inside a clean rounded-corner frame, clearly visible across light mode,
 * dark mode, browser dark extensions, desktop, and mobile.
 */
export function SrLogo({
  variant = "horizontal",
  theme = "light",
  className = "",
  size = "md",
}: SrLogoProps) {
  const isCompact = variant === "mark" || variant === "compact";

  const src = isCompact
    ? "/brand/sr-logo-crest-mark.png"
    : "/brand/sr-logo-crest.png";
  const imgWidth = isCompact ? 572 : 1528;
  const imgHeight = 528;
  const altText = isCompact ? "SR SOLUTIONS monogram" : "SR SOLUTIONS";

  const heightClass = isCompact
    ? size === "sm"
      ? "h-8 sm:h-9"
      : size === "lg"
        ? "h-12 sm:h-14"
        : "h-10 sm:h-11"
    : size === "sm"
      ? "h-9 sm:h-10 md:h-11"
      : size === "lg"
        ? "h-13 sm:h-16"
        : "h-11 sm:h-13";

  const radiusClass = isCompact ? "rounded-lg" : "rounded-xl";
  const surfaceClass =
    theme === "dark" ? "sr-logo-frame-dark" : "sr-logo-frame-light";

  return (
    <span
      className={`inline-flex shrink-0 max-w-full items-center overflow-hidden bg-[#061125] ${radiusClass} ${surfaceClass} ${className}`}
    >
      <Image
        src={src}
        alt={altText}
        width={imgWidth}
        height={imgHeight}
        unoptimized
        priority
        data-nopin="nopin"
        className={`${heightClass} w-auto max-w-full object-contain sr-logo-img`}
      />
    </span>
  );
}
