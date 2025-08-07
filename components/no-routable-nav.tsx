"use client";

import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SidebarNavItem } from "types";

interface NoRoutableNavProps {
  items: SidebarNavItem[];
  setTableName: any;
}

export function NoRoutableNav({ items, setTableName }: NoRoutableNavProps) {
  const path = usePathname();
  const [selected, setSelected] = useState<string>("Product");
  if (!items?.length) {
    return null;
  }

  return (
    <nav className="mt-20 grid items-start gap-2">
      {items.map((item, index) => {
        const Icon = Icons[item.icon || "arrowRight"];
        return (
          item.href && (
            <Link
              key={index}
              href={item.disabled ? "/" : item.href}
              onClick={() => {
                setSelected(item.title);
                setTableName && setTableName(item.title);
              }}
            >
              <span
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                  selected === item.title ? "bg-accent" : "bg-transparent",
                  item.disabled ? "cursor-not-allowed opacity-80" : "",
                )}
              >
                <Icon className="mr-2 h-4 w-4" />
                <span>{item.title.split(/(?=[A-Z])/).join(" ")}</span>
              </span>
            </Link>
          )
        );
      })}
    </nav>
  );
}
