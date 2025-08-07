import { getPhysicianProtocol } from "@/app/[domain]/[lang]/(main)/preferenceCard/services";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { columnsPhysicianProtocol } from "@/components/PreferenceCard/columns";
import { DataTable } from "@/components/PreferenceCard/data-table";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { GETSession } from "@/utils/api";
import { cookies } from "next/headers";
import React from "react";

interface PhysicianProtocol {
  id: number;
  name: string;
}

export default async function PhysicianProtocolPage({
  params: { lang, domain },
}: {
  params: {
    lang: Locale;
    domain: string;
  };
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
  const data: PhysicianProtocol[] = await getPhysicianProtocol(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["PreferenceCard"].PhysicianProtocol.Header}
        text={dictionary["PreferenceCard"].PhysicianProtocol.HeaderText}
      >
        <CreateButton
          name={
            dictionary["PreferenceCard"].PhysicianProtocol.AddPreferenceCard
          }
          link="reports/addPreferenceCard"
        />
      </DashboardHeader>
      <DataTable
        data={data}
        columns={columnsPhysicianProtocol}
        dictonary={dictionary.PreferenceCard.TablePref}
      />
    </DashboardShell>
  );
}
