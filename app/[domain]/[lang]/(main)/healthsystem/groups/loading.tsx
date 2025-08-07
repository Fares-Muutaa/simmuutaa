import { DashboardHeader } from "@/components/header";
import { DashboardShell } from "@/components/shell";
import DialogGroup from "@/components/ui/notifications/addGroup";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  const en = {
    AddGroup: "Add new group",
    Picture: "Picture",
    Name: "Name",
    description: "description",
    Savechanges: "Save changes",
  };

  const dictionary = {
    heading: "Groups",
    text: "Create and manage Groups.",
  };
  return (
    <DashboardShell>
      <DashboardHeader heading={dictionary.heading} text={dictionary.text}>
        {/*<PostCreateButton />*/}
        <DialogGroup dictionary={en} />
      </DashboardHeader>
      <div className="divide-y divide-cyan-200 rounded-md border">
        <div className="p-4">
          <div className="space-y-3">
            <Skeleton className="h-5 w-2/5" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
        <div className="p-4">
          <div className="space-y-3">
            <Skeleton className="h-5 w-2/5" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
        <div className="p-4">
          <div className="space-y-3">
            <Skeleton className="h-5 w-2/5" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
        <div className="p-4">
          <div className="space-y-3">
            <Skeleton className="h-5 w-2/5" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
