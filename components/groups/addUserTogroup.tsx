"use client";

import { User } from "@/app/[domain]/[lang]/(main)/healthsystem/groups/[id]/page";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useState } from "react";
import { CheckboxReactHookFormMultiple } from "./FormAddUserToGroup";

export type Group = {
  id: number;
  name: string;
  createdAt: string;
  description: string;
  picture: string;
};

interface UsersProps {
  Users: User[];
  GroupId: number;
}

const DialogAddUserGroup = ({ Users, GroupId }: UsersProps) => {
  const [show, setIsshow] = useState<boolean>(false);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Dialog is closing
      // Perform any necessary cleanup or additional logic
    }
    setIsshow(open);
  };

  return (
    <div>
      <Dialog open={show} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button disabled={true}> Add User to group </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add new User to group</DialogTitle>
          </DialogHeader>
          <CheckboxReactHookFormMultiple GroupId={GroupId} Users={Users} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DialogAddUserGroup;
