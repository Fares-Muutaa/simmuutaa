import EditReport from "@/components/reports/editReport";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import React from "react";

async function Page({
  params,
}: {
  params: { id: string; lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(params.lang);

  return (
    <EditReport
      domain={params.domain.replace("%3A", ":")}
      EditTranslation={dictionary.Reports.ReportEdit}
      tableTranslation={dictionary.Reports.ReportDetailbyId.ReportTable}
      id={params.id}
    />
  );
}

export default Page;
