import { DashboardNav } from "@/components/nav";
import { ConfigInventory } from "@/config/inventory";
import { getDictionary } from "@/get-dictionary";

interface HospitalLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}

export default async function InventoryLayout({
  children,
  params,
}: Readonly<HospitalLayoutProps>) {
  const dictionary = await getDictionary(params.lang);
  const config = ConfigInventory(dictionary.Inventory.sideBarNav, params.lang);

  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px_1fr]">
      <aside className="hidden w-[200px] flex-col md:flex">
        <DashboardNav items={config.sidebarNav} params={params} />
      </aside>
      <main className="flex w-full flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
