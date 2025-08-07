import { getPreferenceCard } from "@/app/[domain]/[lang]/(main)/preferenceCard/services";
import { DashboardHeader } from "@/components/header";
import Loader from "@/components/loader";
import { columns } from "@/components/PreferenceCard/columns";
import { DataTable } from "@/components/PreferenceCard/data-table";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { GETSession } from "@/utils/api";
import { cookies } from "next/headers";
import React from "react";

interface PreferenceCard {
  order_id: number;
  order_date: string;
  total_amount: string;
  PhysicianProtocolId: number;
  Price: string;
  Localisation: string;
  ProductDescAppro: string;
  ProductDescBloc: string;
  Productfamily: string;
  Section: string;
  StorageUnit: string;
  Unit: string;
  ProductCode: string;
}

async function PagePreferenceCard2({
  params: { lang, domain },
}: Readonly<{
  params: { lang: any; domain: string };
}>) {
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
  const data: PreferenceCard[] = await getPreferenceCard(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );
  // console.log("data")
  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["PreferenceCard"].Header}
        text={dictionary["PreferenceCard"].HeaderText}
      >
        {/*<CreateButton*/}
        {/*  name={dictionary["PreferenceCard"].AddPreferenceCard}*/}
        {/*  link="reports/addPreferenceCard"*/}
        {/*/>*/}
      </DashboardHeader>
      {data?.length ? (
        <DataTable
          data={data}
          columns={columns}
          dictonary={dictionary.PreferenceCard.TablePref}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center">
          <Loader size={8} color="fill-purple-600" className={undefined} />
        </div>
      )}
    </DashboardShell>
  );
}

export default PagePreferenceCard2;
