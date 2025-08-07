import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { v4 as uuidv4 } from "uuid";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ColumnDef } from "@tanstack/react-table";
import {
  ArrowUpDown,
  Check,
  Clock4,
  MoreHorizontal,
  Star,
  RefreshCwOff,
} from "lucide-react";
import Link from "next/link";
import fetchWithToken from "./fetchWithToken";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CaretSortIcon,
} from "@radix-ui/react-icons";
export const getSortIcon = (sort: string) => {
  if (sort === "desc") {
    return <ArrowUpIcon className="ml-2 h-4 w-4" />;
  } else if (sort === "asc") {
    return <ArrowDownIcon className="ml-2 h-4 w-4" />;
  } else {
    return <CaretSortIcon className="ml-2 h-4 w-4" />;
  }
};
// search prods
export async function fetchSearchProds(search: string, subdomain: string) {
  try {
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/prods/search/" + search,
      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 0 },
      },
    );
    const data = await response?.json();
    return data;
  } catch (e: any) {
    console.log("error :", e.message);
    return [];
  }
}

export async function fetchSearchReports(
  search: string,
  userIdForFetch: string,
  subdomain: string,
) {
  try {
    const response = await fetch(
      `${
        process.env.NEXT_PUBLIC_API_URL
      }/reports/search/${search}?${new URLSearchParams({
        ...(userIdForFetch && { userId: userIdForFetch }),
        clientId: subdomain,
      })}`,
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": "bch",
        },
        next: { revalidate: 0 },
      },
    );
    return await response?.json();
  } catch (e: any) {
    console.log("error :", e.message);
    return [];
  }
}

export async function getProductReportView(
  domain: string,
  page: number,
  rowsPerPage: number,
  sortBy: string,
  sortDesc: string,
  searchValue: string,
  tags: any,
  filters: any,
  translation: any,
  tagsDictonary: any,
  range?: any,
  isChecked?: boolean,
  clickAction?: any,
) {
  try {
    const subdomain = domain
      // eslint-disable-next-line turbo/no-undeclared-env-vars
      .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const params = new URLSearchParams({
      ...(range?.from &&
        range?.to && {
          range: [
            new Date(range.from).toISOString(),
            new Date(range.to).toISOString(),
          ],
        }),
      page: page,
      take: rowsPerPage,
      delEmptyPrev: isChecked ?? false,
      ...(sortBy && { orderKey: sortBy }),
      ...(sortDesc && { order: sortDesc }),
      ...(searchValue && { search: searchValue.trim() }),
      ...(tags.length && {
        tagsId: JSON.stringify(tags.map((item: any) => parseInt(item))),
      }),
      ...(filters?.length && { filters: JSON.stringify(filters) }),
    });
    const res = await fetchWithToken(
      `${process.env.NEXT_PUBLIC_API_URL}/ProductReportView?${params}`,
      // /browser/product_report_view?${params.toString()},
      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
          // "x-tenant-id": subdomain,
        },
        next: { revalidate: 0 },
      },
    );
    const { data: result, futureDates } = await res.json();
    const columns =
      result?.data?.[0] &&
      translation &&
      getTableColumns(
        result?.data?.[0],
        translation,
        tagsDictonary,
        futureDates,
        clickAction,
      );
    return {
      columns: columns || [],
      data: result?.data,
      metaData: result?.meta,
    };
  } catch (e: any) {
    console.log("report preview ", e);
  }
}

function getTableColumns(
  firstData: any,
  translation: any,
  tagsDictonary: any,
  futureDates: any[],
  clickAction?: any,
): ColumnDef<any>[] {
  let tempColumns: ColumnDef<any>[] = [];
  const displayedColumns = [
    "Item",
    "tags",
    "Descript",
    "ProductSubType",
    "ProductType",
    "Buyer",
    "Supplier",
    "supplier",
    // "-",
  ];
  const firstObject = {
    ...displayedColumns.map((item) => {
      return { [item]: null };
    }),
    // tags: [{}],
    ...firstData,
  };
  const mainColumn = Object.keys(firstData)?.filter((key) =>
    displayedColumns.includes(key),
  );
  tempColumns = [
    ...tempColumns,
    ...(firstData &&
      Object.entries(firstObject)
        // ?.sort((a, b) => (a[0] < b[0]) ? 1 : ((b[0] < a[0]) ? -1 : 0))
        ?.filter(
          ([key, value]) => displayedColumns.includes(key) || key.includes("-"),
        )
        // ?.filter(([key, value]) => key !== "Supplier num")
        ?.map(([key, value]: any, index) => {
          const name = translation?.[key] ?? key;
          return {
            accessorKey: key,
            header: ({ column }: any) => {
              return (
                <div
                  className={`${
                    index < mainColumn.length ? "w-[150px]" : "w-[100px]"
                  }  text-center`}
                >
                  <Button
                    variant="ghost"
                    onClick={() =>
                      index < mainColumn.length &&
                      key !== "tags" &&
                      column.toggleSorting(column.getIsSorted() === "asc")
                    }
                    className={
                      index >= mainColumn.length &&
                      futureDates.filter((it) => it === key)?.length > 0
                        ? "h-[90px] -rotate-90 px-0 text-center text-sky-600"
                        : index > 2 && key.includes("-")
                          ? "h-[90px] -rotate-90 text-center"
                          : "h-[90px] text-center"
                    }
                  >
                    {name}
                    {index < mainColumn.length && key !== "tags" && (
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    )}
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
                  ? new Date(row.getValue(key)).toLocaleDateString()
                  : row.getValue(key);
              const uniqueIds: any = new Set();
              return (
                <div
                  className={`w-[100px] text-center ${
                    clickAction ? "cursor-pointer" : ""
                  }`}
                  onClick={(e) => {
                    if (clickAction) {
                      clickAction(e, row.getValue("Item"));
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      if (clickAction) {
                        clickAction(e, row.getValue("Item"));
                      }
                    }
                  }}
                >
                  {key === "tags" ? (
                    <div>
                      {row?.original?.tags
                        ?.filter((item: any) => {
                          if (!uniqueIds.has(item.id)) {
                            uniqueIds.add(item.id);
                            return true;
                          }
                          return false;
                        })
                        ?.map((tag: any) => (
                          <Badge
                            key={uuidv4()}
                            className={`mb-1 flex w-fit ${tag.background_color}`}
                          >
                            {tagsDictonary[tag.name] || tag.name}
                          </Badge>
                        ))}
                    </div>
                  ) : (
                    <div
                      className={
                        index >= mainColumn.length &&
                        futureDates.filter((it) => it === key)?.length > 0
                          ? `ml-2 w-full text-center font-medium text-sky-600`
                          : index > 2
                            ? `ml-2 w-full break-words text-center font-medium`
                            : "w-[150px] break-words text-left font-medium"
                      }
                    >
                      {rowValue}
                    </div>
                  )}
                </div>
              );
            },
            ...(key === "tags" && {
              // value?.[0]?.id &&
              filterFn: (row: any, id: any, values: any) => {
                let productTags =
                  row?.getValue(id)?.map((e: any) => e.name) || [];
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
  return tempColumns;
}

export async function getReportByProduct(
  id: string | string[],
  domain: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/reportByProduct/${id}`,
      {
        method: "GET",
        headers: {
          "x-tenant-id": subdomain,
        },
        next: { revalidate: 0 },
      },
    );
    return await res.json();
  } catch (e: any) {
    console.log("getReportByProduct", e.message);
  }
  return null;
}

export async function getReportbyId(id: string | string[], domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const res = await fetchWithToken(
      `${process.env.NEXT_PUBLIC_API_URL}/report/${id}`,
      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",

          // "x-tenant-id": subdomain,
        },
        next: { revalidate: 0 },
        cache: "no-cache",
      },
    );
    return await res.json();
  } catch (e: any) {
    console.log("getReportbyId", e.message);
  }
}

export async function fetchPaginateProds(
  domain: string,
  page: number,
  rowsPerPage: number,
  showOnlyFavoritesProds: boolean,
  sortBy: string,
  sortDesc: string,
  searchValue: string,
  tags: any,
  lang: string,
  DictonaryColumn: any,
  userIdForFetch: string,
  favProds: any[],
  setLoading: any,
  setRowsPerPage: any,
  router: any,
  reducedColumns?: boolean,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const params = new URLSearchParams({
      page: page,
      take: rowsPerPage,
      userId: userIdForFetch,
      showFP: showOnlyFavoritesProds ?? false,
      ...(sortBy && { orderKey: sortBy }),
      ...(sortDesc && { order: sortDesc }),
      ...(searchValue && { search: searchValue.trim() }),
      ...(tags.length && { tagsId: tags.map((item: any) => parseInt(item)) }),
    });
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/paginated-prods?" + params,
      {
        method: "GET",
        subdomain: subdomain,
        next: { revalidate: 0 },
        cache: "default",
      },
    );
    const result = (await response?.json()) || [];
    let tempColumns = [];
    tempColumns = [
      ...(result?.data?.[0] &&
        Object.keys(result?.data?.[0])?.length > 0 &&
        Object.entries(result?.data?.[0])
          ?.filter(([key, value], index) => {
            if (reducedColumns)
              return (
                key !== "NAME1" &&
                key !== "VENDOR_ID" &&
                key !== "Total" &&
                key !== "tags" &&
                key !== "id" &&
                key !== "UNIT_OF_MEASURE" &&
                key !== "Active"
              );
            return key !== "NAME1" && key !== "VENDOR_ID" && key !== "Total";
          })
          ?.map(([key, value]: any, index: number) => {
            return {
              accessorKey: key,
              header: ({ column }: any) => {
                return (
                  <div
                    className={`block truncate text-left ${
                      key === "DESCR254_MIXED" ? "w-[180px]" : "w-[100px]"
                    }`}
                  >
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            onClick={() =>
                              key === "DESCR254_MIXED" &&
                              column.toggleSorting(
                                column.getIsSorted() === "asc",
                              )
                            }
                            className="text-center"
                          >
                            <span className="block w-[80px] truncate">
                              {DictonaryColumn[key] ||
                                key.split(/(?=[A-Z][a-z])/).join(" ")}
                            </span>
                            {key === "DESCR254_MIXED" && (
                              <>{getSortIcon(column.getIsSorted())}</>
                            )}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent sideOffset={-40}>
                          <p>
                            {" "}
                            {DictonaryColumn[key] ||
                              key.split(/(?=[A-Z][a-z])/).join(" ")}
                          </p>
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
                return result?.data?.[0]?.tags && !reducedColumns ? (
                  <div
                    className="h-full w-full cursor-pointer"
                    onClick={() => {
                      router.push(
                        `/${lang}/dashboard/products/${row.getValue(
                          "INV_ITEM_ID",
                        )}`,
                      );
                    }}
                  >
                    {key === "tags" ? (
                      row?.original.tags?.map((tag: any) => (
                        <Badge
                          key={tag.id}
                          className={`mb-1 flex w-fit cursor-pointer ${tag.background_color}`}
                        >
                          {" "}
                          {tag.name}{" "}
                        </Badge>
                      ))
                    ) : (
                      <div
                        className={`text-left font-medium ${
                          key.toLocaleLowerCase().includes("desc") &&
                          "w-[230px]"
                        }`}
                      >
                        {rowValue}
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    className={`h-full w-full cursor-pointer`}
                    onClick={() => {
                      router.push(
                        `/${lang}/dashboard/products/${row.getValue(
                          "INV_ITEM_ID",
                        )}`,
                      );
                    }}
                    onKeyDown={(event) => {
                      // Handle keyboard events
                      if (event.key === "Enter" || event.key === " ") {
                        router.push(
                          `/${lang}/dashboard/products/${row.getValue("INV_ITEM_ID")}`,
                        );
                      }
                    }}
                  >
                    <div
                      className={`w-full cursor-pointer text-left font-medium${
                        key.toLocaleLowerCase().includes("desc") && "w-[200px]"
                      }`}
                    >
                      <span>{rowValue}</span>
                      {key === "DESCR254_MIXED" &&
                        reducedColumns &&
                        result?.data?.[0]?.tags && (
                          <div className="flex flex-row text-xs">
                            {row.original.tags.map((tag: any) => (
                              <Badge
                                key={tag.id}
                                className={`mb-1 mr-1 flex w-fit ${tag.background_color}`}
                              >
                                {" "}
                                {tag.name}{" "}
                              </Badge>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                );
              },
              ...(key === "tags" && {
                filterFn: (row: any, id: any, values: any) => {
                  let productTags = row?.getValue(id)?.map((e: any) => e.name);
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
    !reducedColumns &&
      tempColumns.push({
        header: (column: any) => <div className="text-left">Actions</div>,
        id: "actions",
        cell: ({ row }: any) => {
          const prodId = row.getValue("INV_ITEM_ID");
          return (
            <div className="flex flex-row flex-nowrap items-center justify-between">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {favProds?.includes(prodId) ? (
                    <DropdownMenuItem
                      onClick={() => {
                        setLoading(true);
                        deleteFavoriteProduct(
                          prodId,
                          domain,
                          userIdForFetch,
                        ).then((_) => {
                          setRowsPerPage(rowsPerPage + 1);
                          setLoading(false);
                        });
                      }}
                    >
                      {DictonaryColumn["RemoveFromFavorites"]}
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      onClick={() => {
                        setLoading(true);
                        addFavoriteProduct(
                          { prodId, userId: userIdForFetch },
                          domain,
                        ).then((_) => {
                          setRowsPerPage(rowsPerPage + 1);
                          setLoading(false);
                        });
                      }}
                    >
                      {DictonaryColumn["AddToFavorites"]}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>
                    <Link
                      href={`/${lang}/dashboard/products/${
                        row.original?.INV_ITEM_ID || row.original?.productId
                      }`}
                    >
                      {DictonaryColumn["Historyandforecast"]}
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              {favProds?.includes(prodId) ? (
                <Star size={16} className="mx-2 text-yellow-400" />
              ) : (
                ""
              )}
            </div>
          );
        },
      });
    return {
      columns: tempColumns,
      products: result?.data,
      metaData: result?.meta,
    };
  } catch (e: any) {
    console.log("fetchPaginateProds", e.message);
  }
  return {
    columns: [],
    products: [],
    metaData: [],
  };
}

export async function getFavoriteProducts(domain: string, userId: string) {
  try {
    const subdomain = domain
      // eslint-disable-next-line turbo/no-undeclared-env-vars
      .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/prods/favorites?userId=" + userId,
      {
        method: "GET",
        subdomain: subdomain,
        next: { revalidate: 3000 },
      },
    );
    const data = await response?.json();

    return data || [];
  } catch (e: any) {
    console.log("getFavoriteProducts", e.message);
    return [];
  }
}

export async function isFavoriteProds(
  prodId: string,
  domain: string,
  userId: string,
) {
  try {
    const subdomain = domain
      // eslint-disable-next-line turbo/no-undeclared-env-vars
      .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL +
        `/prods/favorites/isFav/${prodId}?userId=` +
        userId,
      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
        },
      },
    );
    return await response?.json();
  } catch (e: any) {
    console.log("deleteFavoriteProduct", e.message);
    return {};
  }
}

export async function addFavoriteProduct(data: any, domain: string) {
  try {
    const subdomain = domain
      // eslint-disable-next-line turbo/no-undeclared-env-vars
      .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/prods/favorites",
      {
        method: "POST",
        body: JSON.stringify(data),
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await response?.json();
  } catch (e: any) {
    console.log("addFavoriteProduct", e.message);
    return {};
  }
}

export async function deleteFavoriteProduct(
  prodId: string,
  domain: string,
  userId: string,
) {
  try {
    const subdomain = domain
      // eslint-disable-next-line turbo/no-undeclared-env-vars
      .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "";
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL +
        `/prods/favorites/${prodId}?userId=` +
        userId,

      {
        method: "DELETE",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await response?.json();
  } catch (e: any) {
    console.log("deleteFavoriteProduct", e.message);
    return {};
  }
}

export async function fetchProduct(productId: any, domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/prods/" + productId,

      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 0 },
      },
    );

    return await response.json();
  } catch (e: any) {
    console.log("fetchProduct :", e.message);
  }
  return null;
}

export async function fetchProductViewById(productId: any, domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/prods/product_view/" + productId,
      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 0 },
      },
    );
    return await response.json();
  } catch (e: any) {
    console.log("fetch_product_view :", e.message);
  }
  return null;
}

export async function fetchForecastMetrics(productId: any, domain: string) {
  try {
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + `/forecast-metrics/${productId}`,
      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 0 },
      },
    );
    const data = await response?.json();
    return data;
  } catch (e: any) {
    console.log("fetchForecastMetrics :", e.message);
  }
  return null;
}

export async function fetchForecastsByProduct(productId: any, domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/forecasts/product/" + productId,
      {
        method: "GET",
        subdomain: subdomain,

        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 0 },
      },
    );

    return await response?.json();
  } catch (e: any) {
    console.log("fetchForecastsByProduct", e.message);
  }
  return [];
}

export async function fetchTags(domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars

    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/tags",
      {
        method: "GET",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    return await response.json();
  } catch (e: any) {
    console.log("fetchTags", e.message);
  }

  return [];
}

export async function fetchMappedTags(subdomain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars

    // eslint-disable-next-line turbo/no-undeclared-env-vars

    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/tags/mapped-data",
      {
        method: "GET",
        subdomain: subdomain,

        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const data = await response.json();
    return data;
  } catch (e: any) {
    console.log("fetchTags", e.message);
  }

  return [];
}

export async function updateTagStatus(
  subdomain: string,
  tagId: string,
  isActive: boolean,
) {
  try {
    const body = JSON.stringify({
      id: tagId,
      isActive: isActive,
    });

    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/tags/update-status",
      {
        method: "POST",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
        body: body,
      },
    );

    if (!response.ok) {
      throw new Error("Failed to update tag status");
    }
  } catch (e: any) {
    console.error("Error updating tag status:", e.message);
    throw e; // Rethrow the error to handle it in the calling code
  }
}
export async function fetchHospitals() {
  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/hospitals",
    );
    const data = await response?.json();
    return data;
  } catch (e: any) {
    console.log("fetchHospitals :", e.message);
  }
  return [];
}

export async function getHospitalById(id: any) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/hospitals/${id}`,
  );
  const data = await response?.json();
  return data;
}

export async function getHospitalDatasubhealth(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain ?? "bch";
    if (subdomain) {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/hospitals/domains/${subdomain}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-tenant-id": subdomain,
            identity: sessionId,
            userid: userId,
          },
          next: { revalidate: 0 },
        },
      );

      return await response?.json();
    }
  } catch (e: any) {
    console.log("getHospitalDataWithCache", e.message);
  }
  return null;
}

export async function getHospitalDataWithCacheClient(domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";

    if (subdomain) {
      const response = await fetchWithToken(
        `${process.env.NEXT_PUBLIC_API_URL}/hospitals/domains/${subdomain}`,
        {
          method: "GET",
          subdomain: subdomain,
          headers: {
            "Content-Type": "application/json",
          },
          next: { revalidate: 0 },
        },
      );

      return await response?.json();
    }
  } catch (e: any) {
    console.log("", e.message);
  }
  return null;
}

export async function getHospitalDataWithCache2(domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";

    if (subdomain) {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/hospitals/domainsinfo/${subdomain}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-tenant-id": subdomain,
          },
          next: { revalidate: 0 },
        },
      );
      return await response?.json();
    }
  } catch (e: any) {
    console.log("", e.message);
  }
  return null;
}

export async function getHospitalDataWithCache(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";

    if (subdomain) {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/hospitals/domains/${subdomain}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            identity: sessionId,
            userid: userId,
            "x-tenant-id": subdomain,
          },
          next: { revalidate: 0 },
        },
      );
      const data = await response?.json();
      return data;
    }
  } catch (e: any) {
    console.log("", e.message);
  }
  return null;
}

export async function getFilterData(domain: string, dataName: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    if (subdomain) {
      const response = await fetchWithToken(
        `${process.env.NEXT_PUBLIC_API_URL}/report/filterData/${dataName}`,
        {
          method: "GET",
          subdomain: subdomain,
          headers: {
            "Content-Type": "application/json",
            // "x-tenant-id": subdomain,
          },
          next: { revalidate: 600 },
        },
      );
      const data = await response?.json();
      return data;
    }
  } catch (e: any) {
    console.log("getfilterdata for report v2", e.message);
  }
  return [];
}

export async function getActiveModulesHospitalData(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    if (!subdomain || !sessionId || !userId) {
      // If any is missing, return an empty array immediately
      return [];
    }
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    if (subdomain) {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/Modules/acitve/${subdomain}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            identity: sessionId,
            userid: userId,
            "x-tenant-id": subdomain,
          },
          next: { revalidate: 0 },
        },
      );
      const data = await response?.json();
      return data;
    }
  } catch (e: any) {
    console.log("ActiveModulesHospitalData :", e.message);
  }
  return [];
}

export async function getHospitalInsightConfigClient(domain: any) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    if (subdomain) {
      const response = await fetchWithToken(
        `${process.env.NEXT_PUBLIC_API_URL}/browser/insight/config`,
        {
          method: "GET",
          subdomain: subdomain,
          headers: {
            "Content-Type": "application/json",
          },
          next: { revalidate: 0 },
        },
      );
      const data = await response?.json();

      return data || null;
    }
  } catch (e: any) {
    console.log("getHospitalInsightConfig :", e.message);
  }
  return null;
}

interface CookieStore {
  get: (name: string) => { name: string; value: string } | undefined;
}

export const getCookieValue = (
  cookieStore: CookieStore,
  cookieName: string,
) => {
  const cookie = cookieStore.get(cookieName);
  return cookie ? `${cookie.name}=${cookie.value};` : "";
};

export async function getHospitalInsightConfig(
  domain: any,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    if (subdomain) {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/browser/insight/config`,
        {
          method: "GET",

          headers: {
            "Content-Type": "application/json",
            "x-tenant-id": subdomain,
            identity: sessionId,
            userid: userId,
          },
          next: { revalidate: 0 },
        },
      );
      const data = await response?.json();

      return data || null;
    }
  } catch (e: any) {
    console.log("getHospitalInsightConfig :", e.message);
  }
  return null;
}

export async function getreplenishmentData(
  id: string,
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/replenishment/Replenishment/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch replenishment data");
    }

    return (await res?.json?.()) || [];
  } catch (e: any) {
    console.log("getreplenishmentData", e.message);
  }
  return [];
}

export async function getSurgeryProductForecast(
  ProductId: string,
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL +
        `/preference-card-forecast/${ProductId}.0`,
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch SurgeryProductForecast data");
    }

    const data: any = (await res?.json?.()) || [];
    return data;
  } catch (e: any) {
    console.log("SurgeryProductForecast", e.message);
    return [];
  }
}

export async function getInventoryData(
  id: string,
  domain: string,
  site: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const res = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + `/inventory/${id}?site=${site}`,
      {
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch Inventory data");
    }

    const data = (await res?.json?.()) || {};
    return data;
  } catch (e: any) {
    console.log("getInventoryData", e.message);
  }
  return null;
}

export async function getInventoryDataWithDate(
  id: string,
  domain: string,
  site: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const res = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL +
        `/inventory/inventoryWithDate/${id}?site=${site}`,
      {
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch Inventory data");
    }

    const data = (await res?.json?.()) || {};
    return data;
  } catch (e: any) {
    console.log("getInventoryData", e.message);
  }
  return null;
}

export async function getConsumptionsData(
  id: string,
  domain: string,
  site: string = "",
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    const res = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL +
        `/inventory/Consumption/${id}?site=${site}`,
      {
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
          // "x-tenant-id": subdomain,
        },
        next: { revalidate: 0 },
      },
    );
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch Consumption data");
    }

    const data = (await res?.json?.()) || [];
    return data;
  } catch (e: any) {
    console.log("getConsumptionsData", e.message);
  }
  return null;
}

export async function getGroupData() {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/group", {
      next: { revalidate: 0 },
    });
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return res?.json();
  } catch (e: any) {
    console.log("getGroupData", e.message);
  }
  return [];
}

export async function getusersByGroupe(id: number) {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + `/group/${id}`, {
      cache: "no-store",
    });
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch data getusersByGroupe");
    }
    return res.json();
  } catch (e: any) {
    console.log("getusersByGroupe", e.message);
  }
  return null;
}

export async function getUsersNotInGroup(id: number) {
  try {
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL +
        `/group/${id}/users/not-in-group?groupId=${id}`,
      { cache: "no-store" },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch getUsersNotInGroup data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getUsersNotInGroup", e.message);
  }
  return [];
}

export async function getForecastsByProductAndSite(
  product: any,
  site: any,
  domain: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const response = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL +
        `/forecasts/product/${product}/site/${site}`,
      {
        method: "GET",
        subdomain: subdomain,

        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 0 },
      },
    );
    const data = await response?.json();
    return data;
  } catch (e: any) {
    console.log("fetchForecastsByProduct&Site", e.message);
  }
  return [];
}

export async function getReports(
  subdomain: string,
  userIdForFetch: any,
  archive: boolean = false,
) {
  try {
    const res = await fetchWithToken(
      `${process.env.NEXT_PUBLIC_API_URL}/reports?${new URLSearchParams({
        archive: archive,
        ...(userIdForFetch && { userId: userIdForFetch }),
      })}`,
      {
        method: "GET",
        cache: "no-cache",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 0 },
      },
    );
    const data = await res?.json();
    return data;
  } catch (e: any) {
    console.log("error getting reports ", e.message);
  }

  return [];
}

export async function getOrdersData(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/order", {
      headers: {
        "Content-Type": "application/json",
        "x-tenant-id": subdomain,
        identity: sessionId,
        userid: userId,
      },
      next: { revalidate: 0 },
    });
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.

    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getOrdersData", e.message);
  }
  return [];
}

export async function getsafetyStockData(domain: string) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/SafetyStock", {
      headers: {
        "Content-Type": "application/json",
        "x-tenant-id": subdomain,
      },
      next: { revalidate: 0 },
    });
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return res.json();
  } catch (e: any) {
    console.log("getsafetyStockData", e.message);
  }
}

export async function getBbHospitals(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bd";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/sub-health-system",
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch BbHospitals");
    }

    return res.json();
  } catch (e: any) {
    console.log("getBbHospitals", e.message);
  }
  return [];
}

export async function GETSession(cookie: string) {
  try {
    const res = await fetch(process.env.ORY_SDK_URL + "/sessions/whoami", {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
      next: { revalidate: 0 },
    });
    const data = await res.json();
    return data;
  } catch (e: any) {
    console.log("sessions error : ", e?.message);
    return {
      email: "contact@muutaa.com",
      name: "MUUTAA INC.",
      image: `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=MUUTAA`,
      logoutUrl: "",
    };
  }
}

export async function getDataCost(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/inventory/cost",
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch data cost data");
    }

    return await res.json();
  } catch (e: any) {
    console.log("getDatasafetyStock", e.message);
  }
  return [];
}

export async function getDatasafetyStock(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/inventory", {
      headers: {
        "Content-Type": "application/json",
        "x-tenant-id": subdomain,
        identity: sessionId,
        userid: userId,
      },
      next: { revalidate: 0 },
    });
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return await res.json();
  } catch (e: any) {
    console.log("getDatasafetyStock", e.message);
  }
  return [];
}
export async function getDatasafetyStockAll(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/inventory/all",
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return await res.json();
  } catch (e: any) {
    console.log("getDatasafetyStock", e.message);
  }
  return [];
}

export async function getInventoryDashboardView(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetchWithToken(
      process.env.NEXT_PUBLIC_API_URL + "/inventory/dashboardView",
      {
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return await res.json();
  } catch (e: any) {
    console.log("getInventoryDashboardView", e.message);
  }
  return [];
}
// export async function getProductWhoExistInInventory(domain: string, sessionId: string, userId: string) {
//     try {
//         // eslint-disable-next-line turbo/no-undeclared-env-vars
//         const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
//             ? // eslint-disable-next-line turbo/no-undeclared-env-vars
//             domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
//             : "bch";
//         // eslint-disable-next-line turbo/no-undeclared-env-vars
//         const res = await fetch(
//             process.env.NEXT_PUBLIC_API_URL + "/inventory/productWithAnInventory",
//             {
//                 headers: {
//                     "Content-Type": "application/json",
//                     "x-tenant-id": subdomain,
//                     "identity": sessionId,
//                     "userid": userId,
//                 },
//                 next: {revalidate: 0},
//             }
//         );
//         // The return value is *not* serialized
//         // You can return Date, Map, Set, etc.
//         // Recommendation: handle errors
//         if (!res.ok) {
//             // This will activate the closest `error.js` Error Boundary
//             throw new Error("Failed to fetch group data");
//         }
//
//         return (await res.json()) || [];
//     } catch (e: any) {
//         console.log("getDataInventoryOnHand", e.message);
//     }
//     return [];
// }
export async function getDataInventoryOnHand(
  domain: string,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/inventory/OnHand",
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }

    return (await res.json()) || [];
  } catch (e: any) {
    console.log("getDataInventoryOnHand", e.message);
  }
  return [];
}

export async function getDataInventoryConsumption(
  domain: string,
  page: number,
  rowsPerPage: number,
  sortBy: string,
  sortDesc: string,
  searchValue: string,
  setLoading: any,
  setRowsPerPage: any,
  sessionId: string,
  userId: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // @ts-ignore
    const params = new URLSearchParams({
      page: page,
      take: rowsPerPage,
      ...(sortBy && { orderKey: sortBy }),
      ...(sortDesc && { order: sortDesc }),
      ...(searchValue && { search: searchValue.trim() }),
    });
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/inventory/Consumption?" + params,
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
          identity: sessionId,
          userid: userId,
        },
        next: { revalidate: 0 },
      },
    );
    // The return value is *not* serialized
    // You can return Date, Map, Set, etc.
    // Recommendation: handle errors
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }
    const result: any = await res?.json();
    let tempColumns = [
      ...(result?.data?.[0] &&
        Object.keys(result?.data?.[0])?.length > 0 &&
        Object.entries(result?.data?.[0])
          .filter(
            ([key, value], index) =>
              key !== "created" && key !== "modified" && key !== "id",
          )
          .map(([key, value]: any, index: number) => {
            return {
              accessorKey: key,
              header: ({ column }: any) => {
                return (
                  <div
                    className={`block truncate text-left ${
                      key === "DESCR254_MIXED" ? "w-[180px]" : "w-[181px]"
                    }`}
                  >
                    <Button
                      variant="ghost"
                      onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                      }
                      className="text-center"
                    >
                      <span className="block truncate">
                        {key.split(/(?=[A-Z][a-z])/).join(" ")}
                      </span>
                      <>{getSortIcon(column.getIsSorted())}</>
                    </Button>
                  </div>
                );
              },
              cell: ({ row }: any) => {
                let rowValue =
                  key === "date" ||
                  key === "entryDate" ||
                  key === "created" ||
                  key === "modified"
                    ? new Date(row.getValue(key)).toLocaleDateString()
                    : row.getValue(key);
                return (
                  <div className={`h-full w-full`}>
                    <div
                      className={` w-full text-left font-medium${
                        key.toLocaleLowerCase().includes("desc") && "w-[200px]"
                      }`}
                    >
                      {key == "site" && rowValue == "aggregated"
                        ? "Aggregated"
                        : rowValue}
                    </div>
                  </div>
                );
              },
            };
          })),
    ];
    return {
      columns: tempColumns,
      consumptions: result?.data,
      metaData: result?.meta,
    };
  } catch (e: any) {
    console.log("getDataInventoryConsumption", e.message);
  }
  return {
    columns: [],
    consumptions: [],
    metaData: [],
  };
}

export async function getDataUrgentProducts(
  domain: string,
  page: number,
  rowsPerPage: number,
  sortBy: string,
  sortDesc: string,
  searchValue: string,
) {
  try {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
      ? // eslint-disable-next-line turbo/no-undeclared-env-vars
        domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
      : "bch";
    // @ts-ignore
    const params = new URLSearchParams({
      page: page,
      take: rowsPerPage,
      ...(sortBy && { orderKey: sortBy }),
      ...(sortDesc && { order: sortDesc }),
      ...(searchValue && { search: searchValue.trim() }),
    });
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + "/inventory/urgentProducts?" + params,
      {
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": subdomain,
        },
        next: { revalidate: 0 },
      },
    );
    if (!res.ok) {
      // This will activate the closest `error.js` Error Boundary
      throw new Error("Failed to fetch group data");
    }
    const result: any = await res?.json();
    let tempColumns = [
      ...(result?.data?.[0] &&
        Object.keys(result?.data?.[0])?.length > 0 &&
        Object.entries(result?.data?.[0])
          .filter(
            ([key, value], index) =>
              key !== "created" && key !== "modified" && key !== "id",
          )
          .map(([key, value]: any, index: number) => {
            return {
              accessorKey: key,
              header: ({ column }: any) => {
                return (
                  <div className="block w-[180px] truncate text-left">
                    <Button
                      variant="ghost"
                      onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                      }
                      className="text-center"
                    >
                      <span className="block truncate">
                        {key.split(/(?=[A-Z][a-z])/).join(" ")}
                      </span>
                      {getSortIcon(column.getIsSorted())}
                    </Button>
                  </div>
                );
              },
              cell: ({ row }: any) => {
                let rowValue =
                  key === "date" ||
                  key === "entryDate" ||
                  key === "created" ||
                  key === "modified"
                    ? new Date(row.getValue(key)).toLocaleDateString()
                    : row.getValue(key);
                return (
                  <div className={`h-full w-full`}>
                    <div
                      className={` w-full text-left font-medium${
                        key.toLocaleLowerCase().includes("desc") && "w-[200px]"
                      }`}
                    >
                      {rowValue}
                    </div>
                  </div>
                );
              },
            };
          })),
      {
        header: (column: any) => <div className="mx-3 text-left">Actions</div>,
        id: "actions",
        cell: ({ row }: any) => {
          const prodId = row.getValue("product_code");
          return (
            <div className="flex min-w-[100px] flex-row flex-nowrap items-center justify-between space-x-3 rounded-3xl bg-cyan-500 px-4 py-1 dark:bg-cyan-800">
              <div
                onClick={() => {
                  console.log("product id :", prodId, " is checkeed ");
                }}
                className="cursor-pointer rounded-xl p-2 hover:bg-blue-500"
              >
                <Check className="text-white" />
              </div>
              <div
                onClick={() => {
                  console.log("product id :", prodId, " is Remind me later ");
                }}
                className="cursor-pointer rounded-xl p-2 hover:bg-blue-500"
              >
                <Clock4 className="text-white" />
              </div>
              <div
                onClick={() => {
                  console.log("product id :", prodId, " Ignore for nowd");
                }}
                className="cursor-pointer rounded-xl p-2 hover:bg-blue-500"
              >
                <RefreshCwOff className="text-white" />
              </div>
            </div>
          );
        },
      },
    ];
    return {
      columns: tempColumns,
      urgentProducts: result?.data,
      metaData: result?.meta,
    };
  } catch (e: any) {
    console.log("getDataInventoryUrgent products", e.message);
  }
  return {
    columns: [],
    urgentProducts: [],
    metaData: [],
  };
}
