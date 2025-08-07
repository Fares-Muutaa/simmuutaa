import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "DemandAMP+ | Data Insights",
};
interface ReportLayoutProps {
  params: { lang: Locale; domain: string };
}
export default async function DataInghtsPage({
  params,
}: Readonly<ReportLayoutProps>) {
  const dictionary = await getDictionary(params.lang);
  metadata.title = `DemandAMP+ | ${params.domain
    .split(".")[0]
    ?.toUpperCase()} - ${dictionary.DataInisght.Header}`;
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.DataInisght.Header}
        text={dictionary.DataInisght.HeaderText}
      ></DashboardHeader>
      <div></div>
    </DashboardShell>
  );
}
