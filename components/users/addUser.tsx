"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import { FC, useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ui";
import { z } from "zod";
import { User } from "lucide-react";

const FormSchema = z.object({
  email: z
    .string()
    .min(1, { message: "This field has to be filled." })
    .email("This is not a valid email."),
  firstName: z.string().nonempty("This field has to be filled."),
  lastName: z.string().nonempty("This field has to be filled."),
  roles: z.string().nonempty("This field has to be filled."),
});

type User = z.infer<typeof FormSchema>;

type Session = {
  id: string;
  active: boolean;
  expires_at: string;
  authenticated_at: string;
  // ... other session properties
};

type Users = {
  oryID: string;
  email: string;
  state: string;
  firstName: string;
  lastName: string;
  role: string;
  sessions: Session;
};

interface DialogGroupProps {
  dictionary: {
    AddUser: string;
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    confirmPassword: string;
    Roles: string;
    Savechanges: string;
  };
  onAddUserSubmit: (newUserData: Users) => Promise<void>;
  userId: string;
  sessionId: string;
}

export type Group = {
  id: number;
  name: string;
  createdAt: string;
  description: string;
  picture: string;
};
const generateUniqueId = () => {
  return "_" + Math.random().toString(36).substring(2, 11);
};
const DialogUser: FC<DialogGroupProps> = ({
  dictionary,
  onAddUserSubmit,
  sessionId,
  userId,
}: any) => {
  const [isFormValid, setIsFormValid] = useState(false);
  const [show, setShow] = useState<boolean>();
  const uniqueId = generateUniqueId();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    control,
    formState: { errors },
  } = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      roles: "user",
    },
  });
  const onSubmit: SubmitHandler<User> = async (data, e) => {
    e?.target.reset(); // Reset the form manually
    reset();
    try {
      const response = await axios.post(
        process.env.NEXT_PUBLIC_API_URL + "/users",
        {
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          password: uniqueId,
          role: data.roles,
        },
        {
          headers: {
            identity: sessionId,
            userid: userId,
          },
        },
      );

      if (response) {
        const UserAdd: Users = {
          oryID: response?.data?.id,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          sessions: {
            id: "",
            active: true,
            expires_at: "",
            authenticated_at: "",
          },
          role: data.roles,
          state: "active",
        };
        await onAddUserSubmit(UserAdd);
        toast({
          description: "user added succefully",
        });
      }
    } catch (error) {
      toast({
        title: "Something went wrong.",
        description: "the user was not added. Please try again.",
        variant: "destructive",
      });
    }
    handleOpenChange(false);
  };

  const handleOpenChange = (open: boolean) => {
    setShow(open);
  };
  const watchFields = watch(["email", "firstName", "lastName", "roles"]);
  useEffect(() => {
    setIsFormValid(
      Object.keys(watchFields).every((key: any) => !!watchFields[key]),
    );
  }, [watchFields]);
  return (
    <div>
      <Dialog open={show} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button>{dictionary.AddUser} </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>{dictionary.AddUser}</DialogTitle>
            <User
              className="ml-[220px] flex h-16 w-16 items-center justify-center rounded-full  object-cover"
              size={40}
            />
          </DialogHeader>
          <form onSubmit={handleSubmit((data, e) => onSubmit(data, e))}>
            <Label>{dictionary.email}</Label>
            <Input
              id="email"
              className="col-span-3 mb-3 mt-2"
              type="email"
              defaultValue=""
              {...register("email", { required: true })}
            />

            {errors.email && (
              <p className="text-sm font-medium text-destructive">
                {errors.email?.message}
              </p>
            )}
            <Label>{dictionary.firstName}</Label>
            <Input
              id="firstName"
              className="col-span-3 mb-3 mt-2"
              type="text"
              defaultValue=""
              {...register("firstName", { required: true })}
            />

            {errors.firstName && (
              <p className="text-sm font-medium text-destructive">
                {errors.firstName?.message}
              </p>
            )}
            <Label>{dictionary.lastName}</Label>
            <Input
              id="lastName"
              className="col-span-3 mb-3 mt-2"
              type="text"
              defaultValue=""
              {...register("lastName", { required: true })}
            />

            {errors.lastName && (
              <p className="text-sm font-medium text-destructive">
                {errors.lastName?.message}
              </p>
            )}
            <Controller
              control={control}
              name="roles"
              rules={{ required: true }} // Add validation rules if necessary
              render={({ field }) => (
                <>
                  <Label>{dictionary.Roles}</Label>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <SelectTrigger className="mb-3 mt-2 w-[180px]">
                      <SelectValue placeholder="Roles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">user</SelectItem>
                      <SelectItem value="admin">admin</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.roles && (
                    <p className="text-sm font-medium text-destructive">
                      {errors.roles?.message}
                    </p>
                  )}
                </>
              )}
            />

            <Button disabled={!isFormValid} className="mt-2" type="submit">
              {dictionary.Savechanges}
            </Button>
          </form>
          <DialogFooter></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DialogUser;
