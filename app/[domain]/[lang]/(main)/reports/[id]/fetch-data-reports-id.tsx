"use client";

import { Payment } from "@/app/[domain]/[lang]/(main)/dashboard/products/[id]/columns";
import { CreateButton } from "@/components/create-button";
import Loader from "@/components/loader";
import { PreviewTable } from "@/components/reports/preview-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { combineAndReplaceObjectsByKey, getOptions } from "@/utils";
import { getReportbyId, getReportByProduct, getSortIcon } from "@/utils/api";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CaretSortIcon,
} from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
import ReactEcharts from "echarts-for-react";
import { useEffect, useState } from "react";
import * as React from "react";
import { DateRange } from "react-day-picker";

interface tableTranslation {
  SearchDescription: string;
  Page: string;
  Forecast: string;
  Rowsperpage: string;
  of: string;
  View: string;
  Togglecolumns: string;
  Noresults: string;
  Selectdaterange: string;
  Tags: string;
  Reset: string;
  row: string;
  selected: string;
  emptyPrev: string;
  total: string;
}

export default function FetchDataReportsId({
  id,
  tableTranslation,
  addReportTranslation,
  domain,
  PreferenceCardForecast,
  DataInventory,
  locale,
  ProductDetailsDictonary,
  chartDictonary,
  tagDictonary,
  lang,
}: {
  domain: string;
  PreferenceCardForecast: any[];
  DataInventory: any;
  locale: string;
  id: string;
  addReportTranslation: any;
  tableTranslation: tableTranslation;
  tagDictonary: any;
  chartDictonary: any;
  ProductDetailsDictonary: any;
  lang: string;
}) {
  const [report, setReport] = useState<any>({});
  const [filteredReport, setFilteredReport] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [previewColumn, setPreviewColumn] = useState<ColumnDef<any>[]>([]);
  const [isChecked, setIsChecked] = React.useState(false);

  const [id_product, setIdProduct] = useState<any>(null);

  const [currentProduct, setCurrentProduct] = useState<any>(null);
  const [myproducts, setmyProducts] = useState<any>({});
  const [forecast, setForecast] = useState<Payment[]>([]);
  const [open, setOpen] = useState(false);
  // eslint-disable-next-line turbo/no-undeclared-env-vars
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : null;

  useEffect(() => {
    setIsLoading(true);
    getReportbyId(id, domain).then((ReportData: any) => {
      if (!ReportData?.[0]) {
        return;
      }
      // console.log("first",datareport[0])
      setReport(ReportData[0]);
    });
    getReportByProduct(id, domain).then((data) => {
      if (!data?.[0]) {
        setFilteredReport([]);
        setPreviewColumn([]);
        setIsLoading(false);
        return;
      }
      const { AllData, tempColumns } = getTableColumns(data, "Item");
      let result: any = AllData.filter((item) => {
        let nullCount = 0;
        for (const key in item) {
          if (item[key] === 0 || item[key] === null) {
            nullCount++;
            if (nullCount >= 4) {
              return false;
            }
          }
        }
        return true;
      });

      if (isChecked) {
        setFilteredReport(result);
      } else {
        setFilteredReport(AllData);
      }

      // setFilteredReport(AllData);
      setPreviewColumn(tempColumns);
      setIsLoading(false);
    });
    return () => {
      setFilteredReport([]);
      setPreviewColumn([]);
      setReport({});
      setIsLoading(false);
    };
  }, [id, isChecked]);

  const getNewForecastData = (range: DateRange | any) => {
    setIsLoading(true);
    if (
      range !== undefined &&
      range.from !== undefined &&
      range.to !== undefined
    )
      getReportByProduct(id, domain).then((data) => {
        if (!data?.[0]) {
          setFilteredReport([]);
          setPreviewColumn([]);
          setIsLoading(false);
          return;
        }
        const { AllData, tempColumns } = getTableColumns(
          data.filter((item: any) => {
            const date = new Date(item.date);
            return date >= range?.from && date <= range?.to;
          }),
          "Item",
        );
        let result: any = AllData.filter((item) => {
          let nullCount = 0;
          for (const key in item) {
            if (item[key] === 0 || item[key] === null) {
              nullCount++;
              if (nullCount >= 4) {
                return false;
              }
            }
          }
          return true;
        });

        if (isChecked) {
          setFilteredReport(result);
        } else {
          setFilteredReport(AllData);
        }
        // setFilteredReport(AllData);
        setPreviewColumn(tempColumns);
        setIsLoading(false);
      });
    setIsLoading(false);
  };

  function getTableColumns(
    data: any,
    key: any,
  ): { AllData: any[]; tempColumns: ColumnDef<any>[] } {
    let tempColumns: ColumnDef<any>[] = [];
    const ActualData = data
      .filter((item: any) => item.type === "actual")
      .sort((a: any, b: any) =>
        a.date > b.date ? 1 : b.date > a.date ? -1 : 0,
      )
      .map((dt: any) => {
        delete dt.forecast_low;
        delete dt.forecast_high;
        delete dt.type;
        const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
        const forecast = Object.values(dt)[Object.keys(dt).indexOf("forecast")];
        dt[`${date}`] =
          typeof forecast === "string" ? parseInt(forecast) : forecast;
        delete dt.date;
        delete dt.forecast;
        return dt;
      });
    const FutureData = data
      .filter((item: any) => item.type === "future")
      .sort((a: any, b: any) =>
        a.date > b.date ? 1 : b.date > a.date ? -1 : 0,
      )
      .map((dt: any) => {
        delete dt.forecast_low;
        delete dt.forecast_high;
        delete dt.type;
        // delete dt.Item;
        // delete dt?.Descript;
        delete dt["Supplier num"];
        delete dt["Supplier name"];
        const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
        const forecast = Object.values(dt)[Object.keys(dt).indexOf("forecast")];
        dt[`${date}`] =
          typeof forecast === "string" ? parseInt(forecast) : forecast;
        delete dt.date;
        delete dt.forecast;
        return dt;
      });
    const DataActual = combineAndReplaceObjectsByKey(ActualData, key).map(
      (obj: any) => {
        const newObj: any = {};
        const objectProps = Object.keys(obj);
        const unknownProps = [
          ...objectProps.slice(0, 4),
          ...objectProps.slice(-6),
        ]; // Get the last ten properties
        unknownProps.forEach((prop) => {
          newObj[prop] = obj[prop];
        });
        return newObj;
      },
    );
    const DataForecast = combineAndReplaceObjectsByKey(FutureData, key);
    const AllData = combineAndReplaceObjectsByKey(
      [...DataActual, ...DataForecast],
      key,
    );
    const firstObject =
      AllData?.[0] && Object.keys(AllData?.[0]).includes("tags")
        ? {
            Item: null,
            tags: null,
            ...AllData?.[0],
          }
        : { ...AllData?.[0] };
    tempColumns = [
      ...tempColumns,
      ...(AllData?.[0] &&
        AllData?.[0]?.Descript &&
        Object.entries(firstObject)
          // ?.sort((a, b) => (a[0] < b[0]) ? 1 : ((b[0] < a[0]) ? -1 : 0))
          ?.filter(([key, value]) => key !== "Supplier num")
          ?.map(([key, value]: any, index) => {
            return {
              accessorKey: key,
              header: ({ column }: any) => {
                return (
                  <div
                    className={`${
                      key.toLocaleLowerCase().includes("desc")
                        ? "w-[180px]"
                        : "w-[100px]"
                    } text-center`}
                  >
                    <Button
                      variant="ghost"
                      onClick={() =>
                        index < 3 &&
                        column.toggleSorting(column.getIsSorted() === "asc")
                      }
                      className={
                        index > 8 && key.includes("-")
                          ? "h-[90px] -rotate-90 px-0 text-center text-sky-600"
                          : index > 2 && key.includes("-")
                            ? "h-[90px] -rotate-90 text-center"
                            : "h-[90px] text-center"
                      }
                    >
                      {key.split("_").join(" ")}
                      {index < 3 && getSortIcon(column.getIsSorted())}
                      {/*{index < 3 && <ArrowUpDown className='ml-2 h-4 w-4' />}*/}
                    </Button>
                  </div>
                );
              },
              cell: ({ row }: any) => {
                const rowValue =
                  key === "date" ||
                  key === "entryDate" ||
                  key === "created" ||
                  key === "modified"
                    ? new Date(row?.getValue(key)).toLocaleDateString()
                    : row?.getValue(key);
                return (
                  <div
                    className={`${
                      key.toLocaleLowerCase().includes("desc")
                        ? "w-[180px]"
                        : "w-[100px]"
                    } text-center`}
                  >
                    {key === "tags" ? (
                      <div>
                        {value?.[0]?.id &&
                          row?.original?.tags?.map((tag: any) => (
                            <Badge
                              key={tag + Math.random()}
                              className={`mb-1 flex w-fit ${tag.background_color}`}
                            >
                              {tag.name}
                            </Badge>
                          ))}
                      </div>
                    ) : (
                      <div
                        className={
                          index > 8
                            ? `ml-2 w-full text-center font-medium text-sky-600`
                            : index > 2
                              ? `ml-2 w-full text-center font-medium`
                              : "w-[150px] text-left font-medium"
                        }
                      >
                        {rowValue}
                      </div>
                    )}
                  </div>
                );
              },
              ...(key === "tags" &&
                value?.[0]?.id && {
                  filterFn: (row: any, id: any, values: any) => {
                    let productTags =
                      row?.getValue(id)?.map((e: any) => e.name) || [];
                    for (let index = 0; index < productTags.length; index++) {
                      if (values.includes(productTags[index])) {
                        return true;
                      }
                    }
                    return false;
                  },
                }),
            };
          })),
    ];
    return { AllData, tempColumns };
  }

  const handleOnChange = () => {
    setIsChecked(!isChecked);
  };
  return (
    <>
      {isLoading && (
        <Loader
          size={8}
          className="pointer-events-none absolute top-[120px] h-8 w-8 -translate-y-1/3 lg:right-[12vw]  2xl:right-[16vw]"
          color={undefined}
        />
      )}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {tableTranslation.total}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {filteredReport?.length || 0}
            </div>
          </CardContent>
        </Card>
      </div>
      {/* report info*/}
      {/*<div  className='flex w-[100%] flex-col items-start justify-between'>*/}
      {/*  <h4 className="pl-8 text-lg font-bold md:text-xl">{report?.name}</h4>*/}
      {/*  <p className="pl-8 text-lg text-muted-foreground">{report?.description}</p>*/}
      {/*</div>*/}

      <div className="flex min-h-full w-[100%] grid-cols-4 items-start justify-around overflow-auto rounded-lg p-2">
        {previewColumn.length ? (
          <PreviewTable
            tableTranslation={tableTranslation}
            data={filteredReport}
            getNewForecastData={getNewForecastData}
            isChecked={isChecked}
            domain={domain}
            handleOnChange={handleOnChange}
            enableDateForecast
            columns={previewColumn}
            DelEmptyPrev={true}
          />
        ) : (
          ""
        )}
      </div>

      <div className="w-full">
        {myproducts && !isLoading ? (
          <Sheet open={open} onOpenChange={setOpen}>
            {/*<SheetTrigger asChild>*/}
            {/*  <Button variant="outline" className={"text-sky-700"}>*/}
            {/*    <Sparkles className="mr-2 h-4 w-4 text-sky-700" /> Product Info*/}
            {/*  </Button>*/}
            {/*</SheetTrigger>*/}
            <SheetContent
              className="w-[700px] sm:max-w-[700px] "
              onPointerDownOutside={() => {
                setOpen(false);
                setForecast([]);
                setCurrentProduct({});
                setmyProducts({});
                setIdProduct(null);
              }}
            >
              <div className="h-full w-full overflow-auto overscroll-none">
                <div className="space-y-2 px-2 py-6">
                  <div className="flex items-start justify-between space-x-2">
                    {/*<a*/}
                    {/*    className="flex cursor-pointer items-center text-lg font-medium text-foreground/60 transition-colors hover:text-foreground/80 sm:text-sm"*/}
                    {/*    href="https://muutaa.com/"*/}
                    {/*    target="_blank"*/}
                    {/*    rel="noopener noreferrer"*/}
                    {/*>*/}
                    {/*<Avatar className={""}>*/}
                    {/*  <AvatarImage*/}
                    {/*    className={"bg-gray-200 p-2"}*/}
                    {/*    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAgCAMAAADUt/MJAAAAJ1BMVEVHcEwuRzcNDxwLDBkNDxoNDhoMDhoNDxoNEBsNEBsNEBsMDhoNEBwHQsB8AAAADHRSTlMADfMi4zqKo81vU7vgEBwtAAABBklEQVQokW1SWYLFIAiTRRbr/c87Kji1r+XHFiQJwVL+AwT7VctXgPYRTF+1irPW9avWonbBEw1efRA5UmaBBx+48VRVeSOBMIbOdQtbsZ4fN1Kic+kRfvB75gpH3zlzKrbi+KoF5qSReeJ1+0EXzqKEV9hIjQo0rzCEK4zO8IBQ1wBq2NEUpyzpQQIxlKS6FriQu8n2UAxHbhCeNY6fXQuNcIXXYU1iEkqcwwa0mEUwz54f5OKwr+l2KG+X3OuC90DaLDskPdO317S9tveOcn9995273ZMmn82kM1q7+QZUNUSdOtcmF8B8ObxYgBYUxAswyNwp/OHnTzz6fuPm+2h07naW/gAQdw2NikM/bAAAAABJRU5ErkJggg=="*/}
                    {/*  />*/}
                    {/*  <AvatarFallback>M</AvatarFallback>*/}
                    {/*</Avatar>*/}
                    {/*</a>*/}
                  </div>
                </div>
                <Card className="col-span-4">
                  <CardHeader>
                    <CardTitle>
                      {ProductDetailsDictonary.Productinformation}
                    </CardTitle>
                    <CardDescription>
                      {ProductDetailsDictonary.ProductDetails}{" "}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form>
                      <div className="grid w-full items-center gap-2">
                        <div className="flex flex-col space-y-1.5">
                          <Label htmlFor="name">
                            {ProductDetailsDictonary.Code}{" "}
                          </Label>
                          <small className="pl-2 text-sm font-medium leading-none text-gray-600">
                            {myproducts?.INV_ITEM_ID}
                          </small>
                        </div>
                        <div className="flex flex-col space-y-1.5">
                          <Label htmlFor="name">
                            {ProductDetailsDictonary.Name}{" "}
                          </Label>
                          <small className="pl-2 text-sm font-medium leading-none text-gray-600">
                            {currentProduct?.NAME1}
                          </small>
                        </div>
                        <div className="flex flex-col space-y-1.5">
                          <Label htmlFor="name">
                            {ProductDetailsDictonary.Unit}
                          </Label>
                          <small className="pl-2 text-sm font-medium leading-none text-gray-600">
                            {currentProduct?.UNIT_OF_MEASURE}
                          </small>
                        </div>
                        <div className="flex flex-col space-y-1.5">
                          <Label htmlFor="name">
                            {ProductDetailsDictonary.Tags}{" "}
                          </Label>
                          <div className={"inline"}>
                            {currentProduct?.tags?.map((tag: any) => {
                              const TranslateTag =
                                tagDictonary[tag.name] || tag.name;
                              return (
                                <Badge
                                  key={tag.id}
                                  className={`mr-2 w-fit ${tag.background_color}`}
                                >
                                  {TranslateTag}
                                </Badge>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </form>
                  </CardContent>
                </Card>
                <Card className={"mt-4"}>
                  <CardHeader>
                    <CardTitle>
                      {ProductDetailsDictonary.HistoricalData}
                    </CardTitle>
                    <CardDescription>
                      {ProductDetailsDictonary.Presenthistoricaldata}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {id_product && forecast.length > 0 ? (
                      <ReactEcharts
                        option={getOptions(
                          id_product,
                          subdomain,
                          "",
                          "aggregated",
                          locale == "en" ? "en-US" : "fr",
                          forecast,
                          PreferenceCardForecast,
                          DataInventory,
                          [],
                          [],
                          chartDictonary,
                        )}
                        opts={{ renderer: "svg" }}
                      />
                    ) : (
                      <p>{ProductDetailsDictonary.NoForecast}</p>
                    )}
                  </CardContent>
                </Card>

                <CreateButton
                  className="mx-2 mt-4"
                  name={ProductDetailsDictonary.MoreInfo}
                  link={`/${locale}/dashboard/products/${id_product}`}
                />
              </div>
            </SheetContent>
          </Sheet>
        ) : null}
      </div>
    </>
  );
}
