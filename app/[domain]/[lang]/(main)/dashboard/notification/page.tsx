import { DashboardHeader } from "@/components/ui/header";
import { columnsNotification } from "@/components/ui/notifications/table/notification.columns";
import { DataTableNotification } from "@/components/ui/notifications/table/notification.tabledata";
import { getNotificationData } from "./services";

export type Notification = {
  destinationId: number;
  body: string;
  id: number;
  variant: string;
  createdAt: string;
  title: string;
  destinationType: string;
  priority: string;
  link: string | null;
  read: boolean;
};

const page = async ({
  params: { lang, domain },
}: {
  params: { lang: Locale; domain: string };
}) => {
  const data: Notification[] = await getNotificationData();

  return (
    <div>
      <div className="flex">
        <div className="flex justify-start">
          <DashboardHeader
            heading="Notification"
            text="manage Notification."
          ></DashboardHeader>
        </div>
      </div>
      <div className="my-16 flex w-full justify-center">
        <DataTableNotification columns={columnsNotification} data={data} />
      </div>
    </div>
  );
};

export default page;
