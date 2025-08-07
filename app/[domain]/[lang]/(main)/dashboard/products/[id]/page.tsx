import { DashboardShell } from "@/components/shell";
import ProductsForecastDetails from "@/components/ui/Forecast";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import {
  getBbHospitals,
  getHospitalDatasubhealth,
  getreplenishmentData,
  getSurgeryProductForecast,
} from "@/utils/api";
import * as React from "react";
import {
  ReplenishmentDataType,
  PreferenceCardForecast,
  Hospital,
} from "@/types/forecast";
import { BdHospitalDto } from "@/types";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";

export const metadata = {
  title: "DemandAMP+ | Forecast",
};
export default async function ProductsFsctDetails({
  params,
}: Readonly<{
  params: Readonly<{ id: string; lang: Locale; domain: string }>;
}>) {
  const { sessionId, userId } = await GetCookieData();
  let id_product = params.id;
  const dictionary = await getDictionary(params.lang);
  const data: ReplenishmentDataType[] = await getreplenishmentData(
    params.id,
    params.domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  const PreferenceCardForecast: PreferenceCardForecast[] =
    await getSurgeryProductForecast(
      params.id,
      params.domain.replace("%3A", ":"),
      sessionId,
      userId,
    );

  metadata.title = `DemandAMP+ | ${params.domain
    .split(".")[0]
    ?.toUpperCase()} - ${
    dictionary.Product.ProductDetails.Forecasts
  } · ${id_product}
  `;

  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";
  const dataHospital: Hospital = await getHospitalDatasubhealth(
    subdomain,
    sessionId,
    userId,
  );
  let dataHospitalsubhealth: BdHospitalDto[] | null;

  if (dataHospital?.type === "provider") {
    dataHospitalsubhealth = await getBbHospitals(subdomain, sessionId, userId);
  } else {
    dataHospitalsubhealth = null;
  }

  return (
    <DashboardShell>
      {/*  <ForecastSelectSite*/}
      {/*    fetchedSites={sites}*/}
      {/*    site_prod={site_prod}*/}
      {/*    locale={params.lang}*/}
      {/*    ProductId={id_product}*/}
      {/*    domain={params.domain.replace("%3A", ":")}*/}
      {/*/>*/}
      <ProductsForecastDetails
        ReplenishmentDictonary={dictionary.Product.ProductDetails.Replenishment}
        ReplenishmentDatas={data}
        dictonary={dictionary.Product.Table}
        InventoryDictonary={dictionary.Product.ProductDetails.Inventory}
        ProductDetailsDictonary={dictionary.Product.ProductDetails}
        ProductId={id_product}
        domain={params.domain.replace("%3A", ":")}
        PreferenceCardForecast={PreferenceCardForecast}
        locale={params.lang}
        chartDictonary={dictionary.Product.chart}
        tagDictonary={dictionary.Product.tags}
        hospitaltype={dataHospital?.type ?? "hospital"}
        dataHospitalsubhealth={dataHospitalsubhealth ?? null}
        sessionId={sessionId}
        userId={userId}
      />
    </DashboardShell>
  );
}
