"use client";

import { CanlendarDateFilterRangePicker } from "@/components/canlendar-date-filter-range-picker";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Icons } from "@/components/icons";
import Loader from "@/components/loader";
import { CustomFacetedFilter } from "@/components/products/custom-faceted-filter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";
import { Order } from "@/config/data-insights";
import { fetchTags } from "@/utils/api";
import { Cross2Icon } from "@radix-ui/react-icons";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SearchIcon,
  SlidersHorizontal,
  X,
} from "lucide-react";
import * as React from "react";
import { useState } from "react";
import { DateRange } from "react-day-picker";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  domain: string;
  tableTranslation: {
    checkFilters: string;
    emptyData: string;
    pleaseWait: string;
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
    DateOperator: string;
    total: string;
    emptyPrev: string;
    Select: string;
  };
  pageSizeOptions: number[];
  initialState: any;
  paginationMode: string;
  pageSize: number; // rowPerpage
  onPaginationModelChange: any;
  getNewData: any;
  setSelectedTags: any;
  selectedTags: number[] | any;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  page: number;
  meta: any;
  loading: boolean;
  setLoading: any;

  [key: string]: any;

  tagsDictonary: {
    [key: string]: string;
  };
  // loading: boolean;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  domain,
  pageSizeOptions,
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
  addReportTranslation,
  filters,
  date,
  setDate,
  DelEmptyPrev = true,
  enableDateForecast = false,
  handleOnChange,
  isChecked,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const { toast } = useToast();
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [searchValue, setSearchValue] = useState("");
  const [timer, setTimer] = React.useState<number>(0);
  const [tagNames, setTagNames] = useState<any>(null);
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: (sort) => {
      // @ts-ignore
      const res = sort();
      setSorting(res);
      setLoading(true);
      getNewData(
        page,
        pageSize,
        res?.[0] ? res[0].id : "Item",
        (res?.[0].desc ? Order[1] : Order[0]) || Order[0],
        searchValue,
        selectedTags,
        filters,
        addReportTranslation,
        tagsDictonary,
        date,
      );
    },
    // getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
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

  React.useEffect(() => {
    table?.getAllColumns().find((column) => column.id === "tags")?.id &&
      fetchTags(domain).then((data) => {
        setTagNames(
          data?.map((tag: any) => ({
            id: tag.id,
            value: tagsDictonary[tag.name] || tag.name,
            label: tagsDictonary[tag.name] || tag.name,
            checked: false,
            icon: CheckCircle2,
          })),
        );
      });
  }, [domain]);

  React.useEffect(() => {
    return () => setSorting([]);
  }, [setSorting]);
  const initialPaginationState = {
    page: page - 1,
    pageSize: pageSize,
  };
  const onSelectDate = (range: any, type: any) => {
    type === "range" && setDate(range);
    console.log(
      range?.from?.toLocaleDateString() === range?.to?.toLocaleDateString(),
      range?.from,
      range?.to,
    );
    if (range?.from?.toLocaleDateString() === range?.to?.toLocaleDateString()) {
      toast({
        title: "Please Select Range date !",
        description: `to get forecast at selected date.`,
        variant: "default",
        duration: 2000,
      });
      getNewData(
        page,
        pageSize,
        sorting?.[0] ? sorting?.[0]?.id : "Item",
        (sorting?.[0]?.desc ? Order[1] : Order[0]) || Order[0],
        searchValue,
        selectedTags,
        filters,
        addReportTranslation,
        tagsDictonary,
        undefined,
      );
    } else {
      getNewData(
        page,
        pageSize,
        sorting?.[0] ? sorting?.[0]?.id : "Item",
        (sorting?.[0]?.desc ? Order[1] : Order[0]) || Order[0],
        searchValue,
        selectedTags,
        filters,
        addReportTranslation,
        tagsDictonary,
        range,
      );
    }
  };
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
          sorting?.[0] ? sorting?.[0].id : "Item",
          sorting?.[0] ? (sorting[0].desc ? Order[1] : Order[0]) : "ASC",
          value,
          selectedTags,
          filters,
          addReportTranslation,
          tagsDictonary,
          date,
        );
      }
      setLoading(false);
    }, 2000);

    setTimer(newTimer as unknown as number);
  };

  return (
    <>
      <div className="min-w-full space-y-4">
        <div className="flex w-full items-center rounded-lg">
          <div className="mr-2 flex items-center">
            <label
              htmlFor="search"
              className="relative ml-3 block text-gray-400 focus-within:text-gray-600"
            >
              {loading ? (
                <Loader
                  size={4}
                  className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2"
                  color={undefined}
                />
              ) : !searchValue ? (
                <SearchIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
              ) : searchValue.length ? (
                <Button
                  size="sm"
                  variant="outline"
                  style={{ zIndex: 7 }}
                  className="absolute right-1 top-1/2 ml-auto h-7 w-7 -translate-y-1/2 cursor-pointer  border-none p-0 text-gray-600 hover:text-gray-800"
                  onClick={() => applyFilter("")}
                >
                  <X className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                </Button>
              ) : null}
              <Input
                placeholder="Search..."
                value={searchValue as string}
                onChange={(e) => {
                  applyFilter(e.target.value);
                }}
                type="text"
                style={{ zIndex: 1 }}
                className="h-8 w-[150px] border-solid border-indigo-400/60 pr-8 lg:w-[200px]"
              />
            </label>
          </div>

          {table?.getAllColumns()?.find((column) => column.id === "tags")
            ?.id && (
            <div className="">
              {tagNames && table?.getColumn("tags") && (
                <div className="ml-9 flex w-full flex-row">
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
                        sorting?.[0] ? sorting?.[0].id : "Item",
                        sorting?.[0]
                          ? sorting[0].desc
                            ? Order[1]
                            : Order[0]
                          : "ASC",
                        searchValue,
                        tags,
                        filters,
                        addReportTranslation,
                        tagsDictonary,
                        date,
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
                            sorting?.[0] ? sorting?.[0].id : "Item",
                            sorting?.[0]
                              ? sorting[0].desc
                                ? Order[1]
                                : Order[0]
                              : "ASC",
                            searchValue,
                            next
                              .filter((type) => type.checked)
                              .map((type) => type.id),
                            filters,
                            addReportTranslation,
                            tagsDictonary,
                            date,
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

          {enableDateForecast ? (
            <div className="flex w-full flex-row flex-nowrap items-end justify-start">
              <CanlendarDateFilterRangePicker
                className="h-8 px-2 align-middle"
                date={date}
                translation={tableTranslation}
                placeholder={tableTranslation.Selectdaterange}
                fromYear={2019}
                toYear={new Date().getFullYear()}
                setDate={(range: DateRange | undefined) =>
                  onSelectDate(range, "range")
                }
                className2="h-8 w-[300px] lg:w-full lg:w-full lg:mw-auto"
              />
              {date?.from && date?.to ? (
                <Button
                  variant="ghost"
                  onClick={() => {
                    onSelectDate(undefined, "range");
                    // setLoading(false);
                  }}
                  className="h-8 px-2 lg:px-3"
                >
                  {tableTranslation.Reset}
                  <Cross2Icon className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                ""
              )}
            </div>
          ) : (
            ""
          )}
          {DelEmptyPrev && (
            <div className="my-7 flex w-full flex-nowrap items-center justify-end space-x-2 px-3">
              <Switch
                checked={isChecked}
                onChange={handleOnChange}
                // className='rounded-md border-2 border-gray-400'
                onCheckedChange={handleOnChange}
                id="emptyPrev"
              />
              <Label htmlFor="emptyPrev"> {tableTranslation.emptyPrev}</Label>
            </div>
          )}
          {loading ? (
            <Icons.spinner className="mr-2 h-10 w-10 animate-spin" />
          ) : (
            ""
          )}
          {columns?.length ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  className="ml-auto hidden h-8 lg:flex"
                >
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  {tableTranslation.View}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="h-[500px] w-[200px] overflow-auto">
                <DropdownMenuLabel>
                  {tableTranslation.Togglecolumns}
                </DropdownMenuLabel>
                {table
                  ?.getAllColumns()
                  .filter((column) => column.getCanHide())
                  .map((column) => {
                    return (
                      <DropdownMenuCheckboxItem
                        key={column.id}
                        className="capitalize"
                        checked={column.getIsVisible()}
                        onCheckedChange={(value) => {
                          column.toggleVisibility(value);
                        }}
                      >
                        {column.id.split(/(?=[A-Z][a-z])/).join(" ")}
                      </DropdownMenuCheckboxItem>
                    );
                  })}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            ""
          )}
        </div>

        <div className="rounded-md border">
          {loading ? (
            <EmptyPlaceholder>
              <EmptyPlaceholder.Icon name="info" />
              <EmptyPlaceholder.Title>
                {tableTranslation.pleaseWait}
              </EmptyPlaceholder.Title>
              <EmptyPlaceholder.Description>
                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
              </EmptyPlaceholder.Description>
            </EmptyPlaceholder>
          ) : (
            ""
          )}
          {!loading && data.length ? (
            <Table divClassName="max-h-screen h-[500px] overflow-y-scroll">
              <TableHeader className="sticky top-0 z-50 h-10 w-full rounded-t-md border-b-2 border-border bg-background">
                {table?.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header, index) => {
                      return (
                        <TableHead
                          key={header.id}
                          className={
                            index === 0
                              ? "sticky left-0 z-30 border-b-2 border-border bg-background"
                              : "z-10"
                          }
                        >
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
              {data?.length === 0 ? (
                <Loader
                  size={8}
                  color="fill-purple-600"
                  className="m-[25px] h-[500px] w-full items-center justify-center self-center"
                />
              ) : (
                <TableBody>
                  {table?.getRowModel().rows?.length ? (
                    table?.getRowModel().rows.map((row) => (
                      <TableRow
                        key={row.id}
                        data-state={row.getIsSelected() && "selected"}
                      >
                        {row.getVisibleCells().map((cell, index: number) => (
                          <TableCell
                            key={cell.id}
                            className={
                              index === 0
                                ? "sticky left-0 z-30 border-b-2 border-border bg-background"
                                : "z-10"
                            }
                          >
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
                        colSpan={columns?.length}
                        className="h-24 text-center"
                      >
                        {tableTranslation.Noresults}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              )}
            </Table>
          ) : (
            ""
          )}
          {!loading && !data?.length ? (
            <EmptyPlaceholder>
              <EmptyPlaceholder.Icon name="info" />
              <EmptyPlaceholder.Title>
                {tableTranslation.emptyData}
              </EmptyPlaceholder.Title>
              <EmptyPlaceholder.Description>
                {tableTranslation.checkFilters}
              </EmptyPlaceholder.Description>
            </EmptyPlaceholder>
          ) : (
            ""
          )}
        </div>
        {data?.length ? (
          <div className="flex items-center justify-between px-2 sm:justify-end">
            <div className="flex-1 text-sm text-muted-foreground ">
              {table?.getFilteredSelectedRowModel().rows?.length}{" "}
              {tableTranslation.of} {table?.getFilteredRowModel().rows?.length}{" "}
              {tableTranslation.row} {tableTranslation.selected}
            </div>
            <div className="flex items-center space-x-2">
              <p className="text-sm font-medium">
                {tableTranslation.Rowsperpage}
              </p>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => {
                  table.setPageSize(Number(value));
                  onPaginationModelChange({
                    page: 0,
                    pageSize: Number(value),
                  });
                }}
              >
                <SelectTrigger className="h-8 w-[70px]">
                  <SelectValue
                    placeholder={table.getState().pagination.pageSize}
                  />
                </SelectTrigger>
                <SelectContent side="top">
                  {pageSizeOptions.map((sizeItem) => (
                    <SelectItem key={sizeItem} value={`${sizeItem}`}>
                      {sizeItem}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex w-auto items-center justify-center px-5 text-sm font-medium">
              {tableTranslation.Page} {initialPaginationState.page + 1}{" "}
              {tableTranslation.of} {meta.pageCount || 1}
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => {
                  table.setPageIndex(0);
                  onPaginationModelChange({
                    ...initialPaginationState,
                    page: 0,
                  });
                }}
                disabled={!hasPreviousPage}
              >
                <span className="sr-only">Go to first page</span>
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => {
                  table.previousPage();
                  onPaginationModelChange({
                    ...initialPaginationState,
                    page: initialPaginationState.page - 1,
                  });
                }}
                disabled={!hasPreviousPage}
              >
                <span className="sr-only">Go to previous page</span>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => {
                  table.nextPage();
                  onPaginationModelChange({
                    ...initialPaginationState,
                    page: initialPaginationState.page + 1,
                  });
                }}
                disabled={!hasNextPage}
              >
                <span className="sr-only">Go to next page</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => {
                  table.setPageIndex(table.getPageCount() - 1);
                  onPaginationModelChange({
                    ...initialPaginationState,
                    page: meta.pageCount - 1,
                  });
                }}
                disabled={!hasNextPage}
              >
                <span className="sr-only">Go to last page</span>
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
}
