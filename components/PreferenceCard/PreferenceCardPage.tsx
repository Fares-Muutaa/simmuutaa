"use client";

import { DataTable } from "@/app/[domain]/[lang]/(main)/internal/[table]/data-table";
import { CreateButton } from "@/components/create-button";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import Modal from "@/components/PreferenceCard/modal";
import { DashboardShell } from "@/components/shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  extraConfigFilters,
  initConfigFilters,
  Order,
} from "@/config/data-insights";
import { preferenceCardConfig } from "@/config/preferenceCard";
import fetchWithToken from "@/utils/fetchWithToken";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import * as React from "react";
import { getSortIcon } from "@/utils/api";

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
  Pickadate: string;
  ClearFilters: string;
  DateOperator: string;
  total: string;
  checkFilters: string;
  callDev: string;
  pleaseWait: string;
  emptyData: string;
  AddPreferenceCard: string;

  [key: string]: any;
}

export default function PreferenceCardPage({
  params,
  tableTranslation,
  dictionary,
}: Readonly<{
  params: any;
  tableTranslation: TableTranslation;
  dictionary: TableTranslation;
}>) {
  const [savedConfigurations, setSavedConfigurations] = useState<any[]>(
    preferenceCardConfig.tableDataConfig,
  );
  const domain = params.domain.replace("%3A", ":");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tableName, setTableName] = useState<string>("Product"); // ProductForecast Site, Store, Product
  const [selectedFilters, setSelectedFilters] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [datas, setDatas] = useState<[]>([]);
  const [metaData, setMetaData] = useState<any>([]);
  const [columns, setColumns] = useState<ColumnDef<any>[]>([]);
  const [values, setValues] = useState<any>({
    ...initConfigFilters,
    ...extraConfigFilters,
  });
  const [open, setOpen] = React.useState(false);
  const [namePr, setNamePr] = React.useState<string>("");
  const [loaders, setLoaders] = useState<any>({
    ...Object.fromEntries(
      Object.keys(initConfigFilters).map((key) => [key, false]),
    ),
    ...Object.fromEntries(
      Object.keys(extraConfigFilters).map((key) => [key, false]),
    ),
  });

  useEffect(() => {
    setLoading(true);
    setNamePr(params.table);
    let InitTableName = params.table ? params.table : "preferenceCard";
    const config = savedConfigurations.filter(
      (conf: any) => conf.tableName === InitTableName,
    )[0];
    setTableName(InitTableName);
    setSelectedFilters(config?.filtrableColumns);

    config?.tableName &&
      fetchDataBrowser(
        config?.viewName.length > 0 ? config?.viewName : config.tableName,
        page,
        rowsPerPage,
        config.filtrableColumns,
      );
    setLoading(false);
  }, [tableName, page, rowsPerPage]);

  async function fetchDataBrowser(
    fetchTableName: string = "Physician",
    page: number = 1,
    rowsPerPage: number = 10,
    filtersValues: any = selectedFilters,
  ) {
    try {
      setLoading(true);
      let path = "/browser";
      if (fetchTableName !== undefined) {
        path = `/browser/${fetchTableName}?`;
      }
      let filters: any = {};
      filtersValues?.forEach((filter: any) => {
        if (filter.name === "date" || filter.name === "entryDate") {
          if (filter.value instanceof Date)
            filters["dateStart"] = filter.value?.toISOString();
          if (filter.value2 instanceof Date)
            filters["dateEnd"] = filter.value2?.toISOString();
          filters["dateOperator"] = filter.operator
            .filter((op: any) => op.selected === true)[0]
            .value.toLocaleUpperCase();
        } else if (filter.name === "search") {
          if (filter.value) filters[filter.name] = filter?.value;
          filters["order"] = filter.sort["desc"] ? Order[1] : Order[0];
          filters["orderKey"] = filter.sort["id"];
        } else if (filter.name === "id") {
          if (filter.value > 0) filters[filter.name] = filter?.value;
        } else if (filter.value) {
          filters[filter.name] = filter?.value;
        }
      });

      const subdomain = params.domain.endsWith(
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`,
      )
        ? // eslint-disable-next-line turbo/no-undeclared-env-vars
          params.domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
        : "";
      const res = await fetchWithToken(
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        process.env.NEXT_PUBLIC_API_URL +
          path +
          new URLSearchParams({
            page: page,
            take: rowsPerPage,
            ...filters,
          }),
        {
          method: "GET",
          subdomain: subdomain,
          next: { revalidate: 0 },
          headers: {
            // ...(subdomain && { "x-tenant-id": subdomain }),
          },
        },
      );
      const json = await res.json();
      setDatas(json?.data || []);
      let tempColumns: ColumnDef<any>[] = [
        // {
        //     id: "select",
        //     header: ({table}) => (
        //         <Checkbox
        //             checked={table.getIsAllPageRowsSelected()}
        //             onCheckedChange={(value) =>
        //                 table.toggleAllPageRowsSelected(!!value)
        //             }
        //             aria-label="Select all"
        //         />
        //     ),
        //     cell: ({row}) => (
        //         <Checkbox
        //             checked={row.getIsSelected()}
        //             onCheckedChange={(value) => row.toggleSelected(!!value)}
        //             aria-label="Select row"
        //         />
        //     ),
        //     meta: fetchTableName,
        //     enableSorting: false,
        //     enableHiding: false,
        // },
        // {
        //     header: (column) => <div className="text-left">Actions</div>,
        //     id: "actions",
        //     cell: ({row}) => {
        //         return (
        //             <DropdownMenu>
        //                 <DropdownMenuTrigger asChild>
        //                     <Button variant="ghost" className="h-8 w-8 p-0">
        //                         <span className="sr-only">Open menu</span>
        //                         <MoreHorizontal className="h-4 w-4"/>
        //                     </Button>
        //                 </DropdownMenuTrigger>
        //                 <DropdownMenuContent align="end">
        //                     <DropdownMenuLabel>Actions</DropdownMenuLabel>
        //                     <DropdownMenuSeparator/>
        //                     <DropdownMenuItem>
        //                         <Link
        //                             href={`/dashboard/products/${row.original.INV_ITEM_ID}`}
        //                         >History and forcast
        //                         </Link>
        //                     </DropdownMenuItem>
        //                     <DropdownMenuItem>View payment details</DropdownMenuItem>
        //                 </DropdownMenuContent>
        //             </DropdownMenu>
        //         );
        //     },
        // },
      ];
      const removeCols = ["id", "created", "updated", "modified"];
      const firstObject =
        json?.data?.[0] && Object.keys(json?.data?.[0]).includes("tags")
          ? {
              id: null,
              tags: null,
              ...json?.data?.[0],
            }
          : {
              ProductCode: undefined,
              ...json?.data?.[0],
            };
      tempColumns = [
        ...tempColumns,
        ...(json?.data?.[0] &&
          Object.keys(json?.data?.[0])?.length > 0 &&
          Object.entries(firstObject)
            .filter(([key, value]: any) => !removeCols.includes(key))
            .filter(([key, value]: any) => value !== undefined)
            ?.map(([key, value], index) => {
              return {
                accessorKey: key,
                header: ({ column }: any) => {
                  const name =
                    tableTranslation?.[key] ||
                    key.split(/(?=[A-Z][a-z])/).join(" ");
                  return (
                    <div
                      className={`${
                        key.toLocaleLowerCase().includes("desc")
                          ? "w-[180px]"
                          : "w-[120px]"
                      } block truncate text-left`}
                    >
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              onClick={() =>
                                column.toggleSorting(
                                  column.getIsSorted() === "asc",
                                )
                              }
                              className="text-center"
                            >
                              <span className="block w-[80px] truncate">
                                {name}
                              </span>
                              {getSortIcon(column.getIsSorted())}
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent sideOffset={-40}>
                            <p>{name}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  );
                },
                cell: ({ row }: any) => {
                  const rowValue =
                    key === "date" ||
                    key === "entryDate" ||
                    key === "created" ||
                    key === "modified"
                      ? new Date(row.getValue(key)).toLocaleDateString()
                      : row.getValue(key);
                  return firstObject?.tags ? (
                    <div className="h-full w-full">
                      {key === "tags" ? (
                        row.original.tags.map((tag: any) => (
                          <Badge
                            key={tag.name}
                            className={`mb-1 flex w-fit ${tag.background_color}`}
                          >
                            {" "}
                            {tag.name}{" "}
                          </Badge>
                        ))
                      ) : (
                        <div
                          className={`text-left font-medium ${
                            key.toLocaleLowerCase().includes("desc") &&
                            "w-[180px]"
                          }`}
                        >
                          {rowValue}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-full w-full break-words">
                      <div
                        className={`text-left font-medium ${
                          key.toLocaleLowerCase().includes("desc") &&
                          "w-[200px]"
                        }`}
                      >
                        {rowValue}
                      </div>
                    </div>
                  );
                },
                ...(key === "tags" && {
                  filterFn: (row: any, id: any, values: any) => {
                    let productTags = row.getValue(id).map((e: any) => e.name);
                    for (const element of productTags) {
                      if (values.includes(element)) {
                        return true;
                      }
                    }
                    return false;
                  },
                }),
              };
            })),
      ];
      setColumns(tempColumns);
      setRowsPerPage(json?.meta.take);
      setMetaData(json?.meta);
      setSavedConfigurations(
        savedConfigurations.map((config) => {
          if (
            config.tableName === fetchTableName ||
            config.viewName === fetchTableName
          ) {
            return {
              ...config,
              filtrableColumns: filtersValues,
            };
          }
          return config;
        }),
      );
      setLoading(false);
    } catch (e: any) {
      setLoading(false);
      console.log("data insight page :", e.message);
    }
  }

  const handleClick = () => {
    setOpen(!open);
  };
  const searchData = (filterValues: [], values: object) => {
    setLoading(true);
    let InitTableName = params.table;
    const config = savedConfigurations.filter(
      (conf: any) => conf.tableName === InitTableName,
    )[0];
    setSelectedFilters(config.filtrableColumns);
    fetchDataBrowser(
      config?.viewName.length > 0 ? config?.viewName : config.tableName,
      page,
      rowsPerPage,
      filterValues,
    );
    setLoading(false);
  };

  const createDataBrowser = async (name: string, data: any) => {
    try {
      setLoading(true);
      const subdomain = params.domain.endsWith(
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`,
      )
        ? // eslint-disable-next-line turbo/no-undeclared-env-vars
          params.domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
        : "";
      const path = `/browser/${name}`;
      const res = await fetch(
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        process.env.NEXT_PUBLIC_API_URL + path,
        {
          method: "POST",
          next: { revalidate: 0 },
          body: JSON.stringify({ data }),
          headers: {
            "Content-Type": "application/json",
            ...(subdomain && { "x-tenant-id": subdomain }),
          },
        },
      );
      const config = savedConfigurations.filter(
        (conf: any) => conf.tableName === tableName,
      )[0];
      setSelectedFilters(config?.filtrableColumns);
      config?.tableName &&
        fetchDataBrowser(
          config?.viewName.length > 0 ? config?.viewName : config.tableName,
          page,
          rowsPerPage,
          config.filtrableColumns,
        );
      const json = await res?.json();
      setLoading(false);
      return json;
    } catch (e: any) {
      setLoading(false);
      console.log("createDataBrowser : ", e.message);
    }
  };

  const notIncludeCol = ["id", "created", "modified", "tags"];
  return (
    <DashboardShell>
      {columns.length ? (
        <Modal
          open={open}
          setOpen={setOpen}
          name={namePr}
          dictionary={dictionary}
          title={
            dictionary?.[namePr]?.AddPreferenceCard ||
            dictionary?.AddPreferenceCard
          }
          loading={loading}
          columns={columns
            .filter((item: any) => !notIncludeCol.includes(item.accessorKey))
            .map((item: any) => item.accessorKey)}
          createNewData={createDataBrowser}
        />
      ) : (
        ""
      )}
      {selectedFilters?.filter((filter) => {
        return Object.keys(filter).some(function (k) {
          return filter["value"] || filter["value2"];
        });
      }).length > 0 && (
        <div className="flex w-full flex-row items-center justify-end">
          <Button
            variant="outline"
            onClick={() => {
              setLoading(true);
              let InitTableName = params.table;
              const config = savedConfigurations.filter(
                (conf: any) => conf.tableName === InitTableName,
              )[0];
              setSelectedFilters(
                selectedFilters.map((filter: any) => {
                  return {
                    ...filter,
                    value: "",
                  };
                }),
              );
              fetchDataBrowser(
                config?.viewName.length > 0
                  ? config?.viewName
                  : config.tableName,
                page,
                rowsPerPage,
                selectedFilters.map((filter) => {
                  return {
                    ...filter,
                    value: "",
                  };
                }),
              );
              setTableName(tableName);
            }}
            className="rounded border bg-transparent px-4 py-2 font-semibold text-slate-700 hover:border-transparent hover:bg-white hover:text-black"
          >
            <span className="font-bold">{tableTranslation.ClearFilters}</span>
          </Button>
        </div>
      )}
      <div className="flex flex-row items-center justify-between">
        {(columns?.length !== 0 || datas?.length !== 0) && (
          <div className="grid w-[500px] gap-7 md:grid-cols-1 lg:grid-cols-1">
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
                    .replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1 ")}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        <div className="flex w-full flex-row items-end justify-end">
          <CreateButton
            name={
              dictionary?.[namePr]?.AddPreferenceCard ||
              dictionary?.AddPreferenceCard
            }
            disabled={loading}
            Loader={loading}
            onClick={handleClick}
          />
        </div>
      </div>

      {savedConfigurations?.filter(
        (conf: any) => conf.tableName === params.table,
      )[0] ? (
        <DataTable
          columns={columns}
          data={datas}
          domain={domain}
          pageSizeOptions={[5, 10, 20, 30, 40, 50]}
          pageSize={rowsPerPage}
          initialState={{
            pagination: {
              paginationModel: { page: page - 1, pageSize: rowsPerPage },
            },
          }}
          onPaginationModelChange={(model: any) => {
            setPage(model.page + 1);
            setRowsPerPage(model.pageSize);
          }}
          rowCount={metaData.itemCount || 0}
          page={page || 1}
          setPage={setPage}
          pageCount={metaData.pageCount || 1}
          hasPreviousPage={metaData.hasPreviousPage}
          hasNextPage={metaData.hasNextPage}
          loading={loading}
          paginationMode="server"
          scrollbarSize={0}
          searchData={searchData}
          tableName={tableName}
          values={values}
          setValues={setValues}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
          loaders={loaders}
          setLoaders={setLoaders}
          tableTranslation={tableTranslation}
        />
      ) : (
        <EmptyPlaceholder>
          <EmptyPlaceholder.Icon name="info" />
          <EmptyPlaceholder.Title>
            {tableTranslation.emptyData}
          </EmptyPlaceholder.Title>
          <EmptyPlaceholder.Description>
            {tableTranslation.callDev}
          </EmptyPlaceholder.Description>
        </EmptyPlaceholder>
      )}
    </DashboardShell>
  );
}
