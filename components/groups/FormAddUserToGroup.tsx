"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "ui";
import * as z from "zod";

const FormSchema = z.object({
  Users: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one item.",
  }),
});

interface UsersProps {
  Users: any;
  GroupId: number;
}

export function CheckboxReactHookFormMultiple({
  Users,
  GroupId,
}: Readonly<UsersProps>) {
  const router = useRouter();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      Users: [],
    },
  });
  const AddUserTogroup = async (groupId: number, userId: any) => {
    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_API_URL + `/group/add-user`,
        {
          method: "POST", // or 'PATCH' depending on your API
          body: JSON.stringify({ groupId: groupId, userId: userId }),
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (response.ok) {
        router.refresh();
      } else {
        console.error(
          `Failed to add user id ${userId} to group id ${groupId}.`,
        );
      }
    } catch (e: any) {
      console.log("addUserToGroup", e.message); //
    }
  };

  function getUserIdByUsername(username: string) {
    const user: any = Users.find((o: any) => o.username === username);
    return user?.Client_id;
  }

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    const userIdSelected = data.Users.map((username) =>
      getUserIdByUsername(username),
    );

    for (const userId of userIdSelected) {
      await AddUserTogroup(GroupId, userId);
    }
    toast({
      title: `You have added this users to the group 
      ${JSON.stringify(data.Users, null, 2)}`,
      // description: (
      //   <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
      //     <code className="text-white">username : {JSON.stringify(data.Users, null, 2)}</code>
      //   </pre>
      // ),
    });
  };

  return (
    <div {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="Users"
          render={() => (
            <FormItem>
              <div className="mb-4">
                {/* <FormLabel className="text-base">Sidebar</FormLabel> */}
                <FormDescription>
                  Select the users to be added to the group.
                </FormDescription>
              </div>
              {Users.map((item: any) => (
                <FormField
                  key={item.Client_id}
                  control={form.control}
                  name="Users"
                  render={({ field }) => {
                    return (
                      <FormItem
                        key={item.Client_id}
                        className="flex flex-row items-start space-x-3 space-y-0"
                      >
                        <FormControl>
                          <Checkbox
                            className="mt-[10px]"
                            checked={field.value?.includes(item.username)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([
                                    ...field.value,
                                    item.username,
                                  ])
                                : field.onChange(
                                    field.value?.filter(
                                      (value) => value !== item.username,
                                    ),
                                  );
                            }}
                          />
                        </FormControl>
                        <FormLabel className="font-normal">
                          <div className="flex">
                            <div>
                              <Avatar>
                                <AvatarImage alt="@shadcn" />
                                <AvatarFallback>
                                  {item.firstName.charAt(0)}
                                  {item.lastName.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                            </div>
                            <div className="ml-4 mt-3">{item.username}</div>
                          </div>
                        </FormLabel>
                      </FormItem>
                    );
                  }}
                />
              ))}
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
}
