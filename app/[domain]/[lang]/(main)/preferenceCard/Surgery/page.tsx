import { getSurgery } from "@/app/[domain]/[lang]/(main)/preferenceCard/services";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { columnsSurgery } from "@/components/PreferenceCard/columns";
import { DataTable } from "@/components/PreferenceCard/data-table";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { GETSession } from "@/utils/api";
import { cookies } from "next/headers";
import React from "react";

interface Surgery {
  id: number;
  name: string;
}
export default async function SurgeryPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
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
  const dictionary = await getDictionary(lang);
  const data: Surgery[] = await getSurgery(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["PreferenceCard"].Surgery.Header}
        text={dictionary["PreferenceCard"].Surgery?.HeaderText}
      >
        <CreateButton
          name={dictionary["PreferenceCard"].Surgery?.AddPreferenceCard}
          link="reports/addPreferenceCard"
        />
      </DashboardHeader>
      <DataTable
        data={data}
        columns={columnsSurgery}
        dictonary={dictionary.PreferenceCard.TablePref}
      />
    </DashboardShell>
  );
}
