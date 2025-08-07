import { FetchDataReports } from "@/app/[domain]/[lang]/(main)/reportsV2/fetch-data-reports";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "DemandAMP+ | Reports",
};

export default async function ReportPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary["Reports"].Header
  }`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["Reports"].Header}
        text={dictionary["Reports"].HeaderText}
      >
        <CreateButton
          name={dictionary["Reports"].AddReport}
          link="reportsV2/addReport"
        />
      </DashboardHeader>
      <FetchDataReports
        lang={lang}
        domain={domain.replace("%3A", ":")}
        AlertActionTranslation={
          dictionary.Reports.ReportAction.ActionAlert as any
        }
        ReportActionTranslation={dictionary.Reports.ReportAction}
        ReportsDetails={dictionary.Reports.ReportsDetails}
      />
    </DashboardShell>
  );
}
