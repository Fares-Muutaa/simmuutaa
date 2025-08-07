"use client";

import { UserNav } from "@/app/[domain]/[lang]/(main)/layout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/components/user-avatar";
import { Locale } from "@/i18n-config";
import { getCurrentUser } from "@/lib/session";
import { LogoutLink } from "@/pkg/hooks";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as React from "react";

interface MainNavProps {
  lang: Locale;
}

export default function UserAccountNav({ lang }: MainNavProps) {
  const router = useRouter();
  const onLogout = LogoutLink();
  const [open, setOpen] = useState<boolean>(false);
  const [userNav, setUserNav] = useState<UserNav | undefined>();
  useEffect(() => {
    getCurrentUser()
      .then((user: any) => {
        if (user) {
          setUserNav(user);
        } else {
          router.push("/login");
        }
      })
      .catch((e: any) => {
        console.log(e.message);
      });
  }, [router]);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        className="outline-none"
        onPointerOverCapture={() => {
          setOpen(!open);
        }}
        onClick={() => {
          setOpen(!open);
        }}
      >
        <UserAvatar
          className="outline-none"
          user={{ name: userNav?.name || null, image: userNav?.image || null }}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        onPointerOverCapture={() => {
          setOpen(true);
        }}
        onPointerOutCapture={() => {
          setOpen(false);
        }}
      >
        <div className="flex items-center justify-start gap-2 p-2">
          <div className="flex flex-col space-y-1 leading-none">
            <p className="font-medium"> {userNav?.name}</p>
            <p className="text-muted-foreground w-[200px] truncate text-sm">
              {userNav?.email}
            </p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={`/${lang}/dashboard`}>Dashboard</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={`/${lang}/profile/settings`}>Settings</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild disabled={false}>
          <Link href={`/${lang}/docs`}>Documentation</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild disabled={false}>
          <Link href={`/${lang}/docs/updates`}>What&apos;s new</Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            // className="flex items-center text-lg font-medium text-foreground/60 transition-colors hover:text-foreground/80 sm:text-sm"
            href="https://muutaa.com/support/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Support
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout}>
          Log out
          <DropdownMenuShortcut>⌥⇧Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
