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
import Image from "next/image";
import { useRouter } from "next/router";
import * as React from "react";
import { Input, Label } from "ui";

async function deleteGroup(groupId: number) {
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/group/${groupId}`,
      {
        method: "DELETE",
      },
    );
    if (!response?.ok) {
      toast({
        title: "Something went wrong.",
        description: "the group was not deleted. Please try again.",
        variant: "destructive",
      });
    }

    return true;
  } catch (e: any) {
    console.log("deleteGroup", e.message);
  }
  return false;
}

async function EditGroup(
  groupId: number,
  name: string,
  description: string,
  picture: string,
) {
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/group/${groupId}`,
      {
        method: "PATCH", //
        body: JSON.stringify({
          name: name,
          description: description,
          picture: picture,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    if (!response?.ok) {
      toast({
        title: "Something went wrong.",
        description: "the group was not Edited. Please try again.",
        variant: "destructive",
      });
    }
    if (response.ok) {
      return true;
    }
  } catch (e: any) {
    console.log("deleteGroup", e.message);
  }
  return false;
}

interface GroupItemProps {
  group: {
    id: number;
    name: string;
    createdAt: string;
    description: string;
    picture: string;
  };
}

export function PostOperations({ group }: GroupItemProps) {
  const router = useRouter();
  const [showDeleteAlert, setShowDeleteAlert] = React.useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = React.useState<boolean>(false);
  const [name, setname] = React.useState<string>(group.name);
  const [description, setdescription] = React.useState<string>(
    group.description,
  );
  const [base64Image, setBase64Image] = React.useState<any>(group.picture);
  const handleImageUpload = (event: any) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setBase64Image(reader.result);
    };

    reader.readAsDataURL(file);
  };
  const [showEditAlert, setShowEditAlert] = React.useState<boolean>(false);
  const [isEditLoading, setIsEditLoading] = React.useState<boolean>(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          role="dialog"
          className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors hover:bg-muted"
        >
          <Icons.ellipsis className="h-4 w-4" />
          <span className="sr-only">Open</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setShowEditAlert(true)}>
            Edit
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="flex cursor-pointer items-center text-destructive focus:text-destructive"
            onSelect={() => setShowDeleteAlert(true)}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to delete this group?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async (event) => {
                event.preventDefault();
                setIsDeleteLoading(true);

                const deleted = await deleteGroup(group.id);

                if (deleted) {
                  setIsDeleteLoading(false);
                  setShowDeleteAlert(false);
                  router.reload();
                }
              }}
              className="bg-red-600 focus:ring-red-600"
            >
              {isDeleteLoading ? (
                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Icons.trash className="mr-2 h-4 w-4" />
              )}
              <span>Delete</span>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showEditAlert} onOpenChange={setShowEditAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Edit Group</AlertDialogTitle>
            {/* <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription> */}
            <div className="grid gap-4 py-6">
              <div className="flex justify-center	">
                {base64Image ? (
                  <Image
                    className="h-16 w-16 justify-center rounded-full	object-cover"
                    alt="group image"
                    src={base64Image}
                    width={250}
                    height={250}
                  />
                ) : (
                  <Icons.group className="mt-5 w-[100px]" size={40} />
                )}
              </div>
              <div className="grid  w-full grid-cols-4 items-center gap-1.5">
                <Label htmlFor="picture" className="text-right">
                  Picture
                </Label>
                <Input
                  id="picture"
                  type="file"
                  className="col-span-3"
                  accept="image/png , image/jpeg"
                  onChange={handleImageUpload}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label
                  data-testid="group-name"
                  htmlFor="name"
                  className="text-right"
                >
                  Name
                </Label>
                <Input
                  id="name"
                  className="col-span-3"
                  onChange={(e) => setname(e.target.value)}
                  value={name}
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  description
                </Label>
                <Input
                  id="description"
                  className="col-span-3"
                  onChange={(e) => setdescription(e.target.value)}
                  value={description}
                />
              </div>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async (event) => {
                event.preventDefault();
                setIsEditLoading(true);

                const Edit = await EditGroup(
                  group.id,
                  name,
                  description,
                  base64Image,
                );

                if (Edit) {
                  setIsEditLoading(false);
                  setShowEditAlert(false);
                  router.reload();
                }
              }}
              className="bg-red-600 focus:ring-red-600"
            >
              {isEditLoading ? (
                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Icons.trash className="mr-2 h-4 w-4" />
              )}
              <span>Edit</span>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
