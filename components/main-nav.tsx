"use client";

import { Icons } from "@/components/icons";
import { MobileNav } from "@/components/mobile-nav";
import { Skeleton } from "@/components/ui/skeleton";
import { Locale } from "@/i18n-config";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import * as React from "react";
import { useEffect, useState } from "react";
import { MainNavItem, NavItem } from "types";

interface MainNavProps {
  items?: MainNavItem[];
  children?: React.ReactNode;
  lang: Locale;
  dictionary: {
    "Data Management"?: string;
    Hospital: string;
    DataInsights: string;
    Reports: string;
    Documentation: string;
    Support: string;
    "Health System": string;
    Forecast: string;
    Products: string;
    Forecasts: string;
    Inventory: string;
    AddReport: string;
    ArchivedReports: string;
    noResultsFound: string;
    searchText: string;
    search: string;
    commandOrSearch: string;
  };
}

export function MainNav({ items, children, dictionary, lang }: MainNavProps) {
  const segment = useSelectedLayoutSegment();
  const [showMobileMenu, setShowMobileMenu] = React.useState<boolean>(false);
  const { theme, resolvedTheme } = useTheme();
  const replacementObject: { [key: string]: string } = dictionary;

  const translatedItem: any = items?.map((item) => ({
    ...item,
    title: replacementObject[item.title] || item.title,
  }));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // console.log("theme system", systemTheme);

  return (
    <div className="flex gap-6 md:gap-10">
      {/*<Link*/}
      {/*  href={`/${lang}/dashboard`}*/}
      {/*  className="inline-block text-black sm:hidden md:inline-block"*/}
      {/*>*/}
      {/*  <Image*/}
      {/*    src="/demandamp_logo.webp"*/}
      {/*    width={170}*/}
      {/*    height={24}*/}
      {/*    alt={" demandAMP +"}*/}
      {/*  />*/}
      {/*</Link>*/}
      {/*<div*/}
      {/*  className="rounded-full pt-1 dark:bg-white"*/}
      {/*  // style={{*/}
      {/*  //   filter: theme === "dark" ? "invert(1)" : "invert(0)",*/}
      {/*  // }}*/}
      {/*>*/}
      {/*  <Link*/}
      {/*    href={`/${lang}/dashboard`}*/}
      {/*    className="inline-block text-black sm:hidden md:inline-block"*/}
      {/*  >*/}
      {/*    <Image*/}
      {/*      src="/demandamp_logo.png"*/}
      {/*      width={170}*/}
      {/*      height={24}*/}
      {/*      alt={" demandAMP +"}*/}
      {/*    />*/}
      {/*  </Link>*/}
      {/*</div>*/}
      {!mounted ? (
        <Skeleton className="hidden h-[24px] w-[170px] rounded-full md:inline-block" />
      ) : (
        <Link
          href={`/${lang}/dashboard`}
          className="hidden text-black md:inline-block"
        >
          <Image
            src={
              theme === "dark" ||
              // systemTheme === "dark" ||
              resolvedTheme === "dark"
                ? "/demandamp_logo_dark.png"
                : "/demandamp_logo.png"
            }
            width={170}
            height={24}
            alt={"demandAMP +"}
          />
        </Link>
      )}
      {translatedItem?.length ? (
        <nav className="hidden gap-6 md:flex">
          {translatedItem?.map((item: any, index: number) => (
            <Link
              key={index}
              href={item.disabled ? "#" : `/${lang}${item.href}`}
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className={cn(
                "flex items-center text-lg font-medium transition-colors hover:text-foreground/80 sm:text-sm",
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
      ) : null}
      <button
        className="flex items-center space-x-2 md:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <Icons.close /> : <Icons.logo />}
        <span className="font-bold">Menu</span>
      </button>
      {showMobileMenu && items && (
        <MobileNav
          segment={segment}
          items={translatedItem as NavItem[]}
          lang={lang}
          setShowMobileMenu={setShowMobileMenu}
          showMobileMenu={showMobileMenu}
        >
          {children}
        </MobileNav>
      )}
    </div>
  );
}
