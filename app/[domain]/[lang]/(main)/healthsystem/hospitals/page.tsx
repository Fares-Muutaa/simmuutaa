import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/ui/shell";
import { DialogHospitalBD } from "@/components/ui/subhealthsystem/Bdhospitals";
import { Locale } from "@/i18n-config";
import { GETSession, getBbHospitals } from "@/utils/api";
import HospitalCard from "./CardDetail";
import { BdHospitalDto } from "@/types";
import { cookies } from "next/headers";

const page = async ({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) => {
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
  const data: BdHospitalDto[] = await getBbHospitals(
    domain.replace("%3A", ":"),
    sessionId,
    userId,
  );

  return (
    <DashboardShell>
      <DashboardHeader heading="Hospitals" text="Create and manage hospitals">
        <DialogHospitalBD />
      </DashboardHeader>

      <div>
        <div key="1" className="container mx-auto px-4 py-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {data.map((data) => (
              <HospitalCard key={data.id} data={data} />
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
};

export default page;
