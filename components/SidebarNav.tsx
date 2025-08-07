// SidebarNav.tsx
"use client";
import React from "react";

import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SidebarNavItem } from "types";

interface SidebarNavProps {
  sites: number[];
}

export function SidebarNav({ sites }: SidebarNavProps) {
  const path = usePathname();

  if (!sites?.length) {
    return null;
  }

  return (
    <nav className="grid items-start gap-2">
      {sites.map((item: any, index: number) => {
        const Icon = Icons[item.icon || "arrowRight"];
        return (
          item.href && (
            <Link key={index} href={item.href}>
              {" "}
              {/* Ajoutez item.href comme URL */}
              <span
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                  path === item.href ? "bg-accent" : "bg-transparent",
                  item.disabled ? "cursor-not-allowed opacity-80" : "",
                )}
              >
                <Icon className="mr-2 h-4 w-4" />
                <span>{item}</span>{" "}
                {/* Utilisez item.label ou autre propriété pour le texte */}
              </span>
            </Link>
          )
        );
      })}
    </nav>
  );
}
export default SidebarNav;
