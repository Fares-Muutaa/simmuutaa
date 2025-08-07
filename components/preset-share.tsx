import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CopyIcon, Share1Icon } from "@radix-ui/react-icons";
import { usePathname } from "next/navigation";

export function PresetShare() {
  const pathname = usePathname();
  console.log(pathname);
  const fullURL = window.location.origin + pathname;
  console.log(fullURL);
  const copyLinkToClipboard = () => {
    // Sélectionnez l'élément d'entrée
    const linkInput: any = document.getElementById("link");

    // Vérifiez si l'élément d'entrée existe
    if (linkInput) {
      // Sélectionnez le texte de l'élément d'entrée
      linkInput.select();

      // Copiez le texte dans le presse-papiers
      document.execCommand("copy");
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="border border-primary bg-sky-100 px-2 text-foreground lg:px-3 ">
          Share Link <Share1Icon className="ml-2 h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[520px]">
        <div className="flex flex-col space-y-2 text-center sm:text-left">
          <h3 className="text-lg font-semibold">Share Link</h3>
          <p className="text-sm text-muted-foreground">
            Anyone who has this link will be able to view this.
          </p>
        </div>
        <div className="flex items-center space-x-2 pt-4">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="link" className="sr-only">
              Link
            </Label>
            <Input id="link" defaultValue={fullURL} readOnly className="h-9" />
          </div>
          <Button
            type="button"
            size="sm"
            className="px-3"
            onClick={copyLinkToClipboard}
          >
            <span className="sr-only">Copy</span>
            <CopyIcon className="h-4 w-4" />
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
