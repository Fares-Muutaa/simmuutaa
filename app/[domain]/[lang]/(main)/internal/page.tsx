import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

interface PreferenceCard {
  order_id: number;
  order_date: string;
  total_amount: string;
  PhysicianProtocolId: number;
  Price: string;
  Localisation: string;
  ProductDescAppro: string;
  ProductDescBloc: string;
  Productfamily: string;
  Section: string;
  StorageUnit: string;
  Unit: string;
  ProductCode: string;
}
interface PrefCardLayoutProps {
  params: { lang: Locale; domain: string };
}
export const metadata = {
  title: "DemandAMP+",
};
export default async function DataInghtsPage({
  params,
}: Readonly<PrefCardLayoutProps>) {
  const dictionary = await getDictionary(params.lang);
  metadata.title = `DemandAMP+ | ${params.domain
    .split(".")[0]
    ?.toUpperCase()} - ${dictionary["PreferenceCard"].Header}`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["PreferenceCard"].Header}
        text={dictionary["PreferenceCard"].HeaderText}
      ></DashboardHeader>
      <div></div>
    </DashboardShell>
  );
}
