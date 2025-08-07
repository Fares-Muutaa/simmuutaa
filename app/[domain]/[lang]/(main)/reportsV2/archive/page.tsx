import { FetchArchiveReports } from "@/app/[domain]/[lang]/(main)/reportsV2/archive/fetch-archived-reports";
import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/ui/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "DemandAMP+ | Reports",
};

const page = async ({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) => {
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Reports.Archive.Header
  }`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Reports.Archive.Header}
        text={dictionary.Reports.Archive.HeaderText}
      ></DashboardHeader>
      <FetchArchiveReports
        lang={lang}
        domain={domain.replace("%3A", ":")}
        AlertActionTranslation={dictionary.Reports.ReportAction.ActionAlert}
        ReportActionTranslation={dictionary.Reports.ReportAction}
        ArchiveDetails={dictionary.Reports.Archive.ArchiveDetails}
      />
    </DashboardShell>
  );
};

export default page;
