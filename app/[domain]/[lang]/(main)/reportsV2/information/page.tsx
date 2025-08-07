import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/ui/shell";
import { Locale } from "@/i18n-config";

export const metadata = {
  title: "DemandAMP+ | Information",
};

const page = async ({
  params: { domain },
}: {
  params: { lang: Locale; domain: string };
}) => {
  metadata.title = `DemandAMP+ | ${domain
    .split(".")[0]
    ?.toUpperCase()} - Information`;
  return (
    <DashboardShell>
      <DashboardHeader
        heading="Information"
        text="Reports information and details."
      ></DashboardHeader>
      <div></div>
    </DashboardShell>
  );
};

export default page;
