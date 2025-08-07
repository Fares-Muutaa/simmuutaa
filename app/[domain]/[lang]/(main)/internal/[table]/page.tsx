import { DashboardHeader } from "@/components/header";
import PreferenceCardPage from "@/components/PreferenceCard/PreferenceCardPage";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import React from "react";

type SideBarData = {
  Physician: string;
  PhysicianProtocol: string;
  SurgerySchedule: string;
  Surgery: string;
  PreferenceCard: string;
};
export const metadata = {
  title: "DemandAMP+",
};
export default async function FetchDataPrefCards({
  params,
}: {
  params: { table: string; lang: Locale; domain: string };
}) {
  const dictionary: any = await getDictionary(params.lang);
  const name = params.table;
  const heading =
    dictionary.PreferenceCard?.sideBarNav?.[
      params.table as keyof SideBarData
    ] || params.table.split(/(?=[A-Z][a-z])/).join(" ");

  metadata.title = `DemandAMP+ | ${params.domain
    .split(".")[0]
    ?.toUpperCase()} - ${heading}`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={heading}
        text={dictionary.PreferenceCard.browsedata}
      ></DashboardHeader>
      <PreferenceCardPage
        params={{ ...params, domain: params.domain.replace("%3A", ":") }}
        tableTranslation={dictionary.PreferenceCard.TablePref}
        dictionary={dictionary.PreferenceCard}
      />
    </DashboardShell>
  );
}
