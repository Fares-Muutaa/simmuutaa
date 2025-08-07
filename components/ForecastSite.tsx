"use client";
import {
  columnsForecastPreference,
  columnsForecastV2,
  columnsForecastV2subproduct,
} from "@/app/[domain]/[lang]/(main)/dashboard/products/[id]/columns";
import { DataTable } from "@/app/[domain]/[lang]/(main)/dashboard/products/[id]/data-table";
import { DashboardHeader } from "@/components/header";
import ProductDetailsCard from "@/components/products/ProductDetails";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  fetchForecastMetrics,
  fetchForecastsByProduct,
  fetchProductViewById,
  fetchTags,
  getConsumptionsData,
  getForecastsByProductAndSite,
} from "@/utils/api";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { PageConfig } from "types";
import InventoryDetails from "./inventory/ProductInventory/InventoryDetails";
import ReplenishmentDetails from "./inventory/Replenishment/ReplenishmentDetails";
import ForecastAnalysis from "@/components/ForecastAnalysis";
import { currentDate, getCumulativeOptions, getOptions } from "@/utils";
import { ProductDetails } from "@/types/forecast";
import ForecastHeader from "@/components/ForecastHeader";
import { ChartCard } from "@/components/ChartCard";

export default function ProductsForecastDetails({
  ReplenishmentDictonary,
  ProductId,
  domain,
  ProductDetailsDictonary,
  DataInventory,
  InventoryDictonary,
  dictonary,
  ReplenishmentData,
  ReplenishmentDatas,
  PreferenceCardForecast = [],
  locale,
  chartDictonary,
  tagDictonary,
  Site,
  hospitaltype,
}: Readonly<ProductDetails>) {
  const [forecast, setForecast] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);

  const startingDate = "2021-08-01";
  let id_product = ProductId;
  let site_prod = Site ?? "aggregated";
  const [cummulativeSuggestedOrder, setCummulativeSuggestedOrder] =
    useState<boolean>(false);
  const [forecastMetrics, setForecastMetrics] = useState<any>([]);
  const [currentProduct, setCurrentProduct] = useState<any>(null);
  const [dataConsumption, setDataConsumption] = useState<any[]>([]);
  const [sites, setSites] = useState<any[]>([]); // État pour stocker la liste des sites
  const forecastImageRef = useRef<any>(null);
  const analysisImageRef = useRef<any>(null);
  const productImageRef = useRef<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  // eslint-disable-next-line turbo/no-undeclared-env-vars
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : null;

  useEffect(() => {
    setLoading(true);
    getForecastsByProductAndSite(id_product, site_prod, domain).then((data) => {
      setForecast(data);
    });
    fetchForecastsByProduct(id_product, domain)
      .then((data) => {
        const uniqueSites = [...new Set(data.map((item: any) => item.site))];
        const siteObjects: any = uniqueSites.map((site: any) => {
          return {
            title: `${site}`,
            desc: `${ProductDetailsDictonary[site] || site}`,
            href: `/${locale}/dashboard/products/${id_product}/${site}`,
            icon: "database",
          };
        });
        setSites(siteObjects);
        fetchForecastMetrics(id_product, domain).then((data) => {
          setForecastMetrics(data);
        });
        getConsumptionsData(
          id_product,
          domain,
          siteObjects.filter((item: any) => item.title === site_prod)?.[0]
            ?.title ||
            siteObjects?.[0]?.title ||
            site_prod,
        ).then((res) => {
          setDataConsumption(res);
        });
        fetchTags(domain)
          .then((tags: any) => {
            setTags(tags);
          })
          .then(() => {
            fetchProductViewById(id_product, domain).then((data) => {
              setCurrentProduct(data);
            });
          });
      })
      .then(() => {
        setLoading(false);
      });
  }, [id_product, domain, locale, site_prod]);

  const forecastcfg: PageConfig = {
    sidebarNav: sites,
  };

  const selectedSite =
    forecastcfg?.sidebarNav?.filter((item) => item.title === site_prod)?.[0]
      ?.title ||
    forecastcfg?.sidebarNav?.[0]?.title ||
    site_prod;

  let Allforecast_data = forecast?.filter(
    (item: any) =>
      item["product"] === id_product &&
      new Date(item.date) > new Date(startingDate) &&
      item.site === selectedSite,
  );

  let actual_data: any = forecast.filter(
    (item: any) =>
      item.type === "actual" &&
      item["product"] === id_product &&
      new Date(item.date) > new Date(startingDate) &&
      item.Actual !== "",
  );
  let allactualdateset = new Set([
    ...actual_data.map((item: any) => new Date(item.date)),
  ]);
  const minActualDate = new Date(Math.min(...allactualdateset));
  let PreferenceCardForecast_data = PreferenceCardForecast?.filter(
    (item) =>
      item.grm_original === `${id_product}.0` &&
      new Date(item.date) >= new Date(minActualDate),
  );

  let product_text = `${ProductDetailsDictonary.Manageproduct} ${id_product}.`;
  const isEmptyInventory = Object.keys(DataInventory).length === 0;
  const isEmptyReplenishments = Object.keys(ReplenishmentData).length === 0;
  // Create a map to associate dates with grm_original values
  const mergedArray = Allforecast_data.map((item1: any) => {
    const matchingItem = PreferenceCardForecast_data.find(
      (item2) => item2.date === item1.date,
    );

    if (matchingItem) {
      return { ...item1, quantity: matchingItem.quantity };
    } else {
      return { ...item1, quantity: "" };
    }
  });
  const handleSwitchChange = () => {
    setCummulativeSuggestedOrder(!cummulativeSuggestedOrder);
  };

  return (
    <>
      <DashboardHeader
        heading={ProductDetailsDictonary.Forecasts}
        text={product_text}
      >
        <ForecastHeader
          domain={domain}
          id_product={id_product}
          site_prod={site_prod}
          currentProduct={currentProduct}
          DataInventory={DataInventory}
          ReplenishmentData={ReplenishmentData}
          forecast={forecast}
          forecastcfg={forecastcfg}
          hospitaltype={hospitaltype}
          selectedSite={selectedSite}
          productImageRef={productImageRef}
          forecastImageRef={forecastImageRef}
          analysisImageRef={analysisImageRef}
          ProductDetailsDictonary={ProductDetailsDictonary}
          forecastMetrics={forecastMetrics}
          locale={locale}
          startingDate={startingDate}
        />
      </DashboardHeader>

      <div className="my-2 grid gap-4 px-0 md:grid-cols-2 lg:grid-cols-7">
        <Tabs defaultValue="Information" className="col-span-7 w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="Information">
              {ProductDetailsDictonary.General}
            </TabsTrigger>
            <TabsTrigger value="Inventory">
              {ProductDetailsDictonary.Inventorys}
            </TabsTrigger>
            <TabsTrigger value="Replenishment">
              {ProductDetailsDictonary.Replenishments}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="Information">
            <Card
              className="col-span-4"
              ref={productImageRef}
              id={`${ProductDetailsDictonary.Productinformation?.split(
                " ",
              )?.join("_")}_${id_product}_${currentDate}`}
            >
              <CardHeader>
                <div className="flex flex-row justify-between">
                  <div>
                    <CardTitle>
                      {ProductDetailsDictonary.Productinformation}
                    </CardTitle>
                    <CardDescription>
                      {ProductDetailsDictonary.ProductDetails}{" "}
                    </CardDescription>
                  </div>
                  <div className="flex flex-row space-x-2"></div>
                </div>
              </CardHeader>
              <CardContent>
                <form>
                  <ProductDetailsCard
                    ProductDetailsDictonary={ProductDetailsDictonary}
                    tagDictonary={tagDictonary}
                    currentProduct={currentProduct}
                    tags={tags}
                  />
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="Inventory">
            <Card
              className="col-span-4"
              ref={productImageRef}
              id={`${ProductDetailsDictonary.Inventoryinformation?.split(
                " ",
              )?.join("_")}_${id_product}_${currentDate}`}
            >
              <CardHeader>
                <CardTitle>
                  {ProductDetailsDictonary.Inventoryinformation}
                </CardTitle>
                <CardDescription>
                  {ProductDetailsDictonary.InventoryinformationDetails}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isEmptyInventory ? (
                  <p>{ProductDetailsDictonary.NoInventory} </p>
                ) : (
                  <InventoryDetails
                    InventoryDictonary={InventoryDictonary}
                    DataInventory={DataInventory}
                    hospitaltype=""
                  />
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="Replenishment">
            <Card
              ref={productImageRef}
              id={`${ProductDetailsDictonary.ReplenishmentsInformations?.split(
                " ",
              )?.join("_")}_${id_product}_${currentDate}`}
            >
              <CardHeader>
                <CardTitle>
                  {ProductDetailsDictonary.ReplenishmentsInformations}
                </CardTitle>
                <CardDescription>
                  {ProductDetailsDictonary.ReplenishmentsInformationsDetails}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isEmptyReplenishments ? (
                  <p>{ProductDetailsDictonary.NoReplenishments}</p>
                ) : (
                  <ReplenishmentDetails
                    cummulativeSuggestedOrder={cummulativeSuggestedOrder}
                    setCummulativeSuggestedOrder={setCummulativeSuggestedOrder}
                    handleSwitchChange={handleSwitchChange}
                    ReplenishmentData={ReplenishmentData}
                    ReplenishmentDictonary={ReplenishmentDictonary as any}
                  />
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="md:col-span-2 lg:col-span-4">
          <Tabs defaultValue="forecast" className="">
            <TabsList className="grid  grid-cols-2">
              <TabsTrigger value="forecast">
                {ProductDetailsDictonary.HistoricalData}
              </TabsTrigger>
              <TabsTrigger value="cumulative">
                {ProductDetailsDictonary.CumulativeForecast}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="forecast">
              <ChartCard
                chartRef={forecastImageRef}
                productId={id_product}
                hasData={forecast.length > 0}
                isLoading={loading}
                waitingMessage={ProductDetailsDictonary.PleaseWait}
                option={getOptions(
                  id_product,
                  subdomain,
                  hospitaltype,
                  selectedSite || site_prod,
                  locale == "en" ? "en-US" : "fr",
                  forecast,
                  PreferenceCardForecast,
                  DataInventory,
                  ReplenishmentDatas,
                  dataConsumption,
                  chartDictonary,
                  cummulativeSuggestedOrder,
                )}
                title={ProductDetailsDictonary.HistoricalData}
                description={ProductDetailsDictonary.Presenthistoricaldata}
                noDataMessage={ProductDetailsDictonary.NoForecast}
              />
            </TabsContent>
            <TabsContent value="cumulative">
              <ChartCard
                chartRef={forecastImageRef}
                productId={id_product}
                hasData={forecast.length > 0}
                isLoading={loading}
                waitingMessage={ProductDetailsDictonary.PleaseWait}
                option={getCumulativeOptions(
                  id_product,
                  locale == "en" ? "en-US" : "fr",
                  forecast,
                  PreferenceCardForecast,
                  chartDictonary,
                )}
                title={ProductDetailsDictonary.CumulativeForecast}
                description={ProductDetailsDictonary.CumulativeForecastDetails}
                noDataMessage={ProductDetailsDictonary.NoForecast}
              />
            </TabsContent>
          </Tabs>
          {PreferenceCardForecast?.length ? (
            <DataTable
              columns={columnsForecastPreference(dictonary, locale)}
              dictonary={dictonary}
              data={mergedArray}
            />
          ) : (
            <DataTable
              columns={
                hospitaltype === "provider"
                  ? columnsForecastV2subproduct(dictonary, locale)
                  : columnsForecastV2(dictonary, locale)
              }
              dictonary={dictonary}
              data={Allforecast_data}
            />
          )}
        </div>

        <div className="mt-12 md:col-span-2 lg:col-span-3">
          <ForecastAnalysis
            analysisImageRef={analysisImageRef}
            ProductDetailsDictonary={ProductDetailsDictonary}
            id_product={id_product}
            forecastMetrics={forecastMetrics}
            forecast={forecast}
            hospitaltype={hospitaltype}
            selectedSite={selectedSite}
            locale={locale}
          />
        </div>
      </div>
    </>
  );
}
