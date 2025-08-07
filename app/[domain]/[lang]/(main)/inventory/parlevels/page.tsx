import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { columnsSafetyStock } from "@/components/ui/safetyStock/columns";
import { DataTableSafetyStock } from "@/components/ui/safetyStock/data-table";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { getDatasafetyStock, GETSession } from "@/utils/api";
import { cookies } from "next/headers";

export const metadata = {
  title: "DemandAMP+",
};

interface SafetyStockType {
  id: number;
  product_code: string;
  created: number;
  Descript: string;
  par_level: string;
  suggested_par_level: string;
}

export default async function SafetyStockPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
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
  const datasafety: SafetyStockType[] = await getDatasafetyStock(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  metadata.title = `DemandAMP+ | ${domain
    .split(".")[0]
    ?.toUpperCase()} - Par levels`;

  return (
    <DashboardShell>
      <DashboardHeader heading="Par levels" text="List product par levels">
        {/*<PostCreateButton />*/}
      </DashboardHeader>
      <div className="flex justify-start">
        {datasafety && (
          <DataTableSafetyStock
            dictonary={dictionary.Product.Table}
            columns={columnsSafetyStock}
            data={datasafety}
          />
        )}
      </div>
      <div></div>
    </DashboardShell>
  );
}
