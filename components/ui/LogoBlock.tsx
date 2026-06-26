import Image from "next/image";
import { cn } from "@/lib/utils/cn";

interface LogoBlockProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** Wrap in white bg container for logos with dark text (not transparent) */
  lightBg?: boolean;
  className?: string;
  containerClassName?: string;
}

export function LogoBlock({
  src,
  alt,
  width = 160,
  height = 60,
  lightBg = false,
  className,
  containerClassName,
}: LogoBlockProps) {
  if (lightBg) {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center bg-white rounded-lg px-3 py-2",
          containerClassName
        )}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={cn("object-contain", className)}
          style={{ maxWidth: width, height: "auto" }}
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={cn("object-contain", className)}
      style={{ maxWidth: width, height: "auto" }}
    />
  );
}
