import { DashboardHeader } from "@/components/header";
import AddReportV2 from "@/components/reports/addRportV2";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "DemandAMP+ | Add Reports",
};

export default async function pageAdd({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary["Reports"].Reportadd.Header
  }`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["Reports"].Reportadd.Header}
        text={dictionary["Reports"].Reportadd.HeaderText}
      ></DashboardHeader>
      <AddReportV2
        domain={domain.replace("%3A", ":")}
        addReportTranslation={dictionary.Reports.Reportadd}
        tableTranslation={dictionary.Reports.ReportDetailbyId.ReportTable}
        tableTranslation2={dictionary.DataInisght.DataInisghtTable}
        tagsDictonary={dictionary.Product.tags}
      />
    </DashboardShell>
  );
}
