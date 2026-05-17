import Image from "next/image";
import { getCategoryImage } from "@/lib/image-assets";
import { cn } from "@/lib/utils";

export function CategoryImage({
  slug,
  className,
  priority = false,
}: {
  slug: string;
  className?: string;
  priority?: boolean;
}) {
  const image = getCategoryImage(slug);

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes="(min-width: 1024px) 112px, 35vw"
      className={cn("object-cover", className)}
      priority={priority}
    />
  );
}
