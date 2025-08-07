import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";

const page = async ({ params: { lang } }: any) => {
  return (
    <DashboardShell lang={lang}>
      <DashboardHeader
        heading="Information"
        text="Preference Card information and details."
      ></DashboardHeader>
      <div></div>
    </DashboardShell>
  );
};

export default page;
