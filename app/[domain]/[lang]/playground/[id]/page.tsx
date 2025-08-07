import PlaygroundIdPage from "@/components/playground/playgroundIdPage";
import { DashboardShell } from "@/components/shell";
import { SiteFooter } from "@/components/site-footer";
import { DashboardHeader } from "@/components/ui/header";
import { getDictionary } from "@/get-dictionary";
import React from "react";

export default async function ChartsPageId({
  params,
}: {
  params: { id: string; lang: any; domain: string };
}) {
  const dictionary = await getDictionary(params.lang);

  return (
    <DashboardShell>
      <div className="p-6 "></div>
      <PlaygroundIdPage
        id={params.id}
        domain={params.domain.replace("%3A", ":")}
        tagsDictonary={dictionary.Product.tags}
        tableTranslation={dictionary.Product}
      />
      <SiteFooter
        className="mt-5 border-t"
        translation={dictionary.Footer}
        lang={params.lang as unknown as any}
        domain={params.domain.replace("%3A", ":")}
      />
    </DashboardShell>
  );
}
