import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "DemandAMP+",
};

export default async function HospitalPage({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) {
  console.log("DashboardPage");
  // const user = await getCurrentUser();
  const dictionary = await getDictionary(lang);
  metadata.title = `DemandAMP+ | ${domain.split(".")[0]?.toUpperCase()} - ${
    dictionary["Hospital"]["Health System"]
  }`;

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["Hospital"]["Health System"]}
        text={dictionary["Hospital"].text}
      >
        {/*<PostCreateButton />*/}
      </DashboardHeader>
      {/* <div>
        <TagForm subdomain={subdomainParams} />
      </div> */}
    </DashboardShell>
  );
}
