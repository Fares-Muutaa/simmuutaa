import { DashboardShell } from "@/components/shell";
import ProductsForecastDetails from "@/components/ui/ForecastSite";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { addNAToEmptyProperties } from "@/utils";
import {
  getBbHospitals,
  getHospitalDatasubhealth,
  getInventoryData,
  getreplenishmentData,
  GETSession,
  getSurgeryProductForecast,
} from "@/utils/api";
import {
  Hospital,
  InventoryDataType,
  ReplenishmentDataType,
} from "@/types/forecast";
import { BdHospitalDto } from "@/types";
import { cookies } from "next/headers";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";

export type PreferenceCardForecast = {
  id: number;
  created: Date;
  updated_at: Date;
  grm_original: string;
  date: Date; // Make sure it matches the nullable definition in the entity
  quantity: string;
};

export default async function ProductsDetais({
  params,
}: {
  params: Readonly<{ site: string; lang: Locale; domain: string; id: string }>;
}) {
  let id_product = params.id;
  let site = decodeURIComponent(params.site);
  const { sessionId, userId } = await GetCookieData();
  const dictionary = await getDictionary(params.lang);
  const data: ReplenishmentDataType[] = await getreplenishmentData(
    params.id,
    params.domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  const inventoryData: InventoryDataType = await getInventoryData(
    params.id,
    params.domain.replace("%3A", ":"),
    site,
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

  const inventoryDataNonEmpty: InventoryDataType =
    addNAToEmptyProperties(inventoryData);

  let ReplenishmentData: ReplenishmentDataType;
  // replenishment for actual date or most near to actual date
  ReplenishmentData = addNAToEmptyProperties(
    data
      ?.filter(
        (item: any) => item.site === site && new Date() >= new Date(item.Date),
      )
      ?.sort((a: any, b: any) =>
        a.Date < b.Date ? 1 : b.Date < a.Date ? -1 : 0,
      )?.[0] ||
      data?.sort((a: any, b: any) =>
        a.Date < b.Date ? 1 : b.Date < a.Date ? -1 : 0,
      )?.[0],
  );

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

  if (dataHospital.type === "provider") {
    dataHospitalsubhealth = await getBbHospitals(subdomain, sessionId, userId);
  } else {
    dataHospitalsubhealth = null;
  }

  // console.log("PreferenceCardForecast", PreferenceCardForecast)
  return (
    <DashboardShell>
      <ProductsForecastDetails
        ReplenishmentDictonary={dictionary.Product.ProductDetails.Replenishment}
        ReplenishmentData={ReplenishmentData}
        ReplenishmentDatas={data}
        dictonary={dictionary.Product.Table}
        DataInventory={inventoryDataNonEmpty}
        InventoryDictonary={dictionary.Product.ProductDetails.Inventory}
        ProductDetailsDictonary={dictionary.Product.ProductDetails}
        ProductId={id_product}
        domain={params.domain.replace("%3A", ":")}
        PreferenceCardForecast={PreferenceCardForecast || []}
        locale={params.lang}
        chartDictonary={dictionary.Product.chart}
        tagDictonary={dictionary.Product.tags}
        Site={site}
        hospitaltype={dataHospital.type ?? "hospital"}
        dataHospitalsubhealth={dataHospitalsubhealth ?? null}
        sessionId={sessionId}
        userId={userId}
      />
    </DashboardShell>
  );
}
