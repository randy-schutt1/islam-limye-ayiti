import Image from "next/image";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "onLight" | "onDark";
  size?: "sm" | "md" | "lg";
};

export function Logo({
  className,
  variant = "onLight",
  size = "md",
}: LogoProps) {
  const dark = variant === "onDark";
  const sizes = {
    sm: "h-14 w-14",
    md: "h-[4.75rem] w-[4.75rem]",
    lg: "h-28 w-28",
  } as const;

  return (
    <Image
      src="/logo.svg"
      alt="Islam La Lumière d’Haïti"
      width={520}
      height={520}
      className={cn(
        "block object-contain",
        sizes[size],
        dark && "brightness-0 invert",
        className,
      )}
    />
  );
}
