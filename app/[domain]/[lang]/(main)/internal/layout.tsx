import { DashboardNav } from "@/components/nav";
import { ConfigPreferenceCard } from "@/config/preferenceCard";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

interface DashboardLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}

export default async function PreferenceCardsLayout({
  children,
  params,
}: Readonly<DashboardLayoutProps>) {
  const dictionary = await getDictionary(params.lang);
  const config = ConfigPreferenceCard(
    dictionary.PreferenceCard.sideBarNav,
    params.lang,
  );

  // overflow-hidden rounded-md border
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
