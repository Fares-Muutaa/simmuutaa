import { DashboardHeader } from "@/components/header";
import { Recovery } from "@/components/profile/recovery";
import { DashboardShell } from "@/components/shell";
import { Sessions } from "@/components/ui/profile/sessions";
import { getDictionary } from "@/get-dictionary";
import { Methods } from "@/pkg";
import { SettingsFlow } from "@ory/client";
import * as React from "react";

interface Props {
  flow?: SettingsFlow;
  only?: Methods;
}

export const metadata = {
  title: "Settings | Recovery",
};

export default async function RecoveryPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary.Settings.recovery
  }`;

  return (
    <div>
      <DashboardShell>
        <DashboardHeader heading="Sessions" text="Manage sessions." />
        <Sessions dictonary={dictionary.Product.Table} />
      </DashboardShell>
    </div>
  );
}
