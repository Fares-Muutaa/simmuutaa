import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import DialogApiKey from "@/components/ui/api-key/CreateApi";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import APIdataTable from "./ApiDataTable";
import { cookies } from "next/headers";

const statusStyles: any = {
  ACTIVE: "bg-green-100 text-green-800",
  processing: "bg-yellow-100 text-yellow-800",
  failed: "bg-gray-100 text-gray-800",
};

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
interface ApiKey {
  id: number;
  key: string;
  subdomain: string;
  uuid: string;
  created: string; // You can use a Date type if you prefer
  expired: string;
  name: string; // You can use a Date type if you prefer
}
export async function GETSession(cookie: string) {
  try {
    const res = await fetch(process.env.ORY_SDK_URL + "/sessions/whoami", {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
      next: { revalidate: 0 },
    });
    const data = await res.json();
    return data;
  } catch (e: any) {
    console.log("sessions error : ", e?.message);
    return {
      email: "contact@muutaa.com",
      name: "MUUTAA INC.",
      image: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=MUUTAA`,
      logoutUrl: "",
    };
  }
}
export async function getApiKeys(
  subdomain: string | null,
  sessionId: string,
  userId: string,
) {
  try {
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/api-keys/getallApiKey/${subdomain}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch ApiKey data");
    }

    return res.json();
  } catch (e: any) {
    console.log("ApiKey", e.message);
  }
  return [];
}
export default async function Products({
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
  // const [products, setProducts] = useState([]);
  const dictionary = await getDictionary(lang);

  const subdomain = domain.replace("%3A", ":");
  const subdomainParams = subdomain.endsWith(
    `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`,
  )
    ? subdomain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : null;
  const data: ApiKey[] = await getApiKeys(subdomainParams, sessionId, userId);

  // useEffect(() => {
  //   async function getProds() {
  //     const result = await fetchProds();
  //     console.log(result);
  //     setProducts(result);
  //   }

  //   getProds();
  // }, []);

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary.Hospital.ApiKey.Header}
        text={dictionary.Hospital.ApiKey.Description}
      >
        <DialogApiKey
          DictonaryApiKey={dictionary.Hospital.ApiKey.CreateApi}
          subdomain={subdomainParams}
        />
      </DashboardHeader>
      {/* <ProductPage
          params={{ lang, domain: domain.replace('%3A', ':') }}
          tableTranslation={dictionary.Product}
          tableTranslation2={dictionary.DataInisght.DataInisghtTable}
        /> */}
      {/* <DataTableApiKey
        dictonary={dictionary.Product.Table}
        data={data}
        columns={columnsApiKey}
      /> */}
      <APIdataTable
        dictionary={dictionary.Product.Table}
        data={data}
        lang={lang}
        dictionaryColumn={dictionary.Hospital.ApiKey.Table}
      />
    </DashboardShell>
  );
}
