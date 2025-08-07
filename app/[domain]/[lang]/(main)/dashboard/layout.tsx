import DashboardAside from "@/components/DashboardAside";
import { dashboardConfig } from "@/config/dashboard";
import { Locale } from "@/i18n-config";

interface DashboardLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}

export default async function DashboardLayout({
  children,
  params,
}: Readonly<DashboardLayoutProps>) {
  const { lang, domain } = params;
  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px_1fr]">
      <aside className="hidden w-[200px] flex-col md:flex">
        <DashboardAside
          defaultSidebarNav={dashboardConfig.sidebarNav}
          lang={lang}
          params={params}
          domain={domain.replace("%3A", ":")}
        />
      </aside>
      <main className="flex w-full flex-col overflow-hidden">{children}</main>
    </div>
  );
}
