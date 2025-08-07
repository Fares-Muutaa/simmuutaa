import { DashboardNav } from "@/components/nav";
import { ConfigSettings } from "@/config/dashboard";
import { ConfigHospital, hospitalConfig } from "@/config/hospital";
import { ConfigInventory } from "@/config/inventory";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

interface DashboardLayoutProps {
  children?: React.ReactNode;
  params: { lang: Locale; domain: string };
}

export default async function DashboardLayout({
  children,
  params,
}: DashboardLayoutProps) {
  const { lang, domain } = params;
  const dictionary = await getDictionary(lang);
  const config = ConfigSettings(dictionary.Settings.sideBarNav, params.lang);
  // if (!user) {
  //   return notFound();
  // }
  // const router = useRouter();
  // const [session, setSession] = useState<Session | undefined>();
  // const [logoutUrl, setLogoutUrl] = useState<string | undefined>();

  // useEffect(() => {
  //     ory
  //         .toSession()
  //         .then(({data}) => {
  //
  //             try {
  //                 // const response = axios.post(process.env.NEXT_PUBLIC_API_URL + '/users', data);
  //
  //                 console.log(data)
  //                 // Handle the response from the backend
  //             } catch (error) {
  //                 console.error(error);
  //             }
  //
  //         })
  //         .catch(() => {
  //             // Redirect to login page
  //             return router.push("/login");
  //         });
  //
  // }, [router]);

  return (
    <div className="container grid flex-1 gap-12 md:grid-cols-[200px_1fr]">
      <aside className="hidden w-[200px] flex-col md:flex">
        <DashboardNav items={config.sidebarNav} />
      </aside>
      <main className="flex w-full flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
