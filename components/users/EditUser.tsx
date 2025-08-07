"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FC } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ui";
import { z } from "zod";

// import { Select, SelectContent, SelectItem, SelectValue ,SelectTrigger} from "ui";
enum Roles {
  User = "user",
  Admin = "admin",
}

const FormSchema = z.object({
  email: z
    .string()
    .min(1, { message: "This field has to be filled." })
    .email("This is not a valid email."),
  firstName: z.string().nonempty("This field has to be filled."),
  lastName: z.string().nonempty("This field has to be filled."),
  // password: z
  // .string()
  // .min(8, { message: "Password must be at least 8 characters." })
  // .regex(/^(?=.*\d)(?=.*[!@#$%^&*_-])(?=.*[a-zA-Z]).{8,}$/, {
  //   message:
  //     "Password must contain at least one number and one special character.",
  // }),
  //  confirmPassword:  z
  //  .string()
  //  .min(8, { message: "Password must be at least 8 characters." })
  //  .regex(/^(?=.*\d)(?=.*[!@#$%^&*_-])(?=.*[a-zA-Z]).{8,}$/, {
  //    message:
  //      "Password must contain at least one number and one special character.",
  //  }),
  role: z.string().nonempty("This field has to be filled."),
});
//   .refine((data)=>data.password === data.confirmPassword,{message : "password do not match",
// path:["confirmPassword"]});
type User = z.infer<typeof FormSchema>;

type Inputs = {
  username: string;
  email: string;
};
type Session = {
  id: string;
  active: boolean;
  expires_at: string;
  authenticated_at: string;
  // ... other session properties
};
type UserOry2 = {
  oryID: string;
  email: string;
  state: string;
  firstName: string;
  lastName: string;
  role: string;
  sessions: Session;
};

interface dialogUserProps {
  user: UserOry2;
  showEditAlert: boolean;
  setShowEditAlert: React.Dispatch<React.SetStateAction<boolean>>;
  handleEdit: (newUserData: UserOry2) => Promise<void>;
  sessionId: string;
  userId: string;
}

export type Group = {
  id: number;
  name: string;
  createdAt: string;
  description: string;
  picture: string;
};
const EditUserDialog: FC<dialogUserProps> = ({
  user,
  showEditAlert,
  setShowEditAlert,
  handleEdit,
  sessionId,
  userId,
}) => {
  const router = useRouter();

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
      ...user,
      // confirmPassword: "",
    },
  });
  const onSubmit: SubmitHandler<User> = async (data, e) => {
    try {
      const response = await axios.patch(
        process.env.NEXT_PUBLIC_API_URL + `/users/${user.oryID}`,
        {
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role,
        },
        {
          headers: {
            identity: sessionId,
            userid: userId,
          },
        },
      );
      if (response) {
        toast({
          description: "the user was updated successfully",
        });
      }
      const UserAdd: UserOry2 = {
        oryID: user.oryID,
        email: user.email,
        firstName: data.firstName,
        lastName: data.lastName,
        sessions: user.sessions,
        role: data.role,
        state: user.state,
      };
      await handleEdit(UserAdd);
    } catch (error) {
      toast({
        title: "Something went wrong.",
        description: "the user was not updated. Please try again.",
        variant: "destructive",
      });
    }
    setShowEditAlert(false);
  };

  console.log("sessionId", { sessionId, userId });

  return (
    <div>
      <form onSubmit={handleSubmit((data, e) => onSubmit(data, e))}>
        <Label>email</Label>
        <Input
          id="email"
          className="col-span-3  mb-3 mt-2"
          type="email"
          disabled
          defaultValue=""
          {...register("email", { required: true })}
        />

        {errors.email && (
          <p className="self-start rounded-md bg-yellow-100 px-2 py-1 italic text-red-500">
            {errors.email?.message}
          </p>
        )}
        <Label>first Name</Label>
        <Input
          id="firstName"
          className="col-span-3  mb-3 mt-2"
          type="text"
          defaultValue=""
          {...register("firstName", { required: true })}
        />

        {errors.firstName && (
          <p className="self-start rounded-md bg-yellow-100 px-2 py-1 italic text-red-500">
            {errors.firstName?.message}
          </p>
        )}
        <Label>last Name</Label>
        <Input
          id="lastName"
          className="col-span-3  mb-3 mt-2"
          type="text"
          defaultValue=""
          {...register("lastName", { required: true })}
        />

        {errors.lastName && (
          <p className="self-start rounded-md bg-yellow-100 px-2 py-1 italic text-red-500">
            {errors.lastName?.message}
          </p>
        )}

        {/* <Label >
                    password
              </Label>
              <Input
                id="passsword"
                className="col-span-3  mt-2 mb-3"
                type="password"
                defaultValue="" {...register("password", { required: true })}
              />

      {errors.password &&
                    <p className="bg-yellow-100 text-red-500 italic px-2 py-1 rounded-md self-start">
                        {errors.password?.message}
                    </p>}
                    <Label >
                    confirmPassword
              </Label>
              <Input
                id="password"
                className="col-span-3  mt-2 mb-3"
                type="password"
                defaultValue="" {...register("confirmPassword", { required: true })}
              />

      {errors.confirmPassword &&
                    <p className="bg-yellow-100 text-red-500 italic px-2 py-1 rounded-md self-start">
                        {errors.confirmPassword?.message}
                    </p>} */}

        <Controller
          control={control}
          defaultValue=""
          {...register("role", { required: true })}
          name="role"
          rules={{ required: true }} // Add validation rules if necessary
          render={({ field }) => (
            <>
              <Label>Roles</Label>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger className="mb-3  mt-2 w-[180px]">
                  <SelectValue placeholder="Roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">user</SelectItem>
                  <SelectItem value="admin">admin</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && <p>This field is required.</p>}
            </>
          )}
        />
        <div className="mt-5 flex flex-row justify-end">
          <div className="mr-[-10px] basis-1/4">
            <Button
              onClick={async (event) => {
                setShowEditAlert(false);
              }}
            >
              cancel
            </Button>
          </div>
          <div className="basis-1/2">
            <Button color="green" className=" " type="submit">
              Save changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditUserDialog;
