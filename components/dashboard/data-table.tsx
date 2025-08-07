"use client";

import * as React from "react";
import {
  ColumnFiltersState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
} from "@tanstack/react-table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination2";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Order } from "@/config/data-insights";
import { generatePagination } from "@/utils";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import Loader from "@/components/loader";
import { CheckCircle2, SearchIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomFacetedFilter } from "@/components/products/custom-faceted-filter";
import { Cross2Icon } from "@radix-ui/react-icons";
import { fetchTags } from "@/utils/api";

export function DashboardDataTable({
  data,
  columns,
  domain,
  meta,
  pageSize,
  page,
  hasPreviousPage,
  hasNextPage,
  onPaginationModelChange,
  tableTranslation,
  getNewData,
  setSelectedTags,
  selectedTags,
  loading,
  setLoading,
  tagsDictonary,
  paginationMode,
}: any) {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [searchValue, setSearchValue] = useState<string>("");
  const [timer, setTimer] = React.useState<number>(0);
  const [tagNames, setTagNames] = useState<any>(null);
  const table = useReactTable({
    data,
    columns,
    onSortingChange: (sort) => {
      // @ts-ignore
      const res = sort();
      setSorting(res);
      paginationMode === "server" &&
        getNewData(
          page,
          pageSize,
          false,
          res?.[0] ? res[0].id : "id",
          (res?.[0].desc ? Order[1] : Order[0]) || Order[0],
          searchValue,
          [],
          [],
        );
    },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });
  useEffect(() => {
    table.setPageSize(10);
    columns?.filter((it: any) => it.accessorKey === "tags").length > 0 &&
      fetchTags(domain).then((data) => {
        // Filtrer les tags avec active=true
        const activeTags = data.filter((tag: any) => tag.active === true);
        setTagNames(
          activeTags.map((tag: any) => ({
            id: tag.id,
            active: tag.active,
            value: tagsDictonary[tag.name] || tag.name,
            label: tagsDictonary[tag.name] || tag.name,
            checked: false,
            icon: CheckCircle2,
          })),
        );
      });
  }, []);
  const applyFilter = (value: string) => {
    setSearchValue(value);
    clearTimeout(timer);
    setLoading(true);
    const newTimer = setTimeout(() => {
      if (searchValue.length) {
        onPaginationModelChange({
          ...initialPaginationState,
          page: 0,
        });
        getNewData(
          page,
          pageSize,
          false,
          sorting?.[0] ? sorting?.[0].id : "id",
          sorting?.[0] ? (sorting[0].desc ? Order[1] : Order[0]) : "ASC",
          value,
          [],
          [],
        );
      }
      setLoading(false);
    }, 2000);
    setTimer(newTimer as unknown as number);
  };
  const initialPaginationState: any =
    paginationMode == "server"
      ? {
          page: page - 1,
          pageSize: pageSize,
        }
      : {};
  const pagination =
    paginationMode == "server"
      ? generatePagination(meta.page, meta.pageCount - 1 || 1)
      : generatePagination(
          table.getState().pagination.pageIndex + 1,
          table.getPageCount() - 1 || 1,
        );

  return (
    <div className="w-full">
      <div className="mr-1 flex w-fit flex-row items-start justify-start">
        {paginationMode === "server" ? (
          <label
            htmlFor="search"
            className="relative block text-gray-400 focus-within:text-gray-600"
          >
            {loading ? (
              <Loader
                size={4}
                className="pointer-events-none absolute right-2 top-1/3 h-4 w-4 -translate-y-1/2"
                color={undefined}
              />
            ) : !searchValue ? (
              <SearchIcon className="pointer-events-none absolute right-2 top-1/3 h-5 w-5 -translate-y-1/2 text-gray-600" />
            ) : searchValue.length ? (
              <Button
                size="sm"
                variant="outline"
                style={{ zIndex: 7 }}
                className="absolute right-1 top-1/3 ml-auto h-7 w-7 -translate-y-1/2 cursor-pointer  border-none p-0 text-gray-600 hover:text-gray-800"
                onClick={() => applyFilter("")}
              >
                <X className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
              </Button>
            ) : null}
            <Input
              placeholder={`${tableTranslation.SearchDescription}...`}
              value={searchValue}
              onChange={(e) => {
                applyFilter(e.target.value);
              }}
              type="text"
              style={{ zIndex: 1 }}
              className="mb-4 h-8 w-[150px] border-solid border-indigo-400/60 pr-8 lg:w-[200px]"
            />
          </label>
        ) : paginationMode === "local" ? (
          <label
            htmlFor="search"
            className="relative block text-gray-400 focus-within:text-gray-600"
          >
            {loading ? (
              <Loader
                size={4}
                className="pointer-events-none absolute right-2 top-1/3 h-4 w-4 -translate-y-1/2"
                color={undefined}
              />
            ) : !table?.getColumn("product_code")?.getFilterValue() ? (
              <SearchIcon className="pointer-events-none absolute right-2 top-1/3 h-5 w-5 -translate-y-1/2 text-gray-600" />
            ) : table?.getColumn("product_code")?.getFilterValue()?.length ? (
              <Button
                size="sm"
                variant="outline"
                style={{ zIndex: 7 }}
                className="absolute right-1 top-1/3 ml-auto h-7 w-7 -translate-y-1/2 cursor-pointer  border-none p-0 text-gray-600 hover:text-gray-800"
                onClick={() =>
                  table?.getColumn("product_code")?.setFilterValue("")
                }
              >
                <X className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
              </Button>
            ) : null}
            <Input
              placeholder={`${tableTranslation.ProductSearchDescription}...`}
              value={
                table?.getColumn("product_code")?.getFilterValue() as string
              }
              onChange={(event: any) =>
                table
                  ?.getColumn("product_code")
                  ?.setFilterValue(event.target.value)
              }
              className="mb-4 h-8 w-[150px] border-solid border-indigo-400/60 pr-8 lg:w-[230px]"
            />
          </label>
        ) : (
          ""
        )}

        {columns?.filter((it: any) => it.accessorKey === "tags").length > 0 && (
          <div className=" px-1 py-4">
            {tagNames &&
              columns?.filter((it: any) => it.accessorKey === "tags").length >
                0 && (
                <div className="ml-2 flex w-full flex-row">
                  <CustomFacetedFilter
                    title={tableTranslation.Tags}
                    options={tagNames}
                    handleChange={() => {
                      console.log("change");
                    }}
                    setTagNames={setTagNames}
                    setSelectedTags={(tags: number[]) => {
                      setSelectedTags(tags);
                      getNewData(
                        page,
                        pageSize,
                        false,
                        sorting?.[0] ? sorting?.[0].id : "id",
                        sorting?.[0]
                          ? sorting[0].desc
                            ? Order[1]
                            : Order[0]
                          : "ASC",
                        searchValue,
                        tags,
                        [],
                      );
                    }}
                  />
                  {selectedTags.length > 0 && (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setTagNames((prev: any) => {
                          const next = [...prev];
                          next.forEach((type) => (type.checked = false));
                          setSelectedTags(
                            next
                              .filter((type) => type.checked)
                              .map((type) => type.id),
                          );
                          getNewData(
                            page,
                            pageSize,
                            false,
                            sorting?.[0] ? sorting?.[0].id : "id",
                            sorting?.[0]
                              ? sorting[0].desc
                                ? Order[1]
                                : Order[0]
                              : "ASC",
                            searchValue,
                            next
                              .filter((type) => type.checked)
                              .map((type) => type.id),
                            [],
                          );
                          return next;
                        });
                      }}
                      className="h-8 px-2 lg:px-3"
                    >
                      {tableTranslation.Reset}
                      <Cross2Icon className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </div>
              )}
          </div>
        )}
      </div>

      <div className=" flex w-full items-center justify-end overflow-auto rounded-lg px-1"></div>
      <div className="rounded-md border">
        <Table divClassName="max-h-screen h-[400px] overflow-y-scroll">
          <TableHeader className="border-border bg-background sticky top-0 h-10 w-full rounded-t-md border-b-2">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {data?.length && paginationMode === "server" ? (
        <Pagination>
          <PaginationContent>
            <PaginationItem aria-disabled={!hasPreviousPage || page === 1}>
              <PaginationPrevious
                aria-disabled={!hasPreviousPage || page === 1}
                onClick={() => {
                  if (page !== 1) {
                    table.previousPage();
                    onPaginationModelChange({
                      ...initialPaginationState,
                      page: initialPaginationState.page - 1,
                    });
                  }
                }}
                title={tableTranslation.Previous}
              />
            </PaginationItem>
            {!pagination.includes(1) && meta.pageCount > 4 ? (
              <>
                <PaginationItem>
                  <PaginationLink
                    isActive={meta.pageCount === initialPaginationState.page}
                    onClick={() => {
                      onPaginationModelChange({
                        ...initialPaginationState,
                        page: 0,
                      });
                    }}
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              </>
            ) : (
              ""
            )}
            {pagination.map((el, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  isActive={el === initialPaginationState.page}
                  onClick={() => {
                    onPaginationModelChange({
                      ...initialPaginationState,
                      page: el,
                    });
                  }}
                >
                  {el}
                </PaginationLink>
              </PaginationItem>
            ))}
            {!pagination.includes(meta.pageCount - 1) && meta.pageCount > 4 ? (
              <>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink
                    isActive={meta.pageCount === initialPaginationState.page}
                    onClick={() => {
                      onPaginationModelChange({
                        ...initialPaginationState,
                        page: meta.pageCount - 1,
                      });
                    }}
                  >
                    {meta.pageCount - 1}
                  </PaginationLink>
                </PaginationItem>
              </>
            ) : (
              ""
            )}
            <PaginationItem
              aria-disabled={!hasNextPage || page === meta.pageCount - 2}
            >
              <PaginationNext
                title={tableTranslation.Next}
                onClick={() => {
                  if (!(page === meta.pageCount)) {
                    table.nextPage();
                    onPaginationModelChange({
                      ...initialPaginationState,
                      page: initialPaginationState.page + 1,
                    });
                  }
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      ) : data?.length && paginationMode === "local" ? (
        <div className="flex items-center space-x-2">
          <Pagination>
            <PaginationContent>
              <PaginationItem
                aria-disabled={
                  !table.getCanPreviousPage() ||
                  table.getState().pagination.pageIndex === 0
                }
              >
                <PaginationPrevious
                  aria-disabled={
                    !table.getCanPreviousPage() ||
                    table.getState().pagination.pageIndex === 0
                  }
                  onClick={() => {
                    if (!(table.getState().pagination.pageIndex === 0))
                      table.previousPage();
                  }}
                  title={tableTranslation.Previous}
                />
              </PaginationItem>
              {!pagination.includes(2) && table.getPageCount() > 4 ? (
                <>
                  <PaginationItem>
                    <PaginationLink
                      isActive={
                        table.getPageCount() - 1 ===
                        table.getState().pagination.pageIndex
                      }
                      onClick={() => {
                        table.setPageIndex(0);
                      }}
                    >
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                </>
              ) : (
                ""
              )}
              {pagination.map((el, i) => (
                <PaginationItem key={i}>
                  <PaginationLink
                    isActive={el === table.getState().pagination.pageIndex}
                    onClick={() => {
                      table.setPageIndex(el);
                    }}
                  >
                    {el}
                  </PaginationLink>
                </PaginationItem>
              ))}
              {!pagination.includes(table.getPageCount() - 1) &&
              table.getPageCount() > 4 ? (
                <>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink
                      isActive={
                        table.getPageCount() - 1 ===
                        table.getState().pagination.pageIndex
                      }
                      onClick={() => {
                        table.setPageIndex(table.getPageCount() - 1);
                      }}
                    >
                      {table.getPageCount() - 1}
                    </PaginationLink>
                  </PaginationItem>
                </>
              ) : (
                ""
              )}
              <PaginationItem
                aria-disabled={
                  !table.getCanNextPage() ||
                  table.getState().pagination.pageIndex ===
                    table.getPageCount() - 1
                }
              >
                <PaginationNext
                  title={tableTranslation.Next}
                  onClick={() => {
                    if (
                      !(
                        table.getState().pagination.pageIndex ===
                        table.getPageCount() - 1
                      )
                    )
                      table.nextPage();
                  }}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      ) : (
        ""
      )}

      {/*{data?.length ? (*/}
      {/*    <div className="flex items-center justify-between px-2 sm:justify-end">*/}
      {/*        <div className="flex-1 text-sm text-muted-foreground ">*/}
      {/*            {table?.getFilteredSelectedRowModel().rows?.length}{" "}*/}
      {/*            {tableTranslation.of}{" "}*/}
      {/*            {table?.getFilteredRowModel().rows?.length}{" "}*/}
      {/*            {tableTranslation.row} {tableTranslation.selected}*/}
      {/*        </div>*/}
      {/*        <div className="flex items-center space-x-2">*/}
      {/*            <p className="text-sm font-medium">*/}
      {/*                {tableTranslation.Rowsperpage}*/}
      {/*            </p>*/}
      {/*            <Select*/}
      {/*                value={`${table.getState().pagination.pageSize}`}*/}
      {/*                onValueChange={(value) => {*/}
      {/*                    table.setPageSize(Number(value));*/}
      {/*                    onPaginationModelChange({*/}
      {/*                        page: 0,*/}
      {/*                        pageSize: Number(value),*/}
      {/*                    });*/}
      {/*                }}*/}
      {/*            >*/}
      {/*                <SelectTrigger className="h-8 w-[70px]">*/}
      {/*                    <SelectValue*/}
      {/*                        placeholder={table.getState().pagination.pageSize}*/}
      {/*                    />*/}
      {/*                </SelectTrigger>*/}
      {/*                <SelectContent side="top">*/}
      {/*                    {pageSizeOptions.map((sizeItem: any) => (*/}
      {/*                        <SelectItem key={sizeItem} value={`${sizeItem}`}>*/}
      {/*                            {sizeItem}*/}
      {/*                        </SelectItem>*/}
      {/*                    ))}*/}
      {/*                </SelectContent>*/}
      {/*            </Select>*/}
      {/*        </div>*/}
      {/*        <div className="flex w-auto items-center justify-center px-5 text-sm font-medium">*/}
      {/*            {tableTranslation.Page} {initialPaginationState.page + 1}{" "}*/}
      {/*            {tableTranslation.of} {meta.pageCount || 1}*/}
      {/*        </div>*/}

      {/*        <div className="flex items-center space-x-2">*/}
      {/*            <Button*/}
      {/*                variant="outline"*/}
      {/*                className="hidden h-8 w-8 p-0 lg:flex"*/}
      {/*                onClick={() => {*/}
      {/*                    table.setPageIndex(0);*/}
      {/*                    onPaginationModelChange({*/}
      {/*                        ...initialPaginationState,*/}
      {/*                        page: 0,*/}
      {/*                    });*/}
      {/*                }}*/}
      {/*                disabled={!hasPreviousPage}*/}
      {/*            >*/}
      {/*                <span className="sr-only">Go to first page</span>*/}
      {/*                <ChevronsLeft className="h-4 w-4"/>*/}
      {/*            </Button>*/}
      {/*            <Button*/}
      {/*                variant="outline"*/}
      {/*                className="h-8 w-8 p-0"*/}
      {/*                onClick={() => {*/}
      {/*                    table.previousPage();*/}
      {/*                    onPaginationModelChange({*/}
      {/*                        ...initialPaginationState,*/}
      {/*                        page: initialPaginationState.page - 1,*/}
      {/*                    });*/}
      {/*                }}*/}
      {/*                disabled={!hasPreviousPage}*/}
      {/*                //table.getCanPreviousPage()*/}
      {/*            >*/}
      {/*                <span className="sr-only">Go to previous page</span>*/}
      {/*                <ChevronLeft className="h-4 w-4"/>*/}
      {/*            </Button>*/}
      {/*            <Button*/}
      {/*                variant="outline"*/}
      {/*                className="h-8 w-8 p-0"*/}
      {/*                onClick={() => {*/}
      {/*                    table.nextPage();*/}
      {/*                    onPaginationModelChange({*/}
      {/*                        ...initialPaginationState,*/}
      {/*                        page: initialPaginationState.page + 1,*/}
      {/*                    });*/}
      {/*                }}*/}
      {/*                disabled={!hasNextPage}*/}
      {/*            >*/}
      {/*                <span className="sr-only">Go to next page</span>*/}
      {/*                <ChevronRight className="h-4 w-4"/>*/}
      {/*            </Button>*/}
      {/*            <Button*/}
      {/*                variant="outline"*/}
      {/*                className="hidden h-8 w-8 p-0 lg:flex"*/}
      {/*                onClick={() => {*/}
      {/*                    table.setPageIndex(table.getPageCount() - 1);*/}
      {/*                    onPaginationModelChange({*/}
      {/*                        ...initialPaginationState,*/}
      {/*                        page: meta.pageCount - 1,*/}
      {/*                    });*/}
      {/*                }}*/}
      {/*                disabled={!hasNextPage}*/}
      {/*                //table.getCanNextPage()*/}
      {/*            >*/}
      {/*                <span className="sr-only">Go to last page</span>*/}
      {/*                <ChevronsRight className="h-4 w-4"/>*/}
      {/*            </Button>*/}
      {/*        </div>*/}
      {/*    </div>*/}
      {/*) : (*/}
      {/*    ""*/}
      {/*)}*/}
    </div>
  );
}
