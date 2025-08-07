"use client";

import { TableCard } from "@/components/dashboard/TableCard";
import {
  fetchForecastsByProduct,
  fetchPaginateProds,
  getConsumptionsData,
  getInventoryDashboardView,
  getInventoryData,
  getreplenishmentData,
  getSurgeryProductForecast,
} from "@/utils/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageConfig, ProductType, Tags } from "@/types";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import * as React from "react";
import { FaqCard } from "@/components/FaqCard";
import { ChartCard } from "@/components/ChartCard";
import { addNAToEmptyProperties, getOptions } from "@/utils";
import { Payment } from "@/app/[domain]/[lang]/(main)/dashboard/products/[id]/columns";
import { InventoryDataType } from "@/types/forecast";
import { ColumnDef } from "@tanstack/react-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DepartementSelection } from "@/components/DepartementSelection";
import { SummaryCard } from "@/components/summary";

import { Skeleton } from "@/components/ui/skeleton";
import { columnsODCQuickView } from "@/components/inventory/columns";
import { Loader2 } from "lucide-react";

function TextLeft(text: string): any {
  return <div className="text-left">{text}</div>;
}

export function DashboardPage({
  params: { lang, domain },
  subdomain,
  hospitaltype,
  tableTranslation,
  tableTranslation2,
  tableTranslation3,
  tagsDictonary,
  chartDictonary,
  ProductDetailsDictonary,
  sessionId,
  userId,
}: any) {
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState<ProductType[]>([]);
  const [columns, setColumns] = useState<any[]>([]);
  const [metaData, setMetaData] = useState<any>({});
  const [selectedTags, setSelectedTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const userIdForFetch =
    (typeof window !== "undefined" && localStorage.getItem("userId")) || "";

  const [isLoading, setIsLoading] = useState(true);
  const [id_product] = useState<any>("116421");
  const [forecast, setForecast] = useState<Payment[]>([]);
  const [dataConsumptions, setDataConsumptions] = useState<any[]>([]);
  const [sites, setSites] = useState<any[]>([]); // État pour stocker la liste des sites
  const [preferenceCardForecast, setPreferenceCardForecast] = useState<any[]>(
    [],
  );
  const [dataInventory, setDataInventory] = useState<any>({});
  const [dataInventories, setDataInventories] = useState<any[]>([]);
  const [replenishmentDatas, setReplenishmentDatas] = useState<any[]>([]);
  const [selectedSite, setSelectedSite] = useState<string>("aggregated");
  const [parGain, setParGain] = useState<string>("DELTA_par_cost_min");
  let site_prod = "aggregated";

  const columnsInventoryDashboardView: ColumnDef<any>[] = [
    {
      accessorKey: "product_code",
      header: TextLeft(ProductDetailsDictonary.Inventory.product_code),
      cell: ({ row }) => {
        const product_code: string = row?.original.product_code;
        const site: string = row?.original.site;

        return (
          <div className="text-left font-medium">
            <p className="">{product_code}</p>
            <p className="text-xs font-bold text-gray-400">{site}</p>
          </div>
        );
      },
    },
    {
      accessorKey: "par_level",
      header: TextLeft(ProductDetailsDictonary.Inventory.par_level),
      cell: ({ row }: any) => {
        const Current: any = !isNaN(parseInt(row.original.par_level))
          ? parseInt(row.original.par_level)
          : row.original.par_level;

        return <div className="text-left font-medium">{Current}</div>;
      },
    },
    {
      accessorKey: "suggested_par_level",
      header: TextLeft(ProductDetailsDictonary.Inventory.suggested_par_level),
      cell: ({ row }) => {
        const Suggested = !isNaN(parseInt(row.original.suggested_par_level))
          ? parseInt(row.original.suggested_par_level)
          : row.original.suggested_par_level;
        return (
          <div className="flex">
            <div className=" w-14 flex-none text-left font-medium">
              {Suggested}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: parGain,
      header: () => {
        return (
          <Select
            value={parGain}
            onValueChange={(value: string) => {
              setParGain(value);
            }}
          >
            <SelectTrigger className="mx-2 w-fit min-w-[150px] border-cyan-700">
              <SelectValue
                placeholder={
                  parGain ||
                  ProductDetailsDictonary.Inventory.DELTA_par_cost_min
                }
                className="block px-2"
              />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="DELTA_par_cost_min">
                {ProductDetailsDictonary.Inventory.DELTA_par_cost_min}
              </SelectItem>
              <SelectItem value="DELTA_par_cost_max">
                {ProductDetailsDictonary.Inventory.DELTA_par_cost_max}
              </SelectItem>
              <SelectItem value="DELTA_par_vchr_cost_min">
                {ProductDetailsDictonary.Inventory.DELTA_par_vchr_cost_min}
              </SelectItem>
              <SelectItem value="DELTA_par_vchr_cost_max">
                {ProductDetailsDictonary.Inventory.DELTA_par_vchr_cost_max}
              </SelectItem>
              <SelectItem value="DELTA_par_cost_current">
                {ProductDetailsDictonary.Inventory.DELTA_par_cost_current}
              </SelectItem>
            </SelectContent>
          </Select>
        );
      },
      cell: ({ row }) => {
        const Par_gain: any = !isNaN(parseInt(row.original[parGain]))
          ? parseInt(row.original[parGain])
          : row.original[parGain];

        return <div className="text-left font-medium">{Par_gain}</div>;
      },
    },
  ];

  function getNewData(
    page: number,
    rowsPerPage: number,
    showOnlyFavoritesProds: boolean,
    sortBy: string,
    sortDesc: string,
    searchValue: string,
    tags: number[],
    favProds: any[],
  ) {
    fetchPaginateProds(
      domain,
      page || 1,
      rowsPerPage || 10,
      showOnlyFavoritesProds ?? false,
      sortBy,
      sortDesc,
      searchValue,
      tags,
      lang,
      tableTranslation.Tablecolum,
      userIdForFetch,
      favProds,
      setLoading,
      setRowsPerPage,
      router,
      true,
    ).then(({ columns, products, metaData }: any) => {
      setColumns(columns);
      setProducts(
        products.map((product: any) => ({
          ...product,
          tags: replaceTranslateTag(product.tags),
        })),
      );
      setMetaData(metaData);
      setRowsPerPage(metaData?.take);
      setLoading(false);
    });
  }

  useEffect(() => {
    setLoading(true);
    getNewData(
      page || 1,
      rowsPerPage || 10,
      false,
      "id",
      "ASC",
      "",
      selectedTags,
      [],
    );
    getInventoryDashboardView(domain, sessionId, userId).then((res: any) => {
      setDataInventories(res);
    });
    getChartData(id_product);
  }, [page, rowsPerPage, domain, selectedSite]);

  const getChartData = (Item: string) => {
    setIsLoading(true);
    fetchForecastsByProduct(Item, domain).then((data) => {
      setForecast(data);
      const uniqueSites = [...new Set(data.map((item: any) => item.site))];
      const siteObjects: any = uniqueSites.map((site: any) => {
        return {
          title: `${site}`,
          desc: `${ProductDetailsDictonary[site] || site}`,
          href: `#`,
          icon: "database",
        };
      });
      setSites(siteObjects);
      let selectedDept =
        siteObjects?.filter((item: any) => item.title === site_prod)?.[0]
          ?.title || siteObjects?.[0]?.title;
      getreplenishmentData(Item, domain, sessionId, userId).then((res) => {
        setReplenishmentDatas(res);
      });
      getConsumptionsData(Item, domain, selectedSite || selectedDept).then(
        (res2) => {
          setDataConsumptions(res2);
        },
      );
      getSurgeryProductForecast(Item, domain, sessionId, userId).then((res) => {
        setReplenishmentDatas(res);
      });
      getSurgeryProductForecast(Item, domain, sessionId, userId).then(
        (res: any) => {
          setPreferenceCardForecast(res);
        },
      );
      getInventoryData(
        Item,
        domain,
        selectedSite || selectedDept,
        sessionId,
        userId,
      ).then((res) => {
        const inventoryDataNonEmpty: InventoryDataType =
          addNAToEmptyProperties(res);
        setDataInventory(inventoryDataNonEmpty);
      });
    });
    setIsLoading(false);
  };
  const forecastcfg: PageConfig = {
    sidebarNav: sites,
  };
  const selectedS =
    selectedSite ||
    sites?.filter((item: any) => item.title === site_prod)?.[0]?.title ||
    sites?.[0]?.title;

  function replaceTranslateTag(tags: Tags[]): Tags[] {
    return tags.map((tag) => ({
      ...tag,
      name: tagsDictonary[tag.name] || tag.name,
    }));
  }

  const hasProdList = true;
  const prodList: any[] = [
    {
      id: 1,
      title: "Product with Highest Consumption",
    },
    {
      id: 2,
      title: "Product with Lowest Consumption",
    },
    {
      id: 3,
      title: "Product with average consumption",
    },
  ];

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
        <Skeleton className="m-2 min-w-[35vw] rounded-md">
          <EmptyPlaceholder className="m-1 w-full">
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {tableTranslation3.PleaseWait}...
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        </Skeleton>

        <Skeleton className="m-2 min-w-[35vw] rounded-md">
          <EmptyPlaceholder className="m-1 w-full">
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {tableTranslation3.PleaseWait}...
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        </Skeleton>
        <Skeleton className="m-2 min-w-[35vw] rounded-md">
          <EmptyPlaceholder className="m-1 w-full">
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {tableTranslation3.PleaseWait}...
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        </Skeleton>

        <Skeleton className="m-2 min-w-[35vw] rounded-md">
          <EmptyPlaceholder className="m-1 w-full">
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {tableTranslation3.PleaseWait}...
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        </Skeleton>
      </div>
    );
  }

  return (
    <div className="m-2 grid gap-6 md:grid-cols-1 lg:grid-cols-2">
      {columns.length > 0 && products.length > 0 && (
        <TableCard
          title={tableTranslation3.UrgentProducts}
          description={tableTranslation3.UrgentProductsDesc}
          hasData={columns.length > 0 && products.length}
          data={products}
          columns={columns}
          meta={metaData}
          page={page || 1}
          domain={domain.replace("%3A", ":")}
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
          }}
          hasPreviousPage={metaData?.hasPreviousPage || false}
          hasNextPage={metaData?.hasNextPage || false}
          paginationMode="server"
          scrollbarSize={0}
          getNewData={getNewData}
          tableTranslation={tableTranslation2}
          setSelectedTags={setSelectedTags}
          selectedTags={selectedTags}
          loading={loading}
          setLoading={setLoading}
          tagsDictonary={tagsDictonary}
        />
      )}

      {columns.length > 0 && products.length > 0 && (
        <TableCard
          title={tableTranslation3.ProductsWithParGain}
          description={tableTranslation3.ProductsWithParGainDesc}
          hasData={dataInventories.length}
          data={dataInventories?.filter(
            (it) => parseInt(it.suggested_par_level) < parseInt(it.par_level),
          )}
          columns={columnsInventoryDashboardView}
          domain={domain.replace("%3A", ":")}
          pageSize={rowsPerPage}
          paginationMode="local"
          scrollbarSize={0}
          tableTranslation={tableTranslation2}
          loading={loading}
          setLoading={setLoading}
        />
      )}
      {typeof window !== undefined && (
        <ChartCard
          productId={id_product} //130846
          hasData={id_product && forecast.length > 0 && !isLoading}
          option={getOptions(
            id_product,
            subdomain,
            hospitaltype,
            selectedS || selectedSite || "aggregated",
            lang == "en" ? "en-US" : "fr",
            forecast,
            preferenceCardForecast,
            dataInventory,
            replenishmentDatas,
            dataConsumptions,
            chartDictonary,
          )}
          title={tableTranslation3.ProductsQuickview + " : " + id_product}
          description={tableTranslation3.ProductQuickviewDesc}
          noDataMessage={ProductDetailsDictonary.NoForecast}
          className="m-2 h-full w-full"
        >
          {hasProdList ? (
            <Select
              value="Product with Highest Consumption"
              onValueChange={(value: string) => {
                console.log(value);
              }}
            >
              <SelectTrigger className="mx-1 w-fit min-w-[260px] border-cyan-700">
                <SelectValue
                  placeholder="Product with Highest Consumption"
                  className="px-2"
                />
              </SelectTrigger>
              <SelectContent>
                {prodList?.map((prod: any) => (
                  <SelectItem key={prod.title} value={prod.title}>
                    {prod.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            ""
          )}
          <DepartementSelection
            domain={domain}
            locale={lang}
            id_product={id_product}
            site_prod={site_prod}
            forecastcfg={forecastcfg}
            hospitaltype={hospitaltype}
            selectedSite={selectedSite}
            setSelectedSite={setSelectedSite}
          />
        </ChartCard>
      )}
      {typeof window !== undefined && (
        <FaqCard
          className="m-2 h-full w-full justify-end"
          title={tableTranslation3.MUUTAAAIFAQ}
          description={tableTranslation3.MUUTAAAIFAQDesc}
          noDataMessage={tableTranslation3.MUUTAAAIFAQMissMess}
          tableTranslation={tableTranslation2}
        />
      )}
      {typeof window != undefined && (
        <SummaryCard
          className="m-2 h-full w-full justify-end"
          title={tableTranslation3.MuutaaSummary}
          description={
            "Good morning, you need to take care of these things today :"
          }
          noDataMessage={tableTranslation3.MUUTAAAIFAQMissMess}
          tableTranslation={tableTranslation3}
        />
      )}
      {columns.length > 0 && dataInventories.length > 0 && (
        <TableCard
          title={tableTranslation3.ODCQuickView}
          description={tableTranslation3.ProductsWithParGainDesc}
          hasData={dataInventories.length}
          data={dataInventories}
          columns={columnsODCQuickView}
          domain={domain.replace("%3A", ":")}
          pageSize={rowsPerPage}
          paginationMode="local"
          scrollbarSize={0}
          tableTranslation={tableTranslation2}
          loading={loading}
          setLoading={setLoading}
        />
      )}
    </div>
  );
}
