import FetchDataReportsId from "@/app/[domain]/[lang]/(main)/reportsV2/[id]/fetch-data-reports-id";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary, getReportInfo } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import {
  getHospitalDatasubhealth,
  getInventoryData,
  GETSession,
  getSurgeryProductForecast,
} from "@/utils/api";
import { Hospital, InventoryDataType } from "@/types/forecast";
import { addNAToEmptyProperties } from "@/utils";
import { cookies } from "next/headers";

export const metadata = {
  title: "DemandAMP+ | Report",
};

export default async function Page({
  params,
}: Readonly<{
  params: { id: string; lang: Locale; domain: string };
}>) {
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
  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";
  const report = await getReportInfo(params.id, params.lang, domain);
  const PreferenceCardForecast: any[] = await getSurgeryProductForecast(
    params.id,
    domain,
    sessionId,
    userId,
  );
  metadata.title = `DemandAMP+ | ${params.domain
    .split(".")[0]
    ?.toUpperCase()} - ${report.name}`;

  const inventoryData: any = await getInventoryData(
    params.id,
    domain,
    "",
    sessionId,
    userId,
  );
  const inventoryDataNonEmpty: InventoryDataType =
    addNAToEmptyProperties(inventoryData);

  const dataHospital: Hospital = await getHospitalDatasubhealth(
    subdomain,
    sessionId,
    userId,
  );

  return (
    <DashboardShell>
      <DashboardHeader
        heading={report.name} // dictionary.Reports.ReportDetailbyId.Header
        text={report.description} // dictionary.Reports.ReportDetailbyId.HeaderText
      >
        <CreateButton
          name={dictionary.Reports.ReportDetailbyId.ExtractToCsv}
          params={params.id}
          domain={params.domain.replace("%3A", ":")}
          exportToCsvKey
        />
      </DashboardHeader>
      <FetchDataReportsId
        chartDictonary={dictionary.Product.chart}
        tagsDictonary={dictionary.Product.tags}
        DataInventory={inventoryDataNonEmpty}
        ProductDetailsDictonary={dictionary.Product.ProductDetails}
        PreferenceCardForecast={PreferenceCardForecast}
        domain={params.domain.replace("%3A", ":")}
        locale={params.lang}
        subdomain={subdomain}
        tableTranslation={dictionary.Reports.ReportDetailbyId.ReportTable}
        tableTranslation2={dictionary.DataInisght.DataInisghtTable}
        addReportTranslation={dictionary.Reports.Reportadd}
        hospitaltype={dataHospital.type ?? "hospital"}
        id={params.id}
        sessionId={sessionId}
        userId={userId}
      />
    </DashboardShell>
  );
}
