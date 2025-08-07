"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "ui";
import { UserOperations } from "./UserOperations";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { User } from "@/types";

interface UserItemProps {
  user: User;
  dictionary: {
    Edit: string;
    Deactivate: string;
    Delete: string;
    ConFirmDelete: string;
    ActionUndone: string;
    Cancel: string;
    ConFirmDeactivate: string;
    EditTitle: string;
    SomethingWentWrong: string;
  };
  onDelete: any;
}

export function PostUser({ user, dictionary, onDelete }: UserItemProps) {
  return (
    <div className="flex items-center justify-between p-3">
      <div className="grid grid-cols-3 gap-4">
        <div className="flex-none">
          {user.firstName && user.lastName ? (
            <Avatar className="ml-4 mt-2  h-16 w-16	 rounded-full object-cover">
              <AvatarImage alt="@shadcn" />
              <AvatarFallback>
                {user?.firstName.toUpperCase()?.charAt(0)}
                {user?.lastName.toUpperCase().charAt(0)}
              </AvatarFallback>
            </Avatar>
          ) : (
            <Avatar className="ml-4 mt-2  h-16 w-16	 rounded-full object-cover">
              <AvatarImage alt="@shadcn" />
              <AvatarFallback>MT</AvatarFallback>
            </Avatar>
          )}

          {/* <Icons.user className="w-[100px] mt-5"  size={40}/>  */}
        </div>

        <div className="w-90 col-span-2 ml-[-50] mt-4">
          <div style={{ whiteSpace: "nowrap" }} className=" flex w-80">
            <p className="justify-start text-lg font-semibold  hover:underline">
              {user.firstName} {user.lastName}
            </p>
            {user.state === "inactive" && (
              <Badge className={`ml-4 w-fit bg-red-600`}> disabled </Badge>
            )}
            {user.role === "admin" && (
              <Badge className={`ml-4 w-fit bg-green-500`}> {user.role} </Badge>
            )}
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{user.email.trim()}</p>
            <p className="text-sm text-muted-foreground">
              {}
              {user.sessions.authenticated_at
                ? format(
                    new Date(user.sessions.authenticated_at),
                    "MMMM dd, yyyy HH:mm",
                  )
                : ""}
            </p>
          </div>
        </div>

        <div>
          {/* <p className="text-sm text-muted-foreground">
                        {formattedDate}
                    </p> */}
        </div>
      </div>

      <UserOperations onDelete={onDelete} dictionary={dictionary} User={user} />
    </div>
  );
}

PostUser.Skeleton = function PostUserSkeleton() {
  return (
    <div className="p-4">
      <div className="space-y-3">
        <Skeleton className="h-5 w-2/5" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
};
