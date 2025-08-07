import { CalendarDatePicker } from "@/components/calendar-date-picker";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/components/ui/use-toast";
import * as React from "react";
import { useState } from "react";
import { ActiveModifiers, DateRange } from "react-day-picker";

interface ModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  name: string;
  title: string;
  columns: any;
  dictionary: any;
  createNewData: (name: string, data: any) => any;
  loading: boolean;
  icon?: string;
}

const Modal = ({
  dictionary,
  open,
  setOpen,
  name,
  title,
  columns,
  createNewData,
  loading,
  icon = "add",
}: ModalProps) => {
  const [data, setData] = useState<any>(
    columns.reduce((acc: any, curr: any) => ((acc[curr] = ""), acc), {}),
  );
  const [reponse, setResponse] = useState<any>({});
  const { toast } = useToast();
  // const requiredField = ["name", "date", "physicianId", "surgeryId", "productCode"];
  const handleSave = async () => {
    const res: any = await createNewData(name, data);
    res?.id && setResponse(res);
    setTimeout(() => {
      if (res.code === 200) {
        setData({});
        setOpen(false);
        toast({
          variant: "default",
          title: dictionary.successful,
          description: res?.message,
        });
      } else if (res.code === 404)
        toast({
          variant: "destructive",
          title: dictionary.sWrong,
          description: res?.message,
          duration: 2000,
          action: (
            <ToastAction altText="Try again" onClick={() => handleSave()}>
              {dictionary.tryAgain}
            </ToastAction>
          ),
        });
    }, 1000);
    setResponse({});
  };
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };
  const onSelectDate = (range: any, name: any) => {
    handleChange({
      target: { name, value: range?.toISOString()?.split("T")?.[0] },
    });
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[725px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {/* eslint-disable-next-line react/no-unescaped-entities */}
            {dictionary.modalMessage}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {columns.map((column: any, id: number) => {
            return (
              <div key={id}>
                {column === "date" || column === "entryDate" ? (
                  <div key={id} className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor={column} className="text-right">
                      {column.split(/(?=[A-Z][a-z])/).join(" ")}
                    </Label>
                    <CalendarDatePicker
                      name={dictionary.Pickadate}
                      date={data[column] ? new Date(data[column]) : undefined}
                      setDate={(range: DateRange | undefined) => {
                        console.log(range);
                        onSelectDate(range, column);
                      }}
                      // captionLayout="dropdown"
                      fromYear={2015}
                      toYear={new Date().getFullYear()}
                    />
                  </div>
                ) : (
                  <div key={id} className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor={column} className="text-right">
                      {column.split(/(?=[A-Z][a-z])/).join(" ")}
                    </Label>
                    <Input
                      id={column}
                      value={data[column] || ""}
                      name={column}
                      className="col-span-3"
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSave}>
            {loading ? (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            ) : icon === "add" ? (
              <Icons.add className="mr-2 h-4 w-4" />
            ) : null}
            {dictionary.saveChanges}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
