import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { DashboardHeader } from "@/components/header";
import { PostItem } from "@/components/ui/groups/GroupPost";
import DialogGroup from "@/components/ui/notifications/addGroup";
import { DashboardShell } from "@/components/ui/shell";
import { getDictionary } from "@/get-dictionary";
import { Locale } from "@/i18n-config";
import { getGroupData } from "@/utils/api";

export type Group = {
  id: number;
  name: string;
  createdAt: string;
  description: string;
  picture: string;
};
const page = async ({ params: { lang } }: { params: { lang: Locale } }) => {
  const data: Group[] = await getGroupData();

  const dictionary = await getDictionary(lang);

  return (
    <DashboardShell>
      <DashboardHeader
        heading={dictionary["Groups"].Header}
        text={dictionary["Groups"].HeaderText}
      >
        {/*<PostCreateButton />*/}
        <DialogGroup dictionary={dictionary.Groups.ButtonAdd} />
      </DashboardHeader>

      {/*<div className="flex items-center justify-between px-2">*/}
      {/*    <div className="grid gap-1">*/}
      {/*        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">Groups</h1>*/}
      {/*        <p className="text-lg text-muted-foreground">Create and manage Groups</p>*/}
      {/*    </div>*/}
      {/*    <DialogGroup/>*/}
      {/*</div>*/}
      {/* <div className="divide-y divide-border rounded-md border">
 {data.map((data) => (
   <PostItem key={data.id} group={data} />
 ))}
</div> */}
      <div>
        {data?.length ? (
          <div className="divide-y divide-border rounded-md border">
            {data.map((data) => (
              <PostItem key={data.id} group={data} />
            ))}
          </div>
        ) : (
          <EmptyPlaceholder>
            <EmptyPlaceholder.Icon name="group" />
            <EmptyPlaceholder.Title>No groups created</EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              You don&apos;t have any groups yet. Start creating a group.
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        )}
      </div>
    </DashboardShell>
  );
};

export default page;
