import { DashboardNavHospital } from "@/components/ui/NavHospital";
import { ConfigHospital, ConfigHospitalUser } from "@/config/hospital";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { getHospitalDatasubhealth } from "@/utils/api";
import { GetCookieData } from "@/app/[domain]/[lang]/(main)/layout";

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

interface HospitalLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}

export default async function HospitalLayout({
  children,
  params,
}: Readonly<HospitalLayoutProps>) {
  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";
  let data: Hospital | null = null;
  const { sessionId, userId } = await GetCookieData();
  if (sessionId && userId) {
    data = await getHospitalDatasubhealth(subdomain, sessionId, userId);
  }
  const dictionary = await getDictionary(params.lang);
  const config = ConfigHospital(dictionary.Hospital.sideBarNav, params.lang);
  const configUser = ConfigHospitalUser(
    dictionary.Hospital.sideBarNav,
    params.lang,
  );

  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px_1fr]">
      <aside className="hidden w-[200px] flex-col md:flex">
        <DashboardNavHospital
          type={data ? data?.type : "hospitals"}
          UserItems={configUser.sidebarNav}
          items={config.sidebarNav}
        />
      </aside>
      <main className="flex w-full flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
