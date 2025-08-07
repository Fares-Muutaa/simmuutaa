// layout.tsx
import { DashboardNavDataManagement } from "@/components/ui/NavDataManagement";
import {
  ConfigDataManagement,
  ConfigDataManagementUser,
} from "@/config/dataManagement";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

interface DataManagementLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale };
}

export default async function DataManagementLayout({
  children,
  params,
}: DataManagementLayoutProps) {
  const dictionary = await getDictionary(params.lang);
  const config = ConfigDataManagement(
    dictionary.DataManagement.sideBarNav,
    params.lang,
  );
  const configUser = ConfigDataManagementUser(
    dictionary.DataManagement.sideBarNav,
    params.lang,
  );

  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px,1fr] ">
      <aside className="hidden flex-col md:flex">
        <DashboardNavDataManagement
          UserItems={configUser.sidebarNav}
          items={config.sidebarNav}
        />
      </aside>
      <main className="flex w-full flex-1 flex-col overflow-hidden ">
        {children}
      </main>
    </div>
  );
}
