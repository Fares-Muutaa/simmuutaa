import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { columnsInventoryOnHand } from "@/components/ui/safetyStock/columns";
import { DataTableSafetyStock } from "@/components/ui/safetyStock/data-table";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { GETSession, getDataInventoryOnHand } from "@/utils/api";
import { cookies } from "next/headers";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";

export const metadata = {
  title: "DemandAMP+ | on Hand",
};

export default async function OnHandPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const { sessionId, userId } = await GetCookieData();
  const dictionary = await getDictionary(lang);
  const dataInventoryOnHand: any[] = await getDataInventoryOnHand(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Inventory.OnHand
  }`;
  console.log(dataInventoryOnHand?.length);
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Inventory.OnHand}
        text="List of product on hand"
      >
        {/*<PostCreateButton />*/}
      </DashboardHeader>
      <div className="flex justify-start">
        {dataInventoryOnHand && (
          <DataTableSafetyStock
            dictonary={dictionary.Product.Table}
            columns={columnsInventoryOnHand}
            data={dataInventoryOnHand}
          />
        )}
      </div>
      <div></div>
    </DashboardShell>
  );
}
