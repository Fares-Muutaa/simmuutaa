import React from "react";
import { DataTable } from "./data-table"; // Assurez-vous d'ajuster le chemin d'importation en fonction de votre structure de dossier
import { DashboardHeader } from "@/components/ui/header";
import { DashboardShell } from "@/components/ui/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export default async function WorkflowPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  const dictionary = await getDictionary(lang);
  //console.log(dictionary.DataManagement.TablecolumnWorkflow)

  // @ts-ignore
  // @ts-ignore
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.DataManagement.WorkflowHeader.Header}
        text={dictionary.DataManagement.WorkflowHeader.HeaderText}
      ></DashboardHeader>

      <DataTable
        DictonaryColumn={dictionary.DataManagement.TablecolumnWorkflow}
        params={{ lang, domain: domain.replace("%3A", ":") }}
      />
    </DashboardShell>
  );
}
