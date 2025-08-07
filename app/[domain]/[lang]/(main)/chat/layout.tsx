import { Locale } from "@/i18n-config";
import React from "react";

interface ReportLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}
export default async function chatLayout({ children }: ReportLayoutProps) {
  return (
    <>
      <main className="flex-1 pb-8">{children}</main>
    </>
    // <div className="grid flex-1">
    //     {/*<aside className="hidden flex-col w-[200px] md:flex">*/}
    //     {/*    <h1>Lorem ipsum dolor sit amet.</h1>*/}
    //     {/*    /!*<DashboardNav items={ReportsConfig.sidebarNav} />*!/*/}
    //     {/*</aside>*/}
    //     <main>
    //         {children}
    //     </main>
    // </div>
  );
}
