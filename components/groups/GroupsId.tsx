"use client";

import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { ComboboxDropdownMenu } from "@/components/groups/DropDownUserGroup";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getusersByGroupe } from "@/utils/api";
import React, { useEffect } from "react";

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

export default function GroupsId({ id }: any) {
  const [data, setData] = React.useState<GroupUser | null>(null);
  useEffect(() => {
    async function fetchData() {
      const data: GroupUser = await getusersByGroupe(id);
      setData(data);
    }
    fetchData();
  }, [id]);

  return (
    <div className="grid w-full divide-y divide-border rounded-3xl border">
      <div className="flex flex-col">
        <h3 className="w-full scroll-m-20 justify-items-center p-5 text-xl font-semibold tracking-tight ">
          Team members
        </h3>
        <div>
          {data?.users?.length ? (
            <div>
              {data.users.map((o) => (
                <div
                  className="mb-4 mt-8 grid flex-col items-center justify-between gap-0"
                  key={o.Client_id}
                >
                  <div className="ml-16 items-center">
                    <Avatar>
                      <AvatarImage alt="@shadcn" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="col-span-2 ml-[-170px] ">
                    <div>
                      <p className="text-lg font-semibold  hover:underline">
                        {o.username}
                      </p>
                    </div>
                    <div className="">
                      <p className="text-sm text-muted-foreground">{o.email}</p>
                    </div>
                    <div className="mt-[-15px]">
                      <ComboboxDropdownMenu
                        userId={o.Client_id}
                        GroupId={data.id}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyPlaceholder>
              <EmptyPlaceholder.Icon name="group" />
              <EmptyPlaceholder.Title>
                No team member exist yet
              </EmptyPlaceholder.Title>
              <EmptyPlaceholder.Description>
                You don&apos;t any team member yet. Start adding new team
                members to the group.
              </EmptyPlaceholder.Description>
              {/*<PostCreateButton variant="outline" />*/}
            </EmptyPlaceholder>
          )}
        </div>
      </div>
    </div>
  );
}
