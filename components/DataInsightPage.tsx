"use client";

import { DataTable } from "@/app/[domain]/[lang]/(main)/dataInsights/[table]/data-table";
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
  HospitalInsightConfig,
  initConfigFilters,
  Order,
} from "@/config/data-insights";
import { getHospitalInsightConfig, getSortIcon } from "@/utils/api";
import fetchWithToken from "@/utils/fetchWithToken";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CaretSortIcon,
} from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { Configuration, FrontendApi } from "@ory/client";
import { edgeConfig } from "@ory/integrations/next";

const ory = new FrontendApi(new Configuration(edgeConfig));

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
  Pickadate: string;
  ClearFilters: string;
  DateOperator: string;
  total: string;
  checkFilters: string;
  pleaseWait: string;
  emptyData: string;
}

export default function DataInsightsPage({
  sessionId,
  userId,
  params,
  tableTranslation,
}: {
  params: any;
  sessionId: string;
  userId: string;
  tableTranslation: tableTranslation;
}) {
  const [savedConfigurations, setSavedConfigurations] = useState<any[]>([]);
  const domain = params.domain.replace("%3A", ":");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tableName, setTableName] = useState<string>("Product"); // ProductForecast Site, Store, Product
  const [selectedFilters, setSelectedFilters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [datas, setDatas] = useState<any[]>([]);
  const [metaData, setMetaData] = useState<any>([]);
  const [columns, setColumns] = useState<ColumnDef<any>[]>([]);
  const [values, setValues] = useState<any>({
    ...initConfigFilters,
    ...extraConfigFilters,
  });
  const [loaders, setLoaders] = useState<any>({
    ...Object.fromEntries(
      Object.keys(initConfigFilters).map((key) => [key, false]),
    ),
    ...Object.fromEntries(
      Object.keys(extraConfigFilters).map((key) => [key, false]),
    ),
  });

  async function fetchedSidebarNav(
    sessionId: string,
    userId: string,
  ): Promise<any> {
    const res: HospitalInsightConfig = await getHospitalInsightConfig(
      domain,
      sessionId,
      userId,
    );
    return res?.configuration?.tableDataConfig;
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let InitTableName = params.table;
        fetchedSidebarNav(sessionId, userId)
          .then((res) => {
            const config =
              savedConfigurations.filter(
                (conf: any) => conf.tableName === InitTableName,
              )[0] ||
              res?.filter((conf: any) => conf.tableName === InitTableName)[0];
            setTableName(InitTableName);
            !savedConfigurations.length && setSavedConfigurations(res);
            setSelectedFilters(config.filtrableColumns);

            fetchDataBrowser(
              config?.viewName.length > 0 ? config?.viewName : config.tableName,
              page,
              rowsPerPage,
              config.filtrableColumns,
            ).then(() => {
              setLoading(false);
            });
          })
          .catch((err) => {
            setLoading(false);
            console.log("data insight page error :", err);
          });
      } catch (error: any) {
        console.error("Error fetching data:", error.message);
      }
    };
    fetchData();
  }, [tableName, page, rowsPerPage]);

  async function fetchDataBrowser(
    fetchTableName: string = "ProductView",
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
          if (filter.value > 0) {
            filters[filter.name] = filter?.value;
          }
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
        : null;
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
            "Content-Type": "application/json",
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
      const firstObject =
        json?.data?.[0] && Object.keys(json?.data?.[0]).includes("tags")
          ? {
              id: null,
              tags: null,
              ...json?.data?.[0],
            }
          : { ...json?.data?.[0] };
      tempColumns = [
        ...tempColumns,
        ...(json?.data?.[0] &&
          Object.keys(json?.data?.[0])?.length > 0 &&
          Object.entries(firstObject)?.map(([key, value], index) => {
            return {
              accessorKey: key,
              header: ({ column }: any) => {
                const name =
                  tableName === "All_Items" ||
                  tableName === "Parex" ||
                  tableName === "Forecast" ||
                  tableName === "Product" ||
                  tableName.includes("Supplier")
                    ? key.split("_").join(" ")
                    : key.includes("_")
                      ? key.split("_").join(" ")
                      : key.split(/(?=[A-Z][a-z])/).join(" ");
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
                            {/*<ArrowUpDown className='ml-2 h-4 w-4' />*/}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent sideOffset={-90}>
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
                  // <ContextMenu>
                  //   <ContextMenuTrigger>
                  <div className="h-full w-full">
                    {key === "tags" ? (
                      row.original.tags.map((tag: any) => (
                        <Badge
                          key={tag + Math.random()}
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
                  // </ContextMenuTrigger>
                  //  <ContextMenuContent>
                  //    <ContextMenuItem onClick={
                  //       () => { console.log('Open', row.getValue('id'));}
                  //     }>Open</ContextMenuItem>
                  //     <ContextMenuItem
                  //       onClick={
                  //         () => { console.log('Manage Tags', row.getValue('id')) }
                  //       }> Manage Tags </ContextMenuItem>
                  //     <ContextMenuItem disabled>Delete</ContextMenuItem>
                  //   </ContextMenuContent>
                  // </ContextMenu>
                  <div className="h-full w-full break-words">
                    <div
                      className={`text-left font-medium ${
                        key.toLocaleLowerCase().includes("desc") && "w-[200px]"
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
                  for (const item of productTags) {
                    if (values.includes(item)) {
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
    } catch (e: any) {
      setLoading(false);
      console.log("data insight page :", e.message);
    }
  }

  const searchData = (filterValues: [], values: object) => {
    setLoading(true);
    let InitTableName = params.table;
    fetchedSidebarNav(sessionId, userId).then((res) => {
      const config =
        savedConfigurations.filter(
          (conf: any) => conf.tableName === InitTableName,
        )[0] || res.filter((conf: any) => conf.tableName === InitTableName)[0];
      !savedConfigurations.length && setSavedConfigurations(res);
      setSelectedFilters(config.filtrableColumns);
      fetchDataBrowser(
        config?.viewName.length > 0 ? config?.viewName : config.tableName,
        page,
        rowsPerPage,
        filterValues,
      ).then(() => {
        setLoading(false);
      });
    });
  };

  return (
    <DashboardShell>
      {/* <DashboardHeader
                heading={`${tableName.includes('_') ?
                    tableName.split('_').join(' ')
                    : tableName}`}
                text="Browse data."
            >
                {/*<PostCreateButton />*/}
      {/* </DashboardHeader> */}

      {/*{tableName && (*/}
      {/*    <p className="pl-3 text-lg text-muted-foreground">*/}
      {/*        {tableName.includes('_') ?*/}
      {/*            tableName.split('_').join(' ')*/}
      {/*            : tableName.split(/(?=[A-Z][a-z])/).join(" ")}*/}
      {/*    </p>*/}
      {/*)}*/}
      {selectedFilters.filter((filter) => {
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
              fetchedSidebarNav(sessionId, userId).then((res) => {
                const config = res.filter(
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
                ).then(() => {
                  setLoading(false);
                });
                setTableName(tableName);
              });
            }}
            className="rounded border bg-transparent px-4 py-2 font-semibold text-slate-700 hover:border-transparent hover:bg-white hover:text-black"
          >
            <span className="font-bold">{tableTranslation.ClearFilters}</span>
          </Button>
        </div>
      )}

      {(columns?.length !== 0 || datas?.length !== 0) && (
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
                  .replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1 ")}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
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
      {/*// ) : (*/}
      {/*//   <EmptyPlaceholder>*/}
      {/*//     <EmptyPlaceholder.Icon name="info" />*/}
      {/*//     <EmptyPlaceholder.Title>*/}
      {/*//       {tableTranslation.pleaseWait}*/}
      {/*//     </EmptyPlaceholder.Title>*/}
      {/*//     <EmptyPlaceholder.Description>*/}
      {/*//       <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />*/}
      {/*//     </EmptyPlaceholder.Description>*/}
      {/*//   </EmptyPlaceholder>*/}
      {/*// )}*/}
    </DashboardShell>
  );
}
