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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import clipboardCopy from "clipboard-copy";
import { Copy, CopyCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Configuration, FrontendApi } from "@ory/client";
import { edgeConfig } from "@ory/integrations/next";

interface DialogGroupProps {
  subdomain: string | null;
  DictonaryApiKey: {
    Name: string;
    Creatsecretkey: string;
    Description: string;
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
const ory = new FrontendApi(new Configuration(edgeConfig));

export interface GenerateApiKeyPayload {
  apiKey: string;
  hashedKey: string;
}
const DialogApiKey = ({ subdomain, DictonaryApiKey }: DialogGroupProps) => {
  const [name, setname] = useState<string>("");
  const [description, setdescription] = useState<string>("");
  const [base64Image, setBase64Image] = useState<any>("");
  const [ApiKey, setApiKey] = useState<string>("");
  const [isMutating, setIsMutating] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [show, setIsshow] = useState<boolean>();
  const [copy, setIsCopy] = useState<boolean>(false);
  const { toast } = useToast();
  const [userId, setUserId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [showApi, setIsshowApi] = useState<boolean>(false);

  const router = useRouter();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: sessionData } = await ory.toSession();
        const sessionId = sessionData?.id;
        const userId = sessionData?.identity.id;
        if (sessionData) {
          setUserId(userId);
          setSessionId(sessionId);
        }
      } catch (error: any) {
        console.error("Error fetching data:", error.message);
      }
    };

    fetchData();
  }, []);
  const handleFormSubmit = async (event: any) => {
    event.preventDefault();
    setIsMutating(true);

    try {
      const response = await axios.post(
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        process.env.NEXT_PUBLIC_API_URL +
          `/api-keys/generate/${subdomain}/${name}`,
        {
          name: name,
          subdomain: subdomain,
        },
        {
          headers: {
            "Content-Type": "application/json",
            identity: sessionId,
            userid: userId,
          },
        },
      );

      const newGroup: GenerateApiKeyPayload = response.data;
      handleOpenChangeApi(true);

      setApiKey(newGroup.apiKey);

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

  const handleOpenChangeApi = (open: boolean) => {
    if (!open) {
    }

    setIsshowApi(open);
  };
  const handleCopyToClipboard = (text: string) => {
    clipboardCopy(text)
      .then(() => {
        toast({
          description: "Api key copied",
        });

        setIsCopy(true);
        setTimeout(() => {
          setIsCopy(false);
        }, 1000);
      })
      .catch((err: any) => {
        toast({
          title: "Something went wrong.",
          description: "the Api key was not copied. Please try again.",
          variant: "destructive",
        });
        console.error("Failed to copy text to clipboard:", err);
        // Handle the error, e.g., show an error message to the user
      });
  };
  console.log("userId", { userId, sessionId });

  return (
    <div>
      <Dialog open={show} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button>{DictonaryApiKey.Creatsecretkey}</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{DictonaryApiKey.Creatsecretkey}</DialogTitle>
            {/* <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription> */}
          </DialogHeader>
          <div className="grid gap-4 py-6">
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="name" className="mt-2 text-start">
                {DictonaryApiKey.Name} :
              </Label>
              <Input
                id="name"
                className="col-span-3 ml-[-20px]"
                onChange={(e) => setname(e.target.value)}
                value={name}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleFormSubmit} type="submit">
              {DictonaryApiKey.Savechanges}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showApi} onOpenChange={handleOpenChangeApi}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>{DictonaryApiKey.Creatsecretkey}</DialogTitle>
            <DialogDescription>{DictonaryApiKey.Description}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-6">
            <div className="grid grid-cols-8 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                API KEY
              </Label>
              <Input
                id="name"
                className="col-span-5"
                defaultValue={ApiKey}
                readOnly
              />
              {copy ? (
                <Button
                  onClick={() => handleCopyToClipboard(ApiKey)}
                  type="submit"
                >
                  <CopyCheck className="col-span-1" />
                </Button>
              ) : (
                <Button
                  onClick={() => handleCopyToClipboard(ApiKey)}
                  type="submit"
                >
                  <Copy className="col-span-1" />
                </Button>
              )}
              {/* <Button onClick={() => handleCopyToClipboard(ApiKey)}  type="submit">

              <Copy                 className="col-span-1"
/>
</Button> */}
            </div>
          </div>
          <DialogFooter></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DialogApiKey;
