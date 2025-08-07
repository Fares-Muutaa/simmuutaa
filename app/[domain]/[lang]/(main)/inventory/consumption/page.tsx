import ConsumptionPage from "@/components/consumption/consumptionPage";
import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "DemandAMP+ | on Hand",
};

export default async function ConsumpPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
  // const dataInventoryConsumption: any[] = await getDataInventoryConsumption(
  //   domain.replace("%3A", ":")
  // );
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Inventory.Consumption
  }`;
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Inventory.Consumption}
        text="List of consumption"
      >
        {/*<PostCreateButton />*/}
      </DashboardHeader>
      <ConsumptionPage
        dictionary={dictionary.DataInisght.DataInisghtTable}
        domain={domain.replace("%3A", ":")}
      />
      {/*<div className="flex justify-start">*/}
      {/*    {dataInventoryConsumption && (*/}
      {/*        <DataTableConsumption*/}
      {/*            dictonary={dictionary.Product.Table}*/}
      {/*            columns={columnsInventoryConsumption}*/}
      {/*            data={dataInventoryConsumption}*/}
      {/*        />*/}
      {/*    )}*/}
      {/*</div>*/}
    </DashboardShell>
  );
}
