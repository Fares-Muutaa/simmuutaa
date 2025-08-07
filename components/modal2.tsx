"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu";
import React, { useEffect, useState } from "react";

interface ModalProps {
  isOpen?: boolean;
  title?: string;
  handleClose: () => void;
}

type Checked = DropdownMenuCheckboxItemProps["checked"];
type ReportType = {
  id: string;
  name: string;
  checked: Checked;
};
type ReportIds = {
  typeId: string;
  typeName: string;
  id: string;
  name: string;
  checked: Checked;
};
const initData = {
  name: "",
  description: "",
  type: [],
};
export default function Modal2({
  reportType,
  onSavingReport,
  getTypeIdsCallback,
  idsList,
}: any) {
  const [data, setData] = useState(initData);
  const [open2, setOpen2] = useState(false);
  const handleChance = (e: any) => {
    const { name, value, typeId } = e.target;
    name === "typeId" && getTypeIdsCallback(value);
    setData((prev: any) => {
      return {
        ...prev,
        ...(name === "typeId"
          ? {
              type: [
                ...value.map((val: any) => {
                  return {
                    typeId: val,
                    ids: [],
                  };
                }),
              ],
            }
          : name === "Ids"
            ? {
                type: [
                  ...prev.type.map((type1: any) => {
                    if (type1.typeId === typeId) {
                      type1.ids = value
                        .map((val: any) => {
                          if (val.typeId === typeId) {
                            return val.id;
                          }
                        })
                        .filter((val: any) => val !== undefined);
                    }
                    return type1;
                  }),
                ],
              }
            : {
                [name]: value,
              }),
      };
    });
  };
  const [Rtype, setRType] = React.useState<ReportType[]>([]);
  const [Ids, setIds] = React.useState<ReportIds[]>([]);
  useEffect(() => {
    Rtype.length === 0 &&
      setRType(reportType.map((type2: any) => ({ ...type2, checked: false })));
    idsList.length > 0 && setIds(idsList || []);
  }, [reportType, idsList, Rtype?.length]);
  const handleAddReport = (data: any) => {
    onSavingReport(data);
  };
  // console.log(data);

  return (
    <Dialog>
      <DialogTrigger asChild className="col-span-3">
        <Button
          variant="outline"
          className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Add report
        </Button>
      </DialogTrigger>
      <DialogContent className="h-[625px] items-start sm:max-w-[725px]">
        <DialogHeader>
          <DialogTitle>Add report</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when youre done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid w-[500px] gap-4 py-4">
          <div className="grid grid-cols-4 items-start gap-4">
            <Label className="text-left" htmlFor="name">
              Name
            </Label>
            <Input
              className="col-span-2"
              id="name"
              name="name"
              value={data.name}
              onChange={handleChance}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-left" htmlFor="description">
              Description
            </Label>
            <Input
              className="col-span-2"
              id="description"
              name="description"
              value={data.description}
              onChange={handleChance}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-left" htmlFor="username">
              Types
            </Label>

            {Rtype.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="col-span-2 w-auto">
                    {Rtype.filter((type) => type.checked)
                      .map((type) => type.name)
                      .join("; ") || "Select a type"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  {/*<DropdownMenuLabel>Appearance</DropdownMenuLabel>*/}
                  <DropdownMenuSeparator />
                  {Rtype.map((type5, index) => (
                    <DropdownMenuCheckboxItem
                      key={index}
                      checked={type5.checked}
                      onCheckedChange={(checked) => {
                        setRType((prev) => {
                          const next = [...prev];
                          next[index].checked = checked;
                          handleChance({
                            target: {
                              name: "typeId",
                              value: next
                                .filter((type4) => type4.checked)
                                .map((type4) => type4.id),
                            },
                          });
                          return next;
                        });
                      }}
                    >
                      {type5.name}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-left" htmlFor="buyerSupplier">
              select items
            </Label>
            {Ids && Ids.length > 0 && (
              <DropdownMenu open={open2}>
                <DropdownMenuTrigger asChild onClick={() => setOpen2(true)}>
                  <Button
                    variant="outline"
                    className="col-span-2 h-auto w-full"
                  >
                    {"Select items"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="h-auto max-h-[500px] w-[500px] overflow-auto"
                  align="start"
                  onPointerDownOutside={() => setOpen2(false)}
                  onEscapeKeyDown={() => setOpen2(false)}
                  onFocusOutside={() => setOpen2(false)}
                >
                  {/*<DropdownMenuLabel>Appearance</DropdownMenuLabel>*/}
                  <DropdownMenuSeparator />
                  {Ids.map((ids: any, index: number) => (
                    <DropdownMenuCheckboxItem
                      key={index}
                      checked={ids.checked}
                      onCheckedChange={(checked) => {
                        setIds((prev) => {
                          const next = [...prev];
                          next[index].checked = checked;
                          handleChance({
                            target: {
                              name: "Ids",
                              value: next
                                .filter((type8) => type8.checked)
                                .map((type9) => {
                                  return { typeId: type9.typeId, id: type9.id };
                                }),
                              typeId: ids.typeId,
                            },
                          });
                          return next;
                        });
                        setOpen2(true);
                      }}
                    >
                      {`${ids.typeName}:  (${ids.name})`}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
        <div
          className="grid h-[100px] max-h-[200px] w-full grid-cols-4 items-start overflow-auto"
          style={{
            backgroundColor: "rgba(126,137,255,0.15)",
            borderRadius: 15,
            padding: 10,
            width: "100%",
          }}
        >
          {...Ids.filter((type10) => type10.checked).map((type11) => {
            return (
              <div
                key={type11.id}
                className="m-2 flex w-auto flex-col items-center justify-center rounded-xl bg-indigo-400 p-1 text-center text-xs font-semibold text-white shadow-sm hover:bg-indigo-200
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <span className="text-xs font-semibold text-white">
                  {type11.id}
                </span>
              </div>
            );
          })}
        </div>
        <DialogFooter className="flex w-full items-center justify-around">
          {Ids && (Ids.length > 0 || data.description || data.name) && (
            <Button
              onClick={() => {
                setData(initData);
                setRType(
                  reportType.map((type12: any) => ({
                    ...type12,
                    checked: false,
                  })),
                );
                setIds([]);
              }}
            >
              {" "}
              Clear
            </Button>
          )}
          <Button type="submit" onClick={() => onSavingReport(data)}>
            {" "}
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
