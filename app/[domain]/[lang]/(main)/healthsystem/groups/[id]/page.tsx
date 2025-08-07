import GroupsId from "@/components/groups/GroupsId";
import { DashboardShell } from "@/components/shell";
import DialogAddUserGroup from "@/components/ui/groups/addUserTogroup";
import { DashboardHeader } from "@/components/ui/header";
import { getusersByGroupe, getUsersNotInGroup } from "@/utils/api";

export interface GroupUser {
  id: number;
  name: string;
  createdAt: string;
  description: string;
  picture: string;
  users: User[];
}

export interface User {
  Client_id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  NotDisturbe: boolean;
}

const page = async ({ params }: { params: { id: number } }) => {
  const data: GroupUser = await getusersByGroupe(params.id);
  const Users: User[] = await getUsersNotInGroup(params.id);

  return (
    <DashboardShell>
      <DashboardHeader heading={data.name} text="Manage Group users">
        <DialogAddUserGroup GroupId={data.id} Users={Users} />
      </DashboardHeader>
      <GroupsId id={params.id} />
      {/* <GroupUserADD/> */}
    </DashboardShell>
  );
};

export default page;
