import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { columnsApiKey } from "@/components/ui/api-key/columns";
import DialogApiKey from "@/components/ui/api-key/CreateApi";
import { DataTableApiKey } from "@/components/ui/api-key/data-table";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
interface ApiKey {
  id: number;
  key: string;
  subdomain: string;
  uuid: string;
  created: string;
  expired: string;
  name: string;
}
export async function getApiKeys(subdomain: string | null) {
  try {
    console.log(subdomain);

    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/api-keys/getallApiKey/${subdomain}`,
      {
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch ApiKey data");
    }

    return res.json();
  } catch (e: any) {
    console.log("ApiKey", e.message);
  }
  return [];
}
export default async function Products({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);

  const subdomain = domain.replace("%3A", ":");
  const subdomainParams = subdomain.endsWith(
    `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`,
  )
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      subdomain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : null;
  const data: ApiKey[] = await getApiKeys(subdomainParams);

  return (
    <DashboardShell>
      <DashboardHeader
        heading="API keys"
        text="Your secret API keys are listed below."
      />
      {/* <ProductPage
          params={{ lang, domain: domain.replace('%3A', ':') }}
          tableTranslation={dictionary.Product}
          tableTranslation2={dictionary.DataInisght.DataInisghtTable}
        /> */}
      <DialogApiKey
        subdomain={subdomainParams}
        DictonaryApiKey={dictionary.Hospital.ApiKey.CreateApi}
      />
      <DataTableApiKey
        dictonary={dictionary.Product.Table}
        data={data}
        columns={columnsApiKey}
      />
    </DashboardShell>
  );
}
