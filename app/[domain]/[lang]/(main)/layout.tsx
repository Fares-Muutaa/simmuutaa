import { MainNav } from "@/components/main-nav";
import SearchButton from "@/components/Search/searchButton";
import { SiteFooter } from "@/components/site-footer";
import { SiteFooterChatAI } from "@/components/ui/site-fouter-ai";
import UserAccountNav from "@/components/user-account-nav";
import { ConfigDashboard, dashboardConfig2 } from "@/config/dashboard";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { getActiveModulesHospitalData, GETSession } from "@/utils/api";
import { cookies } from "next/headers";

interface DashboardLayoutProps {
  children?: React.ReactNode;
  params: { domain: string; lang: Locale };
}

interface Module {
  id: number;
  name: string;
  path: string;
  created: string;
}

interface ActiveModule {
  id: number;
  modules: Module;
}

export type UserNav = {
  name: string;
  email: string;
  image: string;
  logoutUrl: string;
};

export async function GetCookieData() {
  try {
    const cookieStore = cookies();
    const cookieName = cookieStore.get(
      "ory_session_xenodochialblackek3a2ba0s3",
    )?.name;
    const cookieVAlue = cookieStore.get(
      "ory_session_xenodochialblackek3a2ba0s3",
    )?.value;
    const cookie = cookieName + "=" + cookieVAlue + ";";
    const dataSession = await GETSession(cookie);
    const sessionId = dataSession?.id;
    const userId = dataSession?.identity?.id;
    return { sessionId: sessionId ?? "", userId: userId ?? "" };
  } catch (e) {
    return {
      sessionId: "",
      userId: "",
    };
  }
}

export default async function DashboardLayout({
  children,
  params,
}: Readonly<DashboardLayoutProps>) {
  const { lang, domain } = params;
  const { sessionId, userId } = await GetCookieData();
  let data;
  let activeModules;
  const dictionary = await getDictionary(lang);

  // Check if dataSession is not null or undefined before proceeding
  if (sessionId && userId) {
    data = await getActiveModulesHospitalData(
      domain.replace("%3A", ":"),
      sessionId,
      userId,
    );
    activeModules =
      (data?.length && data.map((activeModule: any) => activeModule.modules)) ||
      [];
  } else {
    if (typeof window !== "undefined") {
      window.location.href = "/en/login";
      window.location.reload();
    }
    // If dataSession is null or undefined, set data to null and activeModules to an empty array
    data = null;
    activeModules = null;
  }

  return (
    <div className="flex min-h-screen flex-col space-y-6">
      <header className="bg-background sticky top-0 z-40 border-b">
        <div className="container flex h-16 items-center justify-between py-4">
          <MainNav
            lang={lang}
            dictionary={dictionary.NavabarHeader}
            items={
              activeModules
                ? ConfigDashboard(activeModules).mainNav
                : dashboardConfig2.mainNav
            }
          />
          <div className="flex flex-row items-center justify-between space-x-4 md:space-x-2">
            <SearchButton
              lang={lang}
              dictionary={dictionary.NavabarHeader}
              insightsDictionary={dictionary.DataInisght.SideBar}
              domain={domain.replace("%3A", ":")}
              items={ConfigDashboard(activeModules).mainNav}
            />

            <SiteFooterChatAI
              domain={domain.replace("%3A", ":")}
              activeModules={activeModules}
              translation={dictionary.Footer}
              className="border-t"
            />
            <UserAccountNav lang={lang} />
          </div>
        </div>
      </header>

      {children}
      <SiteFooter
        domain={domain.replace("%3A", ":")}
        activeModules={activeModules}
        translation={dictionary.Footer}
        className="border-t"
        lang={lang}
      />
    </div>
  );
}
