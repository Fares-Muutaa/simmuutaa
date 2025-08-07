import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { Hospital } from "@/types/forecast";
import { getHospitalDatasubhealth } from "@/utils/api";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";
import DashboardComponent from "@/components/dashboard/dashboardmd";

export const metadata = {
  title: "DemandAMP+",
};

export default async function Dashboard({
  params: { lang, domain },
}: Readonly<{
  params: { lang: Locale; domain: string };
}>) {
  const dictionary = await getDictionary(lang);
  const { sessionId, userId } = await GetCookieData();

  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.DashBoard.Head
  }`;
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";

  let dataHospital: Hospital | null = null;
  if (sessionId && userId) {
    dataHospital = await getHospitalDatasubhealth(subdomain, sessionId, userId);
  }

  return (
    <DashboardShell>
      {/*<DashboardHeader*/}
      {/*  heading={dictionary.DashBoard.Head}*/}
      {/*  text={dictionary.DashBoard.HeadText}*/}
      {/*></DashboardHeader>*/}
      <DashboardComponent />

      {/*<DashboardPage*/}
      {/*  chartDictonary={dictionary.Product.chart}*/}
      {/*  ProductDetailsDictonary={dictionary.Product.ProductDetails}*/}
      {/*  params={{ lang, domain: domain.replace("%A3", ":") }}*/}
      {/*  subdomain={subdomain}*/}
      {/*  hospitaltype={dataHospital?.type ?? "hospital"}*/}
      {/*  tableTranslation={dictionary.Product}*/}
      {/*  tableTranslation2={dictionary.DataInisght.DataInisghtTable}*/}
      {/*  tableTranslation3={dictionary.DashBoard}*/}
      {/*  tagsDictonary={dictionary.Product.tags}*/}
      {/*  userId={userId}*/}
      {/*  sessionId={sessionId}*/}
      {/*/>*/}
    </DashboardShell>
  );
}
