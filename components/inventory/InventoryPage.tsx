"use client";
import { DashboardHeader } from "@/components/header";
import { CardCost } from "@/components/inventory/CostCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTableSafetyStock } from "@/components/safetyStock/data-table";
import {
  columnsSafetyStock,
  ReducedSafetyStockColumns,
} from "@/components/safetyStock/columns";
import * as React from "react";
import { DepartementSelection } from "@/components/DepartementSelection";
import { useEffect, useState } from "react";
import { PageConfig } from "@/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChartCard } from "@/components/ChartCard";
import { DashboardShell } from "@/components/shell";
import { getInventoryDataWithDate } from "@/utils/api";
import { CanlendarDateFilterRangePicker } from "@/components/canlendar-date-filter-range-picker";
import { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Cross2Icon } from "@radix-ui/react-icons";
import { getInventoryOption } from "@/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

export default function InventoryPage2({
  datasafety,
  dictionary,
  lang,
  domain,
  subdomain,
  sessionId,
  userId,
}: any) {
  const [filteredDatasafety, setFilteredDatasafety] = useState<any[]>([]);
  const [selectedSite, setSelectedSite] = useState<string>("aggregated");
  const [selectedProdCode, setSelectedProdCode] = useState<string>("");
  const [selectedInv, setSelectedInv] = useState<string>(
    "DELTA_par_cost_current",
  );
  const [open, setOpen] = React.useState(false);
  const [sites, setSites] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [prodList, setProdList] = useState<any[]>([]);
  const [invForOneProd, setInvForOneProd] = useState<any[]>([]);
  const [filteredInvForOneProd, setFilteredInvForOneProd] = useState<any[]>([]);
  const [date, setDate] = React.useState<any>({});
  const [isChecked, setIsChecked] = React.useState(true);
  const ProductDetailsDictionary: any = dictionary.Product.ProductDetails;

  useEffect(() => {
    setLoading(true);
    const uniqueSites = [...new Set(datasafety.map((item: any) => item.site))];
    const uniqueProductCode: any[] = [
      ...new Set(
        datasafety
          .filter(
            (it: any) =>
              it.par_level !== "-" ||
              it.suggested_par_level !== "-" ||
              it.par_level !== "0" ||
              it.suggested_par_level !== "0",
          )
          .map((item: any) => item.product_code),
      ),
    ];
    const siteObjects: any = uniqueSites.map((site: any) => ({
      title: `${site}`,
      desc: `${ProductDetailsDictionary[site]}`,
      href: `#`,
      icon: "database",
    }));
    setSites(siteObjects);
    setProdList(uniqueProductCode);
    if (siteObjects?.filter((it: any) => it.title === selectedSite).length) {
      setFilteredDatasafety(
        datasafety.filter((it: any) => it.site === selectedSite),
      );
      getInventoryDataWithDate(
        selectedProdCode || uniqueProductCode[0],
        domain,
        selectedSite,
        sessionId,
        userId,
      )
        .then((res: any) => {
          setInvForOneProd(res);
          setDate({});
          setFilteredInvForOneProd(res);
        })
        .then(() => {
          setLoading(false);
        });
    } else {
      setFilteredDatasafety(datasafety);
    }
  }, [selectedProdCode, selectedSite]);

  const forecastcfg: PageConfig = {
    sidebarNav: [...sites],
  };
  const filterDataBySite = (site: string) => {
    setSelectedSite(site);
    const data = isChecked
      ? datasafety.filter((it: any) => it["DELTA_par"] >= -100)
      : datasafety;
    if (sites.filter((it: any) => it.title === site).length) {
      setFilteredDatasafety(data.filter((it: any) => it.site === site));
    } else {
      setFilteredDatasafety(data);
    }
  };
  const InvOptions = [
    {
      id: 1,
      key: "DELTA_par_cost_current",
      title: ProductDetailsDictionary["LatestPriceObserved"],
    },
    {
      id: 2,
      key: "DELTA_par_vchr_cost_max",
      title: ProductDetailsDictionary["HighestVoucherSpendPrice"],
    },
    {
      id: 3,
      key: "DELTA_par_vchr_cost_min",
      title: ProductDetailsDictionary["LowestVoucherSpendPrice"],
    },
    {
      id: 4,
      key: "DELTA_par_cost_max",
      title: ProductDetailsDictionary["HighestInventoryPrice"],
    },
    {
      id: 5,
      key: "DELTA_par_cost_min",
      title: ProductDetailsDictionary["LowestInventoryPrice"],
    },
  ];
  const onSelectDate = (range: any, type: any) => {
    type === "range" && setDate(range);
    if (range === undefined) {
      setFilteredInvForOneProd(invForOneProd);
    } else if (range?.from && range?.to) {
      const from = new Date(range?.from).toISOString().split("T")[0];
      const to = new Date(range?.to).toISOString().split("T")[0];
      setFilteredInvForOneProd(
        invForOneProd.filter((it) => it.created >= from && it.created <= to),
      );
    } else if (range?.from) {
      setFilteredInvForOneProd(
        invForOneProd.filter(
          (it) =>
            it.created >= new Date(range?.from).toISOString().split("T")[0],
        ),
      );
    } else if (range?.to) {
      setFilteredInvForOneProd(
        invForOneProd.filter(
          (it) => it.created <= new Date(range?.to).toISOString().split("T")[0],
        ),
      );
    }
  };
  const handleOnChange = (checked: boolean) => {
    setIsChecked(checked);
    // const data = checked ? filteredDatasafety.filter(
    //         (it) => it["DELTA_par"] >= -100,
    //     ) : filteredDatasafety
    // setFilteredDatasafety(data);
  };

  // cache tout produit donc le delta_par est inférieur à -100
  const dataForTotals = isChecked
    ? filteredDatasafety.filter((it) => parseInt(it["DELTA_par"]) >= -100)
    : filteredDatasafety;

  return (
    <DashboardShell>
      <DashboardHeader heading="Par levels" text="Manage par levels">
        <div className="flex w-full flex-row flex-wrap items-center justify-end space-x-4">
          <span className={""}>
            {filteredDatasafety[0]?.created
              ? new Date(filteredDatasafety[0]?.created).toLocaleDateString(
                  lang,
                )
              : ""}
          </span>
          <Select
            value={selectedInv || "DELTA_par_cost_current"}
            onValueChange={(value: string) => {
              setSelectedInv(value);
            }}
          >
            <SelectTrigger className="mx-1 w-fit min-w-[260px] border-cyan-700">
              <SelectValue placeholder={selectedInv} className="px-2" />
            </SelectTrigger>
            <SelectContent>
              {InvOptions?.map((inv: any) => (
                <SelectItem key={inv.id} value={inv.key}>
                  {inv.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DepartementSelection
            domain={domain}
            locale={lang}
            placeholder="aggregated"
            site_prod={"aggregated"}
            forecastcfg={forecastcfg}
            hospitaltype=""
            selectedSite={selectedSite}
            setSelectedSite={filterDataBySite}
          />
        </div>
      </DashboardHeader>
      <div className="flex justify-start">
        {dataForTotals.length ? (
          <CardCost
            CostOverAll={parseFloat(
              dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj[selectedInv]),
                0,
              ),
            ).toFixed(2)} // somme de toutes les valeurs
            CostOverAllRate={
              (dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj[selectedInv]),
                0,
              ) *
                100) /
              dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj["CurrentCost"]),
                0,
              )
            }
            CostReducing={parseFloat(
              dataForTotals
                ?.filter((it) => it[selectedInv] < 0)
                ?.reduce((acc, obj) => acc + parseFloat(obj[selectedInv]), 0),
            ).toFixed(2)} // somme des valeurs negatives
            CostReducingRate={
              (dataForTotals
                ?.filter((it) => it[selectedInv] < 0)
                ?.reduce((acc, obj) => acc + parseFloat(obj[selectedInv]), 0) *
                100) /
              dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj["CurrentCost"]),
                0,
              )
            }
            CostIncrease={parseFloat(
              dataForTotals
                ?.filter((it) => it[selectedInv] > 0)
                ?.reduce((acc, obj) => acc + parseFloat(obj[selectedInv]), 0),
            ).toFixed(2)} // somme des valeurs positives
            CostIncreaseRate={
              (dataForTotals
                ?.filter((it) => it[selectedInv] < 0)
                ?.reduce((acc, obj) => acc + parseFloat(obj[selectedInv]), 0) *
                100) /
              dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj["CurrentCost"]),
                0,
              )
            }
            QuantityReducing={parseFloat(
              dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj["DELTA_par"]),
                0,
              ),
            ).toFixed(2)}
            QuantityReducingRate={
              (dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj["DELTA_par"]),
                0,
              ) *
                100) /
              dataForTotals?.reduce(
                (acc, obj) => acc + parseFloat(obj["par_level"]),
                0,
              )
            }
            invType={
              InvOptions?.filter((it) => it.key === selectedInv)[0].title
            }
            site={ProductDetailsDictionary[selectedSite]}
            dictionnary={ProductDetailsDictionary}
          />
        ) : (
          ""
        )}
      </div>
      <Tabs defaultValue="Par Gain">
        <TabsList className="grid w-[730px] grid-cols-2">
          <TabsTrigger value="Par Gain">
            {ProductDetailsDictionary.ParGainPotential}
          </TabsTrigger>
          <TabsTrigger value="Par Adjustment Progress">
            {ProductDetailsDictionary.ParAdjustmentProgress}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="Par Gain" className="flex w-[77vw] flex-col">
          <div className="flex h-full w-full flex-row items-center justify-between">
            <div className="mr-4 h-full w-full">
              {filteredDatasafety && (
                <DataTableSafetyStock
                  dictonary={dictionary.Product.Table}
                  isChecked={isChecked}
                  handleOnChange={handleOnChange}
                  updateTableView={(columns: any[]) => {
                    columns
                      ?.filter((it) => {
                        return InvOptions.some((el) => it.id.includes(el.key));
                      })
                      .map((it) => {
                        if (it.id === selectedInv) {
                          it.toggleVisibility(true);
                        } else {
                          it.toggleVisibility(false);
                        }
                      });
                  }}
                  selectedInv={selectedInv}
                  columns={columnsSafetyStock}
                  data={
                    isChecked
                      ? filteredDatasafety.filter(
                          (it) => it["DELTA_par"] >= -100,
                        )
                      : filteredDatasafety
                  }
                />
              )}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="Par Adjustment Progress">
          <div className="flex h-full w-full flex-row items-center justify-between">
            <div className="mr-4 min-h-full w-full">
              {loading ? (
                <Skeleton className="m-2 min-w-[35vw] rounded-md">
                  <EmptyPlaceholder className="m-1 w-full">
                    <EmptyPlaceholder.Icon name="info" />
                    <EmptyPlaceholder.Title>
                      {dictionary.DashBoard.PleaseWait}...
                    </EmptyPlaceholder.Title>
                    <EmptyPlaceholder.Description>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    </EmptyPlaceholder.Description>
                  </EmptyPlaceholder>
                </Skeleton>
              ) : (
                ""
              )}
              {typeof window !== "undefined" && !loading ? (
                <ChartCard
                  productId={selectedProdCode || prodList[0]}
                  lang={lang}
                  domain={domain}
                  site_prod={"aggregated"}
                  forecastcfg={forecastcfg}
                  hasData={filteredInvForOneProd.length > 0}
                  isLoading={loading}
                  waitingMessage={dictionary.DashBoard.PleaseWait}
                  option={getInventoryOption(
                    selectedProdCode || prodList[0],
                    subdomain,
                    "",
                    selectedSite || "aggregated",
                    lang == "en" ? "en-US" : "fr",
                    filteredInvForOneProd,
                    dictionary.Product.chart,
                  )}
                  title={ProductDetailsDictionary.ParlevelProgress}
                  noDataMessage={`no data available for ${selectedProdCode || prodList[0]} and ${selectedSite || "aggregated"}`}
                  className="m-2 h-full min-h-[200px] w-full"
                >
                  <div
                    className={
                      "flex w-full flex-col items-center justify-start space-y-3"
                    }
                  >
                    <div
                      className={
                        "flex flex-row items-center justify-start space-x-3"
                      }
                    >
                      <span>{ProductDetailsDictionary.ProductCode}</span>
                      {filteredDatasafety?.length ? (
                        <Popover open={open} onOpenChange={setOpen}>
                          <PopoverTrigger
                            className={
                              "mx-1 w-fit min-w-[260px] border-cyan-700"
                            }
                            asChild
                          >
                            <Button
                              variant="outline"
                              role="combobox"
                              aria-expanded={open}
                              className="w-[200px] justify-between"
                            >
                              {prodList?.length
                                ? prodList.find(
                                    (framework) =>
                                      framework === selectedProdCode,
                                  ) || prodList?.[0]
                                : "Select product Code..."}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-[200px] min-w-[260px] p-0">
                            <Command>
                              <CommandInput
                                placeholder={`${ProductDetailsDictionary.SearchProductCode}...`}
                              />
                              <CommandEmpty>No framework found.</CommandEmpty>
                              <CommandGroup
                                className={"max-h-[200px] overflow-scroll"}
                              >
                                {prodList.map((prod) => (
                                  <CommandItem
                                    key={prod}
                                    value={prod}
                                    onSelect={(currentValue) => {
                                      setSelectedProdCode(
                                        currentValue === selectedProdCode
                                          ? ""
                                          : currentValue,
                                      );
                                      setOpen(false);
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        selectedProdCode === prod
                                          ? "opacity-100"
                                          : "opacity-0",
                                      )}
                                    />
                                    {prod}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      ) : (
                        ""
                      )}
                    </div>
                    <div className="flex w-full flex-row flex-nowrap items-center justify-center">
                      <CanlendarDateFilterRangePicker
                        className="h-8 px-2 align-middle"
                        date={date}
                        lang={lang}
                        translation={ProductDetailsDictionary}
                        placeholder={ProductDetailsDictionary.Selectdaterange}
                        // fromDate={filteredInvForOneProd.length > 0 ? new Date(filteredInvForOneProd
                        //     ?.sort((a, b) => (a.created > b.created) ? 1 : ((b.created > a.created) ? -1 : 0))?.[0].created) : new Date("2023-11-01")}
                        // toDate={filteredInvForOneProd.length > 0 ? new Date(filteredInvForOneProd
                        //     ?.sort((a, b) => (a.created < b.created) ? 1 : ((b.created < a.created) ? -1 : 0))?.[0].created) : new Date()}
                        setDate={(range: DateRange | undefined) =>
                          onSelectDate(range, "range")
                        }
                        className2="h-8 w-[300px] lg:w-full lg:w-full lg:mw-auto"
                      />
                      {date?.from && date?.to ? (
                        <Button
                          variant="ghost"
                          onClick={() => {
                            onSelectDate(undefined, "range");
                          }}
                          className="h-8 px-2 lg:px-3"
                        >
                          {ProductDetailsDictionary.Reset}
                          <Cross2Icon className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </ChartCard>
              ) : (
                ""
              )}
            </div>

            <div className="mx-2 w-full">
              {loading ? (
                <Skeleton className="m-2 h-full min-w-[35vw] rounded-md">
                  <EmptyPlaceholder className="m-1 h-full min-h-[400px] w-full">
                    <EmptyPlaceholder.Icon name="info" />
                    <EmptyPlaceholder.Title>
                      {dictionary.DashBoard.PleaseWait}
                    </EmptyPlaceholder.Title>
                    <EmptyPlaceholder.Description>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    </EmptyPlaceholder.Description>
                  </EmptyPlaceholder>
                </Skeleton>
              ) : (
                ""
              )}
              {filteredInvForOneProd.length && !loading ? (
                <DataTableSafetyStock
                  dictonary={dictionary.Product.Table}
                  columns={ReducedSafetyStockColumns}
                  data={filteredInvForOneProd}
                />
              ) : (
                ""
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  );
}
