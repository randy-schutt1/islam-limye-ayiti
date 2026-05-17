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
    sm: "h-10 w-[154px]",
    md: "h-14 w-[216px]",
    lg: "h-20 w-[304px]",
  } as const;

  return (
    <Image
      src="/logo.svg"
      alt="Islam Limyè Ayiti"
      width={278}
      height={72}
      className={cn(
        "block object-contain",
        sizes[size],
        dark && "brightness-0 invert",
        className,
      )}
    />
  );
}
