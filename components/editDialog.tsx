"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import * as Dialog from "@radix-ui/react-dialog";
import React from "react";

const wait = () => new Promise((resolve) => setTimeout(resolve, 1000));

export default function EditDialog({ open, setOpen, id }: any) {
  console.log(id);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
        <Dialog.Overlay className="data-[state=open]:animate-overlayShow fixed inset-0 bg-black/10" />
        {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
        <Dialog.Content className="data-[state=open]:animate-contentShow fixed left-[50%] top-[50%] max-h-[85vh] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-[6px] bg-white p-[25px] shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none">
          <Dialog.Title className="m-0 text-[17px] font-medium text-indigo-950">
            Edit report
          </Dialog.Title>
          <Dialog.Description className="mb-5 mt-[10px] text-[15px] leading-normal text-indigo-900">
            Make changes to the report here. Click save when youre done.
          </Dialog.Description>
          <fieldset className="mb-[15px] flex items-center gap-5">
            <label
              className="w-[90px] text-right text-[15px] text-violet-900"
              htmlFor="name"
            >
              Name
            </label>
            <input
              className="inline-flex h-[35px] w-full flex-1 items-center justify-center rounded-[4px] px-[10px] text-[15px] leading-none text-violet-900 shadow-[0_0_0_1px] shadow-violet-700 outline-none focus:shadow-[0_0_0_2px] focus:shadow-violet-700"
              id="name"
              defaultValue="Pedro Duarte"
            />
          </fieldset>
          <fieldset className="mb-[15px] flex items-center gap-5">
            <label
              className="w-[90px] text-right text-[15px] text-violet-900"
              htmlFor="Description"
            >
              Description
            </label>
            <input
              className="inline-flex h-[35px] w-full flex-1 items-center justify-center rounded-[4px] px-[10px] text-[15px] leading-none text-violet-900 shadow-[0_0_0_1px] shadow-violet-700 outline-none focus:shadow-[0_0_0_2px] focus:shadow-violet-700"
              id="Description"
              defaultValue="@peduarte"
            />
          </fieldset>
          <fieldset className="mb-[15px] flex items-center gap-5">
            <Label className="text-right" htmlFor="username">
              Types
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dark">Buyer</SelectItem>
                <SelectItem value="system">Supplier</SelectItem>
              </SelectContent>
            </Select>
          </fieldset>

          <fieldset className="mb-[15px] flex items-center gap-5">
            <Label className="text-right" htmlFor="username">
              select items
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select buyer or supplier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </fieldset>
          <div className="flex justify-end gap-[25px]">
            <Dialog.Close asChild>
              <button
                type="submit"
                className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Save changes
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
