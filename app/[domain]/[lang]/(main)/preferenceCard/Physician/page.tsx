import { getPhysician } from "@/app/[domain]/[lang]/(main)/preferenceCard/services";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { columnsPhysician } from "@/components/PreferenceCard/columns";
import { DataTable } from "@/components/PreferenceCard/data-table";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { GETSession } from "@/utils/api";
import { cookies } from "next/headers";
import React from "react";

interface Physician {
  id: number;
  name: string;
}

export default async function PhysicianPage({
  params: { lang, domain },
}: {
  params: { lang: Locale | any; domain: string };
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
  const data: Physician[] = await getPhysician(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["PreferenceCard"].Physician.Header}
        text={dictionary["PreferenceCard"].Physician.HeaderText}
      >
        <CreateButton
          name={dictionary["PreferenceCard"].Physician.AddPreferenceCard}
          link="reports/addPreferenceCard"
        />
      </DashboardHeader>
      <DataTable
        data={data}
        columns={columnsPhysician}
        dictonary={dictionary.PreferenceCard.TablePref}
      />
    </DashboardShell>
  );
}
