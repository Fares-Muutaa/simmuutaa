import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import DataInsightsPage from "@/components/ui/DataInsightPage";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { cookies } from "next/headers";
import { GETSession } from "@/utils/api";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";

type SideBarData = {
  Product: string;
  Forecast: string;
  SupplierProduct: string;
  Supplier: string;
  Parex: string;
  All_Items: string;
  Cathlab: string;
  ProductForecast: string;
  ProductOrderHistory: string;
  Site: string;
  Store: string;
};
export const metadata = {
  title: "DemandAMP+",
};
export default async function FetchDataInsights({
  params,
}: {
  params: { table: string; lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(params.lang);
  const { sessionId, userId } = await GetCookieData();

  const heading =
    dictionary.DataInisght?.SideBar?.[params.table as keyof SideBarData] ||
    params.table.split(/(?=[A-Z][a-z])/).join(" ");
  metadata.title = `DemandAMP+ | ${params.domain
    .split(".")[0]
    ?.toUpperCase()} - ${dictionary.DataInisght.DataInsights} · ${heading}`;
  return (
    <DashboardShell>
      <DashboardHeader
        heading={heading}
        text={dictionary.DataInisght.browsedata}
      ></DashboardHeader>
      <DataInsightsPage
        sessionId={sessionId}
        userId={userId}
        params={{ ...params, domain: params.domain.replace("%3A", ":") }}
        tableTranslation={dictionary.DataInisght.DataInisghtTable}
      />
    </DashboardShell>
  );
}
