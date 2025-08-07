"use client";

import * as process from "process";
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
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Icons } from "web/components/icons";
import { z } from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ui";
import axiosInstance from "@/utils/fetchwithaxios";
import { BdHospitalDto } from "@/types";

const FormSchema = z.object({
  name: z.string().nonempty("This field has to be filled."),
  description: z.string().nonempty("This field has to be filled."),
  datatransfer: z.string().nonempty("This field has to be filled."),
  email: z.string().nonempty("This field has to be filled."),
});
type User = z.infer<typeof FormSchema>;

export type hospital = BdHospitalDto;

export function DialogHospitalBD() {
  const router = useRouter();
  const { toast } = useToast();
  const [isFormValid, setIsFormValid] = useState(false);
  const [show, setShow] = useState<boolean>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      description: "",
      datatransfer: "Apikey",
      email: "",
    },
  });

  const onSubmit: SubmitHandler<User> = async (data, e) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post(
        process.env.NEXT_PUBLIC_API_URL + "/sub-health-system",
        {
          name: data.name,
          description: data.description,
          photo: "base64Image",
          consent: "Consent Pending",
          email: data.email,
          datatransfer: data.datatransfer,
        },
        {
          headers: {
            // Add your headers here
            "Content-Type": "application/json",
            "x-tenant-id": "bd",
          },
        },
      );

      if (response.status >= 200 && response.status < 300) {
        toast({
          description: "the hospital was added succefully",
        });
        setIsLoading(false);
        router.refresh();

        // Perform further actions based on success
      }
    } catch (error) {
      toast({
        title: "Something went wrong.",
        description: "add hospital, Please try again.",
        variant: "destructive",
      });
      setIsLoading(false);
    }

    handleOpenChange(false);
  };
  const handleOpenChange = (open: boolean) => {
    setShow(open);
  };
  const watchFields = watch(["name", "description"]);
  useEffect(() => {
    setIsFormValid(
      Object.keys(watchFields).every((key: any) => !!watchFields[key]),
    );
  }, [watchFields]);
  return (
    <div>
      <Dialog open={show} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button>Add hospital </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add Hospital</DialogTitle>
          </DialogHeader>
          <form
            className="w-[550px] overflow-auto"
            onSubmit={handleSubmit((data, e) => onSubmit(data, e))}
          >
            <div className="ml-3 w-[520px]">
              <Label>Name</Label>
              <Input
                id="text"
                className="col-span-3 mb-3 mt-2"
                type="text"
                defaultValue=""
                {...register("name", { required: true })}
              />

              {errors.name && (
                <p className="text-sm font-medium text-destructive">
                  {errors.name?.message}
                </p>
              )}
              <Label>Description</Label>
              <Input
                id="description"
                className="col-span-3 mb-3 mt-2"
                type="text"
                defaultValue=""
                {...register("description", { required: true })}
              />

              {errors.description && (
                <p className="text-sm font-medium text-destructive">
                  {errors.description?.message}
                </p>
              )}

              <Label>Email</Label>
              <Input
                id="email"
                className="col-span-3 mb-3 mt-2"
                type="text"
                defaultValue=""
                {...register("email", { required: true })}
              />

              {errors.email && (
                <p className="text-sm font-medium text-destructive">
                  {errors.email?.message}
                </p>
              )}
              <Controller
                control={control}
                name="datatransfer"
                rules={{ required: true }} // Add validation rules if necessary
                render={({ field }) => (
                  <>
                    <Label>Data transfer</Label>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger className="mb-3 mt-2 w-[180px]">
                        <SelectValue placeholder="Roles" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Api key">Api key</SelectItem>
                        <SelectItem value="File upload">File upload</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.datatransfer && (
                      <p className="text-sm font-medium text-destructive">
                        {errors.datatransfer?.message}
                      </p>
                    )}
                  </>
                )}
              />

              <div className="mt-4 flex w-full flex-row items-center justify-end">
                <Button disabled={!isFormValid || isLoading} type="submit">
                  {isLoading ? (
                    <Icons.Spinner className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    ""
                  )}
                  Save change
                </Button>
              </div>
            </div>
          </form>
          <DialogFooter></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
