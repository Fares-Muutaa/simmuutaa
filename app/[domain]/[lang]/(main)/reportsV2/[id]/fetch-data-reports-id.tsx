"use client";

import { Payment } from "@/app/[domain]/[lang]/(main)/dashboard/products/[id]/columns";
import { CreateButton } from "@/components/create-button";
import Loader from "@/components/loader";
import { DataTable } from "@/components/reports/data-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { getOptions } from "@/utils";
import {
  fetchProductViewById,
  fetchTags,
  getConsumptionsData,
  getProductReportView,
  fetchForecastsByProduct,
  getReportbyId,
  getreplenishmentData,
} from "@/utils/api";
import { ColumnDef } from "@tanstack/react-table";
import * as React from "react";
import { useEffect, useState } from "react";
import ProductDetailsCard from "@/components/products/ProductDetails";
import { ChartCard } from "@/components/ChartCard";

interface TableTranslation {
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
  total: string;
  emptyPrev: string;
}

export default function FetchDataReportsId({
  id,
  tableTranslation,
  tableTranslation2,
  addReportTranslation,
  domain,
  subdomain,
  PreferenceCardForecast,
  DataInventory,
  hospitaltype,
  locale,
  ProductDetailsDictonary,
  chartDictonary,
  tagsDictonary,
  sessionId,
  userId,
}: Readonly<{
  domain: string;
  subdomain: string;
  PreferenceCardForecast: any[];
  DataInventory: any;
  locale: string;
  id: string;
  addReportTranslation: any;
  tableTranslation: TableTranslation;
  tableTranslation2: any;
  tagsDictonary: any;
  chartDictonary: any;
  hospitaltype: string;
  ProductDetailsDictonary: any;
  sessionId: string;
  userId: string;
}>) {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedTags, setSelectedTags] = useState([]);
  const [metaData, setMetaData] = useState<any>({});
  const [date, setDate] = React.useState<any>({});
  const [report, setReport] = useState<any>({});
  const [filteredReport, setFilteredReport] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [previewColumn, setPreviewColumn] = useState<ColumnDef<any>[]>([]);
  const [isChecked, setIsChecked] = React.useState(false);
  const [currentProduct, setCurrentProduct] = useState<any>(null);
  const [id_product, setId_product] = useState<any>(null);
  const [tags, setTags] = useState<any[]>([]);
  const [myProducts, setMyProducts] = useState<any>({});
  const [forecast, setForecast] = useState<Payment[]>([]);
  const [dataConsumption, setDataConsumption] = useState<any[]>([]);
  const [replenishmentDatas, setReplenishmentDatas] = useState<any[]>([]);
  const [selectedSite, setSelectedSite] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getReportbyId(id, domain)
      .then((ReportData) => {
        if (!ReportData?.[0]) {
          setIsLoading(false);
          return;
        }
        setReport(ReportData[0]);
        return ReportData[0];
      })
      .then((res: any) => {
        getPreviewData(res, date);
      })
      .then(() => {
        setIsLoading(false);
      });
    return () => {
      setFilteredReport([]);
      setPreviewColumn([]);
      setReport({});
      setIsLoading(false);
    };
  }, [id, isChecked, domain]);

  async function clickAction(_: any, Item: any) {
    setOpen(!open);
    setIsLoading(true);
    setId_product(Item);
    fetchTags(domain).then((tags: any) => {
      setTags(tags);
    });
    fetchProductViewById(Item, domain).then((data) => {
      setMyProducts(data);
      setCurrentProduct(data);
    });
    fetchForecastsByProduct(Item, domain).then((data) => {
      setForecast(data);
    });

    getreplenishmentData(Item, domain, sessionId, userId)
      .then((res) => {
        setReplenishmentDatas(res);
        setSelectedSite(res?.[0]?.site);
        getConsumptionsData(Item, domain, res?.[0]?.site || "").then((res2) => {
          setDataConsumption(res2);
        });
      })
      .then(() => {
        setIsLoading(false);
      });
  }

  function getNewData(
    page: number,
    rowsPerPage: number,
    sortBy: string,
    sortDesc: string,
    searchValue: string,
    tags: number[],
    filters: any,
    addReportTranslation: any,
    tagsDictonary: any,
    range?: any,
    // clickAction?: (e: any, Item: any) => Promise<void>
  ) {
    getProductReportView(
      domain,
      page || 1,
      rowsPerPage || 10,
      sortBy || "Item",
      sortDesc || "ASC",
      searchValue || "",
      tags || [],
      filters,
      addReportTranslation,
      tagsDictonary,
      range,
      isChecked,
      clickAction,
    ).then(({ columns, data, metaData }: any) => {
      if (!data?.[0]) {
        setFilteredReport([]);
        setPreviewColumn([]);
        setIsLoading(false);
        return;
      }
      setPreviewColumn(columns);
      setFilteredReport(data);
      setMetaData(metaData);
      setPreviewColumn(columns || []);
      setRowsPerPage(metaData?.take);
      setIsLoading(false);
    });
  }

  const getPreviewData = async (report: any, range?: any) => {
    getNewData(
      page,
      rowsPerPage,
      "Item",
      "ASC",
      "",
      selectedTags,
      report?.configuration,
      addReportTranslation,
      tagsDictonary,
      range !== undefined && range,
      // clickAction
    );
  };
  const handleOnChange = (checked: boolean) => {
    setIsChecked(checked);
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
              {metaData?.itemCount
                ?.toString()
                .replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1 ") || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex min-h-full w-[100%] grid-cols-4 items-start justify-around overflow-auto rounded-lg p-2">
        <DataTable
          columns={previewColumn}
          data={filteredReport}
          meta={metaData}
          page={page || 1}
          domain={domain.replace("%3A", ":")}
          pageSizeOptions={[5, 10, 20, 30, 40, 50]}
          pageSize={rowsPerPage}
          initialState={{
            pagination: {
              paginationModel: { page: page - 1, pageSize: rowsPerPage },
            },
          }}
          onPaginationModelChange={(model: {
            page: number;
            pageSize: number;
          }): void => {
            setPage(model.page + 1);
            setRowsPerPage(model.pageSize);
            setIsLoading(true);
            getNewData(
              model.page + 1,
              model.pageSize,
              "Item",
              "ASC",
              "",
              selectedTags,
              report.configuration,
              addReportTranslation,
              tagsDictonary,
              date,
              // clickAction
            );
          }}
          hasPreviousPage={metaData?.hasPreviousPage || false}
          hasNextPage={metaData?.hasNextPage || false}
          paginationMode="server"
          scrollbarSize={0}
          getNewData={getNewData}
          tableTranslation={tableTranslation2}
          setSelectedTags={setSelectedTags}
          selectedTags={selectedTags}
          loading={isLoading}
          setLoading={setIsLoading}
          tagsDictonary={tagsDictonary}
          filters={report.configuration}
          addReportTranslation={addReportTranslation}
          enableDateForecast
          handleOnChange={handleOnChange}
          DelEmptyPrev={true}
          isChecked={isChecked}
          date={date}
          setDate={setDate}
        />
      </div>

      <div className="w-full">
        <Sheet open={open && myProducts && !isLoading} onOpenChange={setOpen}>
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
              setMyProducts({});
              setId_product(null);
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
                  <ProductDetailsCard
                    ProductDetailsDictonary={ProductDetailsDictonary}
                    tagDictonary={tagsDictonary}
                    currentProduct={currentProduct}
                    tags={tags}
                  />
                </CardContent>
              </Card>
              {typeof window !== "undefined" ? (
                <ChartCard
                  productId={id_product}
                  isLoading={isLoading}
                  hasData={id_product && forecast.length > 0 && !isLoading}
                  option={getOptions(
                    id_product,
                    subdomain,
                    hospitaltype,
                    selectedSite || "aggregated",
                    locale == "en" ? "en-US" : "fr",
                    forecast,
                    PreferenceCardForecast,
                    DataInventory,
                    replenishmentDatas,
                    dataConsumption,
                    chartDictonary,
                  )}
                  title={ProductDetailsDictonary.HistoricalData}
                  description={ProductDetailsDictonary.Presenthistoricaldata}
                  noDataMessage={ProductDetailsDictonary.NoForecast}
                  className={"mt-4"}
                />
              ) : (
                ""
              )}
              <CreateButton
                className="mx-2 mt-4"
                name={ProductDetailsDictonary.MoreInfo}
                link={`/${locale}/dashboard/products/${id_product}`}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
