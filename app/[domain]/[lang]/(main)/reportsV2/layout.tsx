import { DashboardNav } from "@/components/nav";
import { ConfigReport, ConfigReportV2, ReportsConfig } from "@/config/reports";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import React from "react";

interface ReportLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale };
}

export default async function ReportLayout({
  children,
  params,
}: ReportLayoutProps) {
  const dictionary = await getDictionary(params.lang);
  const config = ConfigReportV2(dictionary.Reports.sideBarNav, params.lang);

  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px_1fr]">
      <aside className="hidden w-[200px] flex-col md:flex">
        <DashboardNav items={config.sidebarNav} />
      </aside>
      <main className="flex w-full flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
