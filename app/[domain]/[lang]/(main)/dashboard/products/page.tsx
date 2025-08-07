import { DashboardHeader } from "@/components/header";
import { ProductPage } from "@/components/products/ProductPage";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";

export const metadata = {
  title: "DemandAMP+",
};

export default async function Products({
  params: { lang, domain },
}: Readonly<{
  params: { lang: Locale; domain: string };
}>) {
  const { sessionId, userId } = await GetCookieData();
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Product.Head
  }`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Product.Head}
        text={dictionary.Product.HeadText}
      />
      <ProductPage
        params={{ lang, domain: domain.replace("%3A", ":") }}
        tableTranslation={dictionary.Product}
        tableTranslation2={dictionary.DataInisght.DataInisghtTable}
        tagsDictonary={dictionary.Product.tags}
        DictonaryColumn={dictionary.Product.Tablecolum}
        userId={userId}
        sessionId={sessionId}
      />
    </DashboardShell>
  );
}
