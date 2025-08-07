import { FetchArchiveReports } from "@/app/[domain]/[lang]/(main)/reports/archive/fetch-archived-reports";
import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/ui/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

const page = async ({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) => {
  const dictionary = await getDictionary(lang);

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Reports.Archive.Header}
        text={dictionary.Reports.Archive.HeaderText}
      ></DashboardHeader>
      <FetchArchiveReports
        lang={lang}
        domain={domain.replace("%A3", ":")}
        AlertActionTranslation={dictionary.Reports.ReportAction.ActionAlert}
        ReportActionTranslation={dictionary.Reports.ReportAction}
        ArchiveDetails={dictionary.Reports.Archive.ArchiveDetails}
      />
    </DashboardShell>
  );
};

export default page;
