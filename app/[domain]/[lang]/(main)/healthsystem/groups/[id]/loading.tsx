import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import { ComboboxDropdownMenu } from "@/components/ui/groups/DropDownUserGroup";
import { PostItem } from "@/components/ui/groups/GroupPost";
import DialogGroup from "@/components/ui/notifications/addGroup";
import { Skeleton } from "@/components/ui/skeleton";

const User = [
  {
    Client_id: "1",
    username: "hicham",
    email: "test",
    firstName: "hicham",
    lastName: "megder",
    NotDisturbe: false,
  },
];
export default function Loading() {
  return (
    <div>
      <DashboardShell>
        <div className="flex items-center justify-stretch px-2">
          <div className="grid grid-cols-6 gap-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
            <div className="col-span-4 col-end-8 ml-[340px] ">
              {/* <DialogAddUserGroup GroupId={1} Users={User} /> */}
            </div>
            {/* <h1 className="scroll-m-20 text-3xl font-extrabold tracking-tight lg:text-5xl">{data.name}</h1> */}
          </div>
        </div>
        {/* <GroupUserADD/> */}
        <div className=" w-[1000px] divide-y  divide-border rounded-3xl border">
          <h3 className="ml-[450px] mt-4 scroll-m-20  justify-items-center text-xl font-semibold tracking-tight ">
            Team members
          </h3>
          <div>
            <div className="p-4">
              <div className="space-y-3">
                <Skeleton className="h-5 w-2/5" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </div>
  );
}
