import { Skeleton } from "@/components/ui/skeleton";
import { useLockBody } from "@/hooks/use-lock-body";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { useEffect, useState } from "react";
import { MainNavItem } from "types";
import { v4 as uuidv4 } from "uuid";
interface MobileNavProps {
  items: MainNavItem[];
  children?: React.ReactNode;
  [key: string]: any;
}

export function MobileNav({
  segment,
  items,
  children,
  lang,
  setShowMobileMenu,
  showMobileMenu,
}: Readonly<MobileNavProps>) {
  useLockBody();
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      // onPointerOutCapture={() => setShowMobileMenu(false)}
      className={cn(
        "fixed inset-0 top-16 z-50 grid h-[calc(100vh-4rem)] grid-flow-row auto-rows-max overflow-auto p-6 pb-32 shadow-md animate-in slide-in-from-bottom-80 md:hidden",
      )}
    >
      <div className="relative z-20 grid gap-6 rounded-md bg-popover p-4 text-popover-foreground shadow-md">
        {/*<Link href={`/${lang}/dashboard`}>*/}
        {/*  <Image*/}
        {/*    src="/demandamp_logo.webp"*/}
        {/*    width={170}*/}
        {/*    height={24}*/}
        {/*    alt={"logo image"}*/}
        {/*  />*/}
        {/*</Link>*/}
        {!mounted ? (
          <Skeleton className="h-[24px] w-[170px] rounded-full" />
        ) : (
          <Link
            href={`/${lang}/dashboard`}
            className="inline-block text-black sm:hidden md:inline-block"
          >
            <Image
              src={
                theme === "dark" ||
                // || systemTheme === "dark"
                resolvedTheme === "dark"
                  ? "/demandamp_logo_dark.png"
                  : "/demandamp_logo.png"
              }
              width={170}
              height={24}
              alt={" demandAMP +"}
            />
          </Link>
        )}

        <nav className="grid grid-flow-row auto-rows-max text-sm">
          {items.map((item) => (
            <Link
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              key={uuidv4()}
              href={item.disabled ? "#" : `/${lang}${item.href}`}
              className={cn(
                "flex w-full items-center rounded-md p-2 text-sm font-medium hover:underline",
                item.href.startsWith(`/${segment}`)
                  ? "text-foreground"
                  : "text-foreground/60",
                item.disabled && "cursor-not-allowed opacity-80",
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}
