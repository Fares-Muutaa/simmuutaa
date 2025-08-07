import React from "react";
import { DataTable } from "./data-table"; // Assurez-vous d'ajuster le chemin d'importation en fonction de votre structure de dossier
import { DashboardHeader } from "@/components/ui/header";
import { DashboardShell } from "@/components/ui/shell";

export default function Page({
  params,
}: {
  params: { table: string; lang: Locale; domain: string };
}) {
  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";
  console.log("subdomainnnn", subdomain);
  return (
    <DashboardShell>
      <DashboardHeader
        heading={"File Status"}
        text={"S3 File Status Dashboard"}
      ></DashboardHeader>

      <DataTable subdomain={subdomain} />
    </DashboardShell>
  );
}
