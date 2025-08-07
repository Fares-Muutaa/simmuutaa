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
import axios from "axios";
import { useRouter } from "next/navigation";
import { FC, useState } from "react";
import Image from "next/image";
import { Icons } from "../icons";
interface dialogGroupProps {
  dictionary: {
    AddGroup: string;
    Picture: string;
    Name: string;
    description: string;
    Savechanges: string;
  };
}
type Groups = {
  Header: string;
  HeaderText: string;
  AddGroup: string;
  Picture: string;
  Name: string;
  description: string;
  Savechanges: string;
};
export type Group = {
  id: number;
  name: string;
  createdAt: string;
  description: string;
  picture: string;
};
const DialogGroup = ({ dictionary }: dialogGroupProps) => {
  const [name, setname] = useState<string>("");
  const [description, setdescription] = useState<string>("");
  const [base64Image, setBase64Image] = useState<any>("");
  const [groups, setGroups] = useState<Group[]>([]);
  const [isMutating, setIsMutating] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [show, setIsshow] = useState<boolean>();

  const router = useRouter();

  const defaultimage =
    "https://www.worldfuturecouncil.org/wp-content/uploads/2020/06/blank-profile-picture-973460_1280-1-705x705.png";
  const handleImageUpload = (event: any) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setBase64Image(reader.result);
    };

    reader.readAsDataURL(file);
  };
  const handleFormSubmit = async (event: any) => {
    event.preventDefault();
    setIsMutating(true);

    try {
      const response = await axios.post(
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        process.env.NEXT_PUBLIC_API_URL + "/group",
        {
          name: name,
          description: description,
          picture: base64Image,
        },
      );

      const newGroup = response.data;
      //    setdataGroups((prevGroups) => [...prevGroups, newGroup]);
      setname("");
      setdescription("");
      setBase64Image("");
    } catch (error) {
      console.error(error);
    }
    setIsMutating(false);
    handleOpenChange(false);

    router.refresh();
  };
  const handleOpenChange = (open: boolean) => {
    if (!open) {
    }

    setIsshow(open);
  };
  return (
    <div>
      <Dialog open={show} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button>{dictionary.AddGroup}</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{dictionary.AddGroup}</DialogTitle>
            {/* <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription> */}
          </DialogHeader>
          <div className="grid gap-4 py-6">
            <div className="flex justify-center	">
              {base64Image ? (
                <Image
                  className="h-16 w-16 justify-center rounded-full	 object-cover"
                  src={base64Image}
                  alt="Current profile photo"
                  width={250}
                  height={250}
                />
              ) : (
                <Icons.group
                  className="h-16 w-16 justify-center rounded-full	 object-cover"
                  size={40}
                />
              )}
            </div>
            <div className="grid  w-full grid-cols-4 items-center gap-1.5">
              <Label htmlFor="picture" className="text-right">
                {dictionary.Picture}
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
              <Label htmlFor="name" className="text-right">
                {dictionary.Name}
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
              <Label htmlFor="username" className="text-right">
                {dictionary.description}
              </Label>
              <Input
                id="description"
                className="col-span-3"
                onChange={(e) => setdescription(e.target.value)}
                value={description}
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleFormSubmit} type="submit">
              {dictionary.Savechanges}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DialogGroup;
