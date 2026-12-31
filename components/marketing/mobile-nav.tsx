"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_PUBLIC } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Phone and tablet version of the header links. Reads the same NAV_PUBLIC list. */
export function MobileNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Meni"
        className={cn(
          "group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-royal/15 text-royal-900 transition hover:border-royal/30 hover:text-royal",
          className,
        )}
      >
        <Menu className="h-5 w-5 group-data-[state=open]:hidden" aria-hidden />
        <X
          className="hidden h-5 w-5 group-data-[state=open]:block"
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56 bg-white p-2">
        {NAV_PUBLIC.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <DropdownMenuItem key={item.href} asChild>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "min-h-12 px-4 text-base font-extrabold",
                  active ? "text-crimson" : "text-royal-900",
                )}
              >
                {item.label}
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
