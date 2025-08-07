// TagForm.js
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { fetchMappedTags, updateTagStatus } from "@/utils/api";
interface TagProps {
  subdomain: string | null;
  lang: string | null;
}

export function TagForm({
  subdomain,
  lang,
  tagsDictonary,
  tagsDescriptionDictionary,
}: {
  subdomain: string;
  lang: string;
  tagsDictonary: {
    [key: string]: string;
  };
  tagsDescriptionDictionary: {
    [key: string]: string;
  };
}) {
  const [formValues, setFormValues] = useState<any>({});
  const [mappedTagData, setMappedTagData] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [tagName, setTagName] = useState<string | null>(null);
  useEffect(() => {
    setIsLoading(true);
    const headers = {
      "x-tenant-id": subdomain, // Add any custom headers you require
    };
    // Fetch data from NestJS backend
    axios
      .get(process.env.NEXT_PUBLIC_API_URL + "/tags/mapped-data", { headers })
      .then((response) => {})
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchMappedTags(subdomain).then((mappedTagData: any) => {
      setMappedTagData(mappedTagData);
    });
  }, [subdomain]);
  console.log("mappedTagData", mappedTagData);

  const handleInputChange = (event: any) => {
    const { id, value } = event.target;
    setFormValues((prevValues: any) => ({
      ...prevValues,
      [id]: value,
    }));
  };

  const handleSubmit = async (event: any, name: string) => {
    event.preventDefault();
    setTagName(name);
    try {
      setIsLoading(true);
      const updatedValues = Object.keys(formValues).map((id) => ({
        id,
        value: formValues[id],
      }));
      const headers = {
        "x-tenant-id": subdomain, // Add any custom headers you require
      };
      await axios.post(
        process.env.NEXT_PUBLIC_API_URL + "/tags/update-values",
        updatedValues,
        { headers },
      );
      toast({
        variant: "successful",
        title: `${name} updated!`,
        duration: 2000,
        description: "Values updated successfully! 👍",
      });
    } catch (error) {
      console.error("Error updating values:", error);
      toast({
        variant: "destructive",
        title: `${name} updated!`,
        duration: 2000,
        description: "Error updating values 🥵",
      });
    }
    setIsLoading(false);
    setTagName(null);
  };
  //console.log(mappedTagData)

  const handleSwitchToggle = async (tagId: any, Active: any) => {
    try {
      // Mise à jour du statut du tag
      await updateTagStatus(subdomain, tagId, Active);

      // Mise à jour de l'affichage des tags
      const updatedTags = await fetchMappedTags(subdomain);
      setMappedTagData(updatedTags);
    } catch (error) {
      console.error("Error updating tag status:", error);
    }
  };

  return (
    <div className="grid p-6">
      {/* <div className='col-start-1 col-end-3'>
                        <DashboardHeader
                            heading="Dynamic Tags"
                            text="Manage Your Tags"

                        >
                        </DashboardHeader>
                    </div> */}

      <div className="grid grid-cols-2 p-6">
        {mappedTagData
          .sort((a: { name: number }, b: { name: number }) =>
            a.name > b.name ? 1 : b.name > a.name ? -1 : 0,
          )
          .map((tag: any) => (
            <div key={tag.name} className="mx-3 mb-10">
              <Card>
                <CardContent className="mt-4 grid gap-6">
                  <div className="flex items-center justify-between space-x-2">
                    <Label
                      htmlFor="necessary"
                      className="flex flex-col space-y-1"
                    >
                      <Label className="text-xl">
                        {tagsDictonary[tag.name]}{" "}
                      </Label>
                      <span className="font-normal leading-snug text-muted-foreground">
                        {tagsDescriptionDictionary[tag.description]}
                      </span>
                    </Label>
                    <div></div>
                    <div className="flex">
                      {/*<Sheet>*/}
                      {/*  <SheetTrigger asChild>*/}
                      {/*    <Button variant="ghost">*/}
                      {/*      <Settings className="mr-2 " />*/}
                      {/*    </Button>*/}
                      {/*  </SheetTrigger>*/}
                      {/*  <SheetContent>*/}
                      {/*    <SheetHeader>*/}
                      {/*      <SheetTitle>Edit {tag.name} Tag</SheetTitle>*/}
                      {/*      <SheetDescription>*/}
                      {/*        Make changes to your {tag.name} Tag here. Click*/}
                      {/*        /!* eslint-disable-next-line react/no-unescaped-entities *!/*/}
                      {/*        save when you're done.*/}
                      {/*      </SheetDescription>*/}
                      {/*    </SheetHeader>*/}
                      {/*    <form*/}
                      {/*      onSubmit={(e) => handleSubmit(e, tag.name)}*/}
                      {/*      className="flex w-full flex-col items-center justify-between"*/}
                      {/*    >*/}
                      {/*      <div className="grid gap-4 py-4">*/}
                      {/*        {tag.parameters.map((parameter: any) => (*/}
                      {/*          <div*/}
                      {/*            key={parameter.id}*/}
                      {/*            className="grid grid-cols-4 items-center gap-4"*/}
                      {/*          >*/}
                      {/*            <Label*/}
                      {/*              htmlFor={parameter.name}*/}
                      {/*              className="m-2"*/}
                      {/*            >*/}
                      {/*              {parameter.name.charAt(0).toUpperCase()}*/}
                      {/*              {parameter.name.slice(1)}:*/}
                      {/*            </Label>*/}
                      {/*            <Input*/}
                      {/*              className="w-60 rounded border p-1"*/}
                      {/*              type="text"*/}
                      {/*              name={parameter.name}*/}
                      {/*              id={parameter.id} // Set the id attribute to parameter.id*/}
                      {/*              defaultValue={parameter.value || ""}*/}
                      {/*              placeholder="Please put your value here..."*/}
                      {/*              onChange={handleInputChange}*/}
                      {/*            />*/}
                      {/*          </div>*/}
                      {/*        ))}*/}
                      {/*      </div>*/}
                      {/*    </form>*/}
                      {/*    <SheetFooter>*/}
                      {/*      <SheetClose asChild>*/}
                      {/*        <Button*/}
                      {/*          onClick={(e) => handleSubmit(e, tag.name)}*/}
                      {/*          type="submit"*/}
                      {/*        >*/}
                      {/*          Save changes*/}
                      {/*        </Button>*/}
                      {/*      </SheetClose>*/}
                      {/*    </SheetFooter>*/}
                      {/*  </SheetContent>*/}
                      {/*</Sheet>*/}

                      <Switch
                        className="mt-2"
                        id={tag.id}
                        defaultChecked={tag.active}
                        onCheckedChange={(e) =>
                          handleSwitchToggle(tag.id, !tag.active)
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
      </div>
    </div>
  );
}

export default TagForm;
