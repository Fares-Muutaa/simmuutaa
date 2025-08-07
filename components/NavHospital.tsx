"use client";

import { Icons } from "@/components/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getCurrentUserRoles } from "@/lib/session";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SidebarNavItem } from "types";
import Loader from "./loader";
import { Separator } from "ui";

interface DashboardNavProps {
  items: SidebarNavItem[];
  UserItems: SidebarNavItem[];
  [key: string]: any;
  type: string;
}

export function DashboardNavHospital({ items, UserItems, type }: any) {
  const path = usePathname();
  const [roles, setRole] = useState(null); // Initialize state with null
  const [isLoading, setIsLoading] = useState(true); // Add a loading state

  useEffect(() => {
    getCurrentUserRoles()
      .then((user) => {
        if (user) {
          setRole(user?.roles);
        }
      })
      .catch((e) => {
        console.log(e.message);
      });
  }, []); // Only run this effect once to fetch user roles

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false); // After 2 seconds, set isLoading to false
    }, 1500); // 2 seconds (2000 milliseconds)

    return () => clearTimeout(timer); // Cleanup the timer on component unmount
  }, []);

  if (isLoading) {
    // Display a loading message or spinner while waiting
    return (
      <div>
        <Loader />
      </div>
    );
  }

  if (!items?.length) {
    return <></>;
  }

  let filteredData = items; // Initialize filteredData with all items

  if (roles === "user") {
    // If the user role is "user," filter the items
    filteredData = items.filter(
      (item: any) =>
        item.title !== "Groups" &&
        item.title !== "Users" &&
        item.title !== "Groupes" &&
        item.title !== "Utilisateurs",
    );
  }
  if (type !== "provider") {
    filteredData = items.filter(
      (item: any) => item.title !== "Hospitals" && item.title !== "Hôpitaux",
    );
  }

  return (
    <nav className="grid items-start gap-2">
      {filteredData.map((item: any, index: number) => {
        const Icon = Icons[item.icon || "arrowRight"];
        return (
          item.href && (
            <Link key={index} href={item.disabled ? "/" : item.href}>
              <span
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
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
