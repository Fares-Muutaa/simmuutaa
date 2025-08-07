import { DashboardHeader } from "@/components/header";
import SettingsPage from "@/components/profile/settings";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import * as React from "react";

export const metadata = {
  title: "DemandAMP+ | Settings",
};
export default async function Page({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang as unknown as any);

  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Settings.settings
  }`;

  return (
    <div>
      <DashboardShell>
        <DashboardHeader
          heading={dictionary.Settings.settings}
          text={dictionary.Settings.text}
        />
        <SettingsPage
          translation={
            dictionary.Settings as unknown as { [key: string]: string }
          }
        />
      </DashboardShell>
    </div>
  );
}
