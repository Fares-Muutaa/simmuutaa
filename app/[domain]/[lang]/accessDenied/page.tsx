"use client";

import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import Link from "next/link";

// export const metadata: Metadata = {
//   title: "Login",
//   description: "Login to your account",
// };

export default function AccessDeniedPage() {
  // Rest of your component code...

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div
        onClick={() => {
          window.history.go(-1);
        }}
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute left-4 top-4 cursor-pointer md:left-8 md:top-8",
        )}
      >
        <>
          <Icons.chevronLeft className="mr-2 h-4 w-4" />
          Back
        </>
      </div>
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <Icons.logo className="mx-auto h-6 w-6" />
          <h1 className="text-2xl font-semibold tracking-tight">
            Access Denied
          </h1>
          <p className="text-sm text-muted-foreground">
            you are not authorized to access, please call the administrator
          </p>
          <Link href="/" className={cn(buttonVariants({ variant: "ghost" }))}>
            <>
              back to Dashboard
              <Icons.chevronRight className="ml-2 h-4 w-4" />
            </>
          </Link>
        </div>
        {/*<p className="px-8 text-center text-sm text-muted-foreground">*/}
        {/*  <Link*/}
        {/*    href="/register"*/}
        {/*    className="underline underline-offset-4 hover:text-brand"*/}
        {/*  >*/}
        {/*    Don&apos;t have an account? Sign Up*/}
        {/*  </Link>*/}
        {/*</p>*/}
      </div>
    </div>
  );
}
