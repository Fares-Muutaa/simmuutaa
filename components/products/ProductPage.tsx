"use client";

import { DataTable } from "@/components/products/data-table";
import { DashboardShell } from "@/components/shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchPaginateProds, getFavoriteProducts } from "@/utils/api";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DictonaryColumns, ProductType, TableTranslation, Tags } from "@/types";

const queryClient = new QueryClient();

import { Configuration, FrontendApi } from "@ory/client";
import { edgeConfig } from "@ory/integrations/next";
const ory = new FrontendApi(new Configuration(edgeConfig));

export function ProductPage({
  params: { lang, domain },
  tableTranslation,
  tableTranslation2,
  tagsDictonary,
  DictonaryColumn,
}: Readonly<{
  tableTranslation: TableTranslation;
  tableTranslation2: any;
  params: { lang: string; domain: string };
  tagsDictonary: {
    [key: string]: string;
  };
  sessionId: string;
  userId: string;
  DictonaryColumn: DictonaryColumns;
}>) {
  const subdomain = domain.split(".")[0];
  const pageLocalStorage =
    typeof window !== "undefined" &&
    localStorage.getItem(`${subdomain}_prod_page`);
  const rowsPerPageLocalStorage =
    typeof window !== "undefined" &&
    localStorage.getItem(`${subdomain}_prod_rowsPerPage`);
  const [rowsPerPage, setRowsPerPage] = useState<number>(
    rowsPerPageLocalStorage && !isNaN(parseInt(rowsPerPageLocalStorage))
      ? parseInt(rowsPerPageLocalStorage)
      : 10,
  );
  const [page, setPage] = useState(
    pageLocalStorage && !isNaN(parseInt(pageLocalStorage))
      ? parseInt(pageLocalStorage)
      : 1,
  );
  const [selectedTags, setSelectedTags] = useState([]);
  const [favoritesProds, setFavoritesProds] = useState<any[]>([]);
  const [showOnlyFavoritesProds, setShowOnlyFavoritesProds] =
    useState<boolean>(false);
  const [products, setProducts] = useState<ProductType[]>([]);
  const [columns, setColumns] = useState<any[]>([]);
  const [metaData, setMetaData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const userIdForFetch =
    (typeof window !== "undefined" && localStorage.getItem("userId")) || "";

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
      showOnlyFavoritesProds,
      sortBy,
      sortDesc,
      searchValue,
      tags,
      lang,
      DictonaryColumn,
      userIdForFetch,
      favProds,
      setLoading,
      setRowsPerPage,
      router,
      false,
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
      // save row per page to local storage
      if (typeof window !== "undefined") {
        localStorage.setItem(`${subdomain}_prod_page`, metaData?.page);
        localStorage.setItem(`${subdomain}_prod_rowsPerPage`, metaData?.take);
      }
      setLoading(false);
    });
  }

  useEffect(() => {
    setLoading(true);

    getFavoriteProducts(domain, userIdForFetch).then((res) => {
      getNewData(
        page,
        rowsPerPage,
        showOnlyFavoritesProds || false,
        "id",
        "ASC",
        "",
        selectedTags,
        res?.map((prod: any) => prod.prodId) || [],
      );
      setFavoritesProds(res?.map((prod: any) => prod.prodId) || []);
    });
  }, [page, rowsPerPage, domain, showOnlyFavoritesProds, userIdForFetch]);

  function replaceTranslateTag(tags: Tags[]): Tags[] {
    return tags.map((tag) => ({
      ...tag,
      name: tagsDictonary[tag.name] || tag.name,
    }));
  }

  return (
    <QueryClientProvider client={queryClient}>
      <DashboardShell>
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
        {columns.length > 0 && products.length ? (
          <DataTable
            columns={columns}
            data={products}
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
            }}
            hasPreviousPage={metaData?.hasPreviousPage || false}
            hasNextPage={metaData?.hasNextPage || false}
            paginationMode="server"
            scrollbarSize={0}
            getNewData={getNewData}
            favoritesProds={favoritesProds}
            tableTranslation={tableTranslation2}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            loading={loading}
            setLoading={setLoading}
            tagsDictonary={tagsDictonary}
            showOnlyFavoritesProds={showOnlyFavoritesProds}
            setshowOnlyFavoritesProds={setShowOnlyFavoritesProds}
          />
        ) : (
          <p>Loading data...</p>
        )}
      </DashboardShell>
    </QueryClientProvider>
  );
}
