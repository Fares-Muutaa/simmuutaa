import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { getDatasafetyStock, getDatasafetyStockAll } from "@/utils/api";
import * as React from "react";
import InventoryPage2 from "@/components/inventory/InventoryPage";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";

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

export async function GETSession(cookie: string) {
  try {
    const res = await fetch(process.env.ORY_SDK_URL + "/sessions/whoami", {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
      next: { revalidate: 0 },
    });
    return await res?.json();
  } catch (e: any) {
    console.log("sessions error : ", e?.message);
    return {
      email: "contact@muutaa.com",
      name: "MUUTAA INC.",
      image: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=MUUTAA`,
      logoutUrl: "",
    };
  }
}

export default async function SafetyStockPage({
  params: { lang, domain },
}: Readonly<{
  params: { lang: Locale; domain: string };
}>) {
  const { sessionId, userId } = await GetCookieData();
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";
  const dictionary = await getDictionary(lang);
  let datasafety: SafetyStockType[];
  if (domain.split(".")[0] === "md-anderson") {
    datasafety = await getDatasafetyStockAll(
      domain.replace("%3A", ":"),
      sessionId,
      userId,
    );
  } else {
    datasafety = await getDatasafetyStock(
      domain.replace("%3A", ":"),
      sessionId,
      userId,
    );
  }

  metadata.title = `DemandAMP+ | ${domain
    .split(".")[0]
    ?.toUpperCase()} - Par levels`;

  return (
    <DashboardShell>
      <InventoryPage2
        lang={lang}
        datasafety={datasafety.map((it: any) => {
          return {
            ...it,
            CurrentCost: it?.["CurrentCost"]
              ? parseFloat(it?.["CurrentCost"])
              : it?.["CurrentCost"],
            DELTA_par: it?.["DELTA_par"]
              ? parseFloat(it?.["DELTA_par"])
              : it?.["DELTA_par"],
            DELTA_par_cost_current: it?.["DELTA_par_cost_current"]
              ? parseFloat(it?.["DELTA_par_cost_current"])
              : it?.["DELTA_par_cost_current"],
            DELTA_par_vchr_cost_max: it?.["DELTA_par_vchr_cost_max"]
              ? parseFloat(it?.["DELTA_par_vchr_cost_max"])
              : it?.["DELTA_par_vchr_cost_max"],
            DELTA_par_vchr_cost_min: it?.["DELTA_par_vchr_cost_min"]
              ? parseFloat(it?.["DELTA_par_vchr_cost_min"])
              : it?.["DELTA_par_vchr_cost_min"],
            DELTA_par_cost_max: it?.["DELTA_par_cost_max"]
              ? parseFloat(it?.["DELTA_par_cost_max"])
              : it?.["DELTA_par_cost_max"],
            DELTA_par_cost_min: it?.["DELTA_par_cost_min"]
              ? parseFloat(it?.["DELTA_par_cost_min"])
              : it?.["DELTA_par_cost_min"],
            par_level: it?.["par_level"]
              ? parseInt(it?.["par_level"])
              : it?.["par_level"],
          };
        })}
        dictionary={dictionary}
        domain={domain.replace("%3A", ":")}
        subdomain={subdomain}
        userId={userId}
        sessionId={sessionId}
      />
    </DashboardShell>
  );
}
