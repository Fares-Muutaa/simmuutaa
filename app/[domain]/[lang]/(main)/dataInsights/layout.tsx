import { DashboardNav } from "@/components/nav";
import { dataInsightConfigTranslate } from "@/config/data-insights";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import {
  GETSession,
  getBbHospitals,
  getHospitalDatasubhealth,
} from "@/utils/api";
import { cookies } from "next/headers";
import { BdHospitalDto } from "@/types";

interface Hospital {
  id: number;
  name: string;
  description?: string;
  subdomain: string;
  logo?: string;
  font?: string;
  image?: string;
  imageBlurHash?: string;
  message404?: string;
  created: Date;
  modified: Date;
  dbEnvPath?: string;
  AIDescription?: string;
  country?: string;
  subset?: string;
  ORY_SDK_URL?: string;
  OPENAI_API_KEY?: string;
  type?: string;
}

interface DashboardLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}

export default async function DataInsightsLayout({
  children,
  params,
}: DashboardLayoutProps) {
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
  const userId = dataSession?.identity?.id;
  const dictionary = await getDictionary(params.lang);
  const Config = await dataInsightConfigTranslate(
    dictionary.DataInisght.SideBar,
    params.lang,
    params.domain.replace("%3A", ":"),
    sessionId,
    userId,
  );

  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";

  const data: Hospital = await getHospitalDatasubhealth(
    subdomain,
    sessionId,
    userId,
  );
  let dataHospitalsubhealth: BdHospitalDto[] | null;

  if (data.type === "provider") {
    dataHospitalsubhealth = await getBbHospitals(subdomain, sessionId, userId);
  } else {
    dataHospitalsubhealth = null;
  }

  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px_1fr]">
      <aside className="hidden w-[200px] flex-col md:flex">
        <DashboardNav
          hospitaltype={data.type ?? "hospital"}
          dataHospitalsubhealth={dataHospitalsubhealth ?? null}
          items={Config.sidebarNav}
        />
      </aside>
      <main className="flex w-full flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
