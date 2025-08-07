import FetchDataReportsId from "@/app/[domain]/[lang]/(main)/reports/[id]/fetch-data-reports-id";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary, getReportInfo } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import {
  getInventoryData,
  GETSession,
  getSurgeryProductForecast,
} from "@/utils/api";
import { cookies } from "next/headers";
import { InventoryDataType } from "@/types/forecast";

export default async function Page({
  params,
}: {
  params: { id: string; lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(params.lang);
  const cookieStore = cookies();
  const cookieName = cookieStore.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.name;
  const cookieVAlue = cookieStore.get(
    "ory_session_xenodochialblackek3a2ba0s3",
  )?.value;
  const cookie = cookieName + "=" + cookieVAlue + ";";
  const dataSession = await GETSession(cookie);
  const sessionId = dataSession.id;
  const userId = dataSession?.identity.id;
  const report = await getReportInfo(
    params.id,
    params.lang,
    params.domain.replace("%3A", ":"),
  );
  const PreferenceCardForecast: any[] = await getSurgeryProductForecast(
    params.id,
    params.domain.replace("%3A", ":"),
    sessionId,
    userId,
  );

  const inventoryData: any = await getInventoryData(
    params.id,
    params.domain.replace("%3A", ":"),
    "aggregated",
    sessionId,
    userId,
  );
  const addNAToEmptyProperties = (data: any) => {
    const modifiedData = { ...data };

    for (const key in modifiedData) {
      if (modifiedData[key] === "" || modifiedData[key] === null) {
        modifiedData[key] = "N/A";
      }
    }

    return modifiedData;
  };
  const inventoryDataNonEmpty: InventoryDataType =
    addNAToEmptyProperties(inventoryData);

  return (
    <>
      <DashboardShell>
        <DashboardHeader
          heading={report.name} // dictionary.Reports.ReportDetailbyId.Header
          text={report.description} // dictionary.Reports.ReportDetailbyId.HeaderText
        >
          <CreateButton
            name={dictionary.Reports.ReportDetailbyId.ExtractToCsv}
            params={params.id}
            exportToCsvKey
          />
        </DashboardHeader>
        <FetchDataReportsId
          chartDictonary={dictionary.Product.chart}
          tagDictonary={dictionary.Product.tags}
          DataInventory={inventoryDataNonEmpty}
          ProductDetailsDictonary={dictionary.Product.ProductDetails}
          locale={params.lang}
          PreferenceCardForecast={PreferenceCardForecast}
          addReportTranslation={dictionary.Reports.Reportadd}
          domain={params.domain.replace("%3A", ":")}
          tableTranslation={dictionary.Reports.ReportDetailbyId.ReportTable}
          lang={params.lang}
          id={params.id}
        />
      </DashboardShell>
    </>
  );
}
