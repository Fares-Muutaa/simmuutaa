import EditReportV2 from "@/components/reports/editReportV2";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import React from "react";

export const metadata = {
  title: "DemandAMP+ | Edit Reports",
};

async function Page({
  params,
}: {
  params: { id: string; lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(params.lang);

  metadata.title = `DemandAMP+ | ${params.domain
    .split(".")[0]
    ?.toUpperCase()} - ${dictionary.Reports.ReportEdit.Header}`;

  return (
    <EditReportV2
      domain={params.domain.replace("%3A", ":")}
      EditTranslation={dictionary.Reports.ReportEdit}
      tableTranslation={dictionary.Reports.ReportDetailbyId.ReportTable}
      tagsDictonary={dictionary.Product.tags}
      id={params.id}
    />
  );
}

export default Page;
