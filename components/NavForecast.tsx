"use client";

import { Icons } from "@/components/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SidebarNavItem } from "types";

interface DashboardNavProps {
  items: SidebarNavItem[];
  [key: string]: any;
}

export function DashboardNavForecast({ items }: any) {
  const path = usePathname();

  if (!items?.length) {
    return <></>;
  }

  return (
    <nav className="mb-3 flex flex-row gap-2">
      {items.map((item: any, index: number) => {
        const Icon = Icons[item.icon || "arrowRight"];
        return (
          item.href && (
            <Link key={index} href={item.disabled ? "/" : item.href}>
              <span
                className={cn(
                  "group flex w-full items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                  path === item.href ? "bg-accent" : "bg-transparent",
                  item.disabled ? "cursor-not-allowed opacity-80" : "",
                )}
              >
                <Icon className="mr-2 h-4 w-4" />
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="block w-[175px] truncate">
                        {item.title}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{item.title}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </span>
            </Link>
          )
        );
      })}
    </nav>
  );
}
