"use client";

import { Icons } from "@/components/icons";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";

import { useRouter } from "next/navigation";
import * as React from "react";
import EditUserDialog from "./EditUser";
import { Loader2, User as UserProfile, Ellipsis } from "lucide-react";

async function deleteUser(UserId: string, sessionId: string, userId: string) {
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/users/${UserId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          identity: sessionId,
          userid: userId,
        },
      },
    );

    if (!response?.ok) {
      toast({
        title: "Something went wrong.",
        description: "the user was not deleted. Please try again.",
        variant: "destructive",
      });
    }

    return true;
  } catch (e: any) {
    console.log("deleteUser", e.message);
  }
  return false;
}
async function desactivateUser(
  UserId: string,
  sessionId: string,
  userId: string,
) {
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/users/${UserId}/deactivate`,
      {
        method: "PATCH", //
        headers: {
          "Content-Type": "application/json",
          identity: sessionId,
          userid: userId,
        },
      },
    );

    if (!response?.ok) {
      toast({
        title: "Something went wrong.",
        description: "the user was not deactivated. Please try again.",
        variant: "destructive",
      });
    }

    return true;
  } catch (e: any) {
    console.log("desactivateUser", e.message);
  }
  return false;
}

export function UserOperations({
  User,
  dictionary,
  onDelete,
  handleEdit,
  sessionId,
  userId,
}: Readonly<any>) {
  const router = useRouter();
  const [showDeleteAlert, setShowDeleteAlert] = React.useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = React.useState<boolean>(false);

  const [isDesactivateLoading, setisDesactivateLoading] =
    React.useState<boolean>(false);

  const [showEditAlert, setShowEditAlert] = React.useState<boolean>(false);
  const [showDesactivateAlert, setshowDesactivateAlert] =
    React.useState<boolean>(false);
  const handleDelete = async (
    UserId: string,
    sessionId: string,
    userId: string,
  ) => {
    try {
      // Make an API request to delete the user
      const deletedUser = await deleteUser(UserId, sessionId, userId);
      if (deletedUser) {
        setIsDeleteLoading(false);
        setShowDeleteAlert(false);
        onDelete(UserId);
      }
      // If successful, invoke the onDelete callback
    } catch (error) {
      console.error(`Error deleting user ${User.oryID}:`, error);
    }
  };
  console.log("UserOperations", { sessionId, userId });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          // role="dialog"
          className="hover:bg-muted flex h-8 w-8 items-center justify-center rounded-md border transition-colors"
        >
          <Ellipsis className="h-4 w-4" />
          <span className="sr-only">Open</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setShowEditAlert(true)}>
            {dictionary.Edit}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-destructive focus:text-destructive flex cursor-pointer items-center"
            onSelect={() => setshowDesactivateAlert(true)}
          >
            {dictionary.Deactivate}
          </DropdownMenuItem>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            className="text-destructive focus:text-destructive flex cursor-pointer items-center"
            onSelect={() => setShowDeleteAlert(true)}
          >
            {dictionary.Delete}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{dictionary.ConFirmDelete}</AlertDialogTitle>
            <AlertDialogDescription>
              {dictionary.ActionUndone}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{dictionary.Cancel} </AlertDialogCancel>
            <AlertDialogAction
              onClick={async (event) => {
                event.preventDefault();
                setIsDeleteLoading(true);

                await handleDelete(User.oryID, sessionId, userId);
              }}
              className="bg-red-600 focus:ring-red-600"
            >
              {isDeleteLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Icons.trash className="mr-2 h-4 w-4" />
              )}
              <span>{dictionary.Delete} </span>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* // desactivate User dialog */}
      <AlertDialog
        open={showDesactivateAlert}
        onOpenChange={setshowDesactivateAlert}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{dictionary.ConFirmDeactivate}</AlertDialogTitle>
            <AlertDialogDescription>
              {dictionary.ActionUndone}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{dictionary.Cancel} </AlertDialogCancel>
            <AlertDialogAction
              onClick={async (event) => {
                event.preventDefault();
                setisDesactivateLoading(true);

                const Desactivate = await desactivateUser(
                  User.oryID,
                  sessionId,
                  userId,
                );

                if (Desactivate) {
                  setisDesactivateLoading(false);
                  setshowDesactivateAlert(false);
                  router.refresh();
                }
              }}
              className="bg-red-600 focus:ring-red-600"
            >
              {isDesactivateLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Icons.trash className="mr-2 h-4 w-4" />
              )}
              <span> {dictionary.Delete} </span>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {/* Edit user dialog */}
      <AlertDialog open={showEditAlert} onOpenChange={setShowEditAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{dictionary.EditTitle}</AlertDialogTitle>
            <UserProfile
              className="ml-[220px] flex h-16 w-16 items-center	 justify-center rounded-full  object-cover"
              size={40}
            />
            <EditUserDialog
              showEditAlert={showEditAlert}
              setShowEditAlert={setShowEditAlert}
              user={User}
              handleEdit={handleEdit}
              userId={userId}
              sessionId={sessionId}
            />
          </AlertDialogHeader>
          <AlertDialogFooter></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
