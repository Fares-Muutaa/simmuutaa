"use client";
import { Icons } from "@/components/icons";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BdHospitalDto, SidebarNavItem } from "types";
import { Separator } from "ui";

interface DashboardNavProps {
  items: SidebarNavItem[];
  [key: string]: any;
  dataHospitalsubhealth?: BdHospitalDto[] | null;
  hospitaltype?: string;
  params?: any;
}

export function DashboardNav({
  items,
  dataHospitalsubhealth,
  hospitaltype,
  params,
}: Readonly<DashboardNavProps>) {
  const path = usePathname();

  if (!items?.length) {
    return <></>;
  }
  let filtereditems = items; // Initialize filteredData with all items
  if (hospitaltype === "provider") {
    // If the user role is "user," filter the items
    filtereditems = items.filter(
      (item) =>
        item.title !== "BCH REQ ISSUE 13/12/2023" &&
        item.title !== "Inventory EP IR Cath" &&
        item.title !== "ODC" &&
        item.title !== "Inventory EP NON Parex" &&
        item.title !== "Inventory Cath NON Parex" &&
        item.title !== "Inventory IR NON Parex" &&
        item.title !== "Supplier",
    );
  }
  const IconbD = Icons["database"];

  return (
    <nav className="grid items-start gap-2">
      {hospitaltype === "provider" ? (
        <div>
          <Select
            defaultValue={
              dataHospitalsubhealth ? dataHospitalsubhealth[0].name : ""
            }
          >
            <SelectTrigger className="mx-3 w-[240px] border-cyan-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {dataHospitalsubhealth?.map((item, index) => {
                  return (
                    <SelectItem key={item.id} value={item.name}>
                      {item.name}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      ) : null}

      {filtereditems.map((item: any, index: number) => {
        const Icon = Icons[item.icon ?? "arrowRight"];
        return (
          item.href && (
            <Link key={item.href} href={item.disabled ? "/" : item.href}>
              <span
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                  path === item.href ? "bg-accent" : "bg-transparent",
                  item.disabled ? "cursor-not-allowed opacity-80" : "",
                )}
              >
                <Icon className="mr-2 h-4 w-4" />

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="block w-[175px] truncate">
                        {item.title}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{item.title}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </span>
            </Link>
          )
        );
      })}
      {hospitaltype === "provider" ? (
        <div>
          <Separator className="my-4" />
          <Link href={`/${params.lang}/dataInsights/supplier_product_view`}>
            <span
              className={cn(
                "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                path === `/${params.lang}/dataInsights/supplier_product_view`
                  ? "bg-accent"
                  : "bg-transparent",
              )}
            >
              <IconbD className="mr-2 h-4 w-4" />

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="block w-[175px] truncate">
                      Inventory BD
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Inventory BD</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </span>
          </Link>
        </div>
      ) : null}
    </nav>
  );
}
