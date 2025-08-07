import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/ui/shell";
import DialogUser from "@/components/ui/users/addUser";

const page = async ({}) => {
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
