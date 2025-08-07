import { FetchDataReports } from "@/app/[domain]/[lang]/(main)/reports/fetch-data-reports";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "Reports",
};

export default async function ReportPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["Reports"].Header}
        text={dictionary["Reports"].HeaderText}
      >
        <CreateButton
          name={dictionary["Reports"].AddReport}
          link="reports/addReport"
        />
      </DashboardHeader>
      <FetchDataReports
        lang={lang}
        domain={domain.replace("%A3", ":")}
        AlertActionTranslation={dictionary.Reports.ReportAction.ActionAlert}
        ReportActionTranslation={dictionary.Reports.ReportAction}
        ReportsDetails={dictionary.Reports.ReportsDetails}
      />
    </DashboardShell>
  );
}
