"use client";

import { DashboardShell } from "@/components/shell";
import { PaginateDataTable } from "@/components/paginate-data-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDataUrgentProducts } from "@/utils/api";
import { useEffect, useState } from "react";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import * as React from "react";
import { Loader2 } from "lucide-react";

export default function UrgentProdsPage({ dictionary, domain }: any) {
  const subdomain = domain.split(".")[0];

  const rowsPerPageLocalStorage =
    typeof window !== "undefined" &&
    localStorage.getItem(`${subdomain}_urgentProds_rowsPerPage`);
  const pageLocalStorage =
    typeof window !== "undefined" &&
    localStorage.getItem(`${subdomain}_urgentProds_page`);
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
  const [sortBy, setSortBy] = useState<string>("product_code");
  const [sortType, setSortType] = useState<string>("DESC");
  const [columns, setColumns] = useState<any[]>([]);
  const [metaData, setMetaData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [urgentProds, setUrgentProds] = useState<any[]>([]);

  async function getNewData(
    page: number,
    rowsPerPage: number,
    sortBy: string,
    sortDesc: string,
    searchValue: string,
  ) {
    getDataUrgentProducts(
      domain,
      page ?? 1,
      rowsPerPage ?? 10,
      sortBy,
      sortDesc,
      searchValue,
    ).then(({ columns, urgentProducts, metaData }: any) => {
      setColumns(columns);
      setUrgentProds(
        urgentProducts.map((urgentProduct: any) => ({
          ...urgentProduct,
        })),
      );
      setMetaData(metaData);
      setRowsPerPage(metaData?.take);
      // save row per page to local storage
      if (typeof window !== "undefined") {
        localStorage.setItem(`${subdomain}_urgentProds_page`, metaData?.page);
        localStorage.setItem(
          `${subdomain}_urgentProds_rowsPerPage`,
          metaData?.take,
        );
      }
    });
  }

  useEffect(() => {
    setLoading(true);
    getNewData(page, rowsPerPage, sortBy, sortType, "").then(() => {
      setLoading(false);
    });
  }, [page, rowsPerPage, domain]);

  return (
    <DashboardShell>
      {columns?.length !== 0 || urgentProds?.length !== 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {dictionary.total}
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
      ) : (
        ""
      )}
      {columns.length > 0 && urgentProds.length && !loading ? (
        <PaginateDataTable
          columns={columns}
          data={urgentProds}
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
          tableTranslation={dictionary}
          loading={loading}
          setLoading={setLoading}
          setSortBy={setSortBy}
          setSortType={setSortType}
          sortType={sortType}
          sortBy={sortBy}
        />
      ) : (
        ""
      )}
      {loading ? (
        <EmptyPlaceholder className="min-w-[40vw]">
          <EmptyPlaceholder.Icon name="info" />
          <EmptyPlaceholder.Title>
            {dictionary.PleaseWait}...
          </EmptyPlaceholder.Title>
          <EmptyPlaceholder.Description>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          </EmptyPlaceholder.Description>
        </EmptyPlaceholder>
      ) : (
        ""
      )}
    </DashboardShell>
  );
}
