import { Locale } from "@/i18n-config";
import React from "react";

interface ReportLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}
export default async function _tagsLayout({
  children,
  params,
}: ReportLayoutProps) {
  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px_1fr]">
      <aside className="hidden w-[200px] flex-col md:flex"></aside>
      <main className="flex w-full flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
