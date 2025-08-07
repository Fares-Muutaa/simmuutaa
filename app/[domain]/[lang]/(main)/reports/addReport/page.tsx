import AddReport from "@/components/reports/addRport";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export default async function pageAdd({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);

  return (
    <div>
      <AddReport
        domain={domain.replace("%3A", ":")}
        addReportTranslation={dictionary.Reports.Reportadd}
        tableTranslation={dictionary.Reports.ReportDetailbyId.ReportTable}
      />
    </div>
  );
}
