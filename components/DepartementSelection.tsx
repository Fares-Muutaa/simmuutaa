import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { forecastcfbd } from "@/data";
import * as React from "react";
import { useRouter } from "next/navigation";

export function DepartementSelection({
  domain = "",
  locale,
  id_product,
  site_prod,
  forecastcfg,
  hospitaltype,
  selectedSite,
  setSelectedSite,
  placeholder,
}: any) {
  const router = useRouter();

  return (
    <>
      {!domain.includes("ciusss") &&
      forecastcfg?.sidebarNav?.length >= 1 &&
      hospitaltype !== "provider" ? (
        <Select
          value={selectedSite || placeholder}
          onValueChange={(value: string) => {
            forecastcfg?.sidebarNav?.[0].href != "#" &&
              router.push(
                `/${locale}/dashboard/products/${id_product}/${value}`,
              );
            forecastcfg?.sidebarNav?.[0].href === "#" && setSelectedSite(value);
          }}
        >
          <SelectTrigger className="mx-2 w-fit min-w-[150px] border-cyan-700">
            <SelectValue
              placeholder={
                forecastcfg?.sidebarNav?.filter(
                  (item: any) => item.title === site_prod,
                )?.[0]?.title ||
                forecastcfg?.sidebarNav?.[0]?.title ||
                site_prod
              }
            />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {forecastcfg.sidebarNav?.map((item: any, index: number) => {
                return (
                  <SelectItem key={item.title} value={item.title}>
                    {item.desc}
                  </SelectItem>
                );
              })}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : (
        ""
      )}
      {hospitaltype === "provider" ? (
        <Select defaultValue="Aggregated">
          <SelectTrigger className="mx-3 w-[240px] border-cyan-700">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {forecastcfbd.map((item: any) => {
                return (
                  <SelectItem key={item.title} value={item.title}>
                    {item.title}
                  </SelectItem>
                );
              })}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : (
        ""
      )}
    </>
  );
}
