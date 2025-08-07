import { getSurgerySchedule } from "@/app/[domain]/[lang]/(main)/preferenceCard/services";
import { CreateButton } from "@/components/create-button";
import { DashboardHeader } from "@/components/header";
import { columnsSurgerySchedule } from "@/components/PreferenceCard/columns";
import { DataTableSurgerySchedule } from "@/components/PreferenceCard/data-tableSurgerySchedule";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { GETSession } from "@/utils/api";
import { cookies } from "next/headers";
import React from "react";

interface SurgerySchedule {
  AppointmentOrigin: string;
  date: Date;
  AppointmentType: string;
  PatientAge: number;
  PatientSexe: string;
  Procedure: string;
  ReasonRequest: string;
  Surgeon: string;
  AppointmentId: number;
}

function formatDate(dateString: string | number | Date) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default async function SurgerySchedulePage({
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
  const data: SurgerySchedule[] = await getSurgerySchedule(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["PreferenceCard"].SurgerySchedule.Header}
        text={dictionary["PreferenceCard"].SurgerySchedule.HeaderText}
      >
        {/*<CreateButton*/}
        {/*  name={dictionary["PreferenceCard"].SurgerySchedule.AddPreferenceCard}*/}
        {/*  link="/preferenceCard/addPreferenceCard"*/}
        {/*/>*/}
      </DashboardHeader>
      {data?.length ? (
        <DataTableSurgerySchedule
          columns={columnsSurgerySchedule}
          filteredData={data?.map((item) => ({
            ...item,
            date: formatDate(item.date),
          }))}
          dictonary={dictionary.PreferenceCard.TablePref}
        />
      ) : (
        ""
      )}
    </DashboardShell>
  );
}
