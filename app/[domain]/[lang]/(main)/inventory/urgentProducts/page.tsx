import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import UrgentProdsPage from "@/components/urgentProducts/urgentProductsPage";

export const metadata = {
  title: "DemandAMP+ | Urgent Products",
};

export default async function UrgentProductsPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Inventory.UrgentProducts
  }`;
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Inventory.UrgentProducts}
        text="List of Urgent Products"
      ></DashboardHeader>
      <UrgentProdsPage
        dictionary={dictionary.DataInisght.DataInisghtTable}
        domain={domain.replace("%3A", ":")}
      />
    </DashboardShell>
  );
}
