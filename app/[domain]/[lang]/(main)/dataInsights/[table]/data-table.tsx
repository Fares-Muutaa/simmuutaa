"use client";

import { CalendarDatePicker } from "@/components/calendar-date-picker";
import { CanlendarDateFilterRangePicker } from "@/components/canlendar-date-filter-range-picker";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Icons } from "@/components/icons";
import Loader from "@/components/loader";
import { Button } from "@/components/ui/button";
import { DataTableToolbar } from "@/components/ui/data-table-toolbar";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Operator, Order } from "@/config/data-insights";
import { cn } from "@/lib/utils";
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
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SearchIcon,
  SlidersHorizontal,
  X,
} from "lucide-react";
import * as React from "react";
import { ActiveModifiers, DateRange } from "react-day-picker";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  domain: string;
  tableTranslation: {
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
    checkFilters: string;
    pleaseWait: string;
    emptyData: string;
  };
  pageSizeOptions: number[];
  pageSize: number; // rowPerpage
  onPaginationModelChange: any;
  rowCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  tableName: string;
  page: number;
  pageCount: number;
  searchData: any;
  loading: boolean;

  [key: string]: any;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  domain,
  pageSizeOptions,
  pageSize,
  page,
  pageCount,
  hasPreviousPage,
  searchData,
  hasNextPage,
  onPaginationModelChange,
  tableName,
  values,
  setValues,
  selectedFilters,
  loading,
  setSelectedFilters,
  loaders,
  setLoaders,
  tableTranslation,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "id", desc: false },
  ]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [timer, setTimer] = React.useState<number>(0);
  const [date, setDate] = React.useState<DateRange | undefined>(undefined);
  const [date2, setDate2] = React.useState<Date | undefined>(undefined);
  const table = useReactTable({
    //todo: infinite scroll testing
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: (sort) => {
      //TODO: check and fix this
      // @ts-ignore
      const res = sort();
      setSorting(res);
      handleChange("sort", res[0]);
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
    return () => setSorting([]);
  }, [tableName, setSorting]);

  const initialPaginationState = {
    page: page - 1,
    pageSize: pageSize,
  };
  const handleChange = (name: string, value: any) => {
    setValues({
      ...values,
      ...((name === "date" || name === "entryDate") && value instanceof Object
        ? {
            dateStart: value?.from,
            dateEnd: value?.to,
          }
        : (name === "date" || name === "entryDate") && value instanceof Date
          ? {
              dateStart: value,
              dateEnd: undefined,
            }
          : name === "sort"
            ? {
                order: value?.desc ? Order[1] : Order[0],
                orderKey: value?.id,
              }
            : {
                [name]: value,
                ...(sorting.length && {
                  order: sorting[0].desc ? Order[1] : Order[0],
                  orderKey: sorting[0]?.id,
                }),
              }),
    });
    let obj = selectedFilters.filter((item: any) => item.name === name)?.[0];

    if (
      (name === "date" || name === "entryDate") &&
      obj !== undefined &&
      Object.values(obj).length > 0
    ) {
      if (value instanceof Date) {
        obj.value = value;
        obj.value2 = undefined;
      } else if (value instanceof Object) {
        obj.value = value?.from;
        obj.value2 = value?.to;
      }
      setSelectedFilters([...selectedFilters]);
    } else if (name === "sort") {
      let obj3 = selectedFilters.filter(
        (item: any) => item.tableName === tableName && item.name === "search",
      )[0];
      obj3.sort["id"] = value?.id;
      obj3.sort["desc"] = value?.desc;
      setSelectedFilters([...selectedFilters]);
    } else if (name === "entryDate_Operator" || name === "date_Operator") {
      let obj2 = selectedFilters.filter(
        (item: any) =>
          item.tableName === tableName && item.name === name.split("_")[0],
      )[0];
      obj2?.operator.map((operator: any) => {
        if (operator.value === value) {
          operator.selected = true;
        } else {
          operator.selected = false;
        }
      });
      // if (value === "BETWEEN") {
      //   obj2.value = date?.to;
      //   obj2.value2 = date?.from;
      // } else {
      //   obj2.value = date2;
      //   obj2.value2 = undefined;
      // }
      obj2.value = undefined;
      obj2.value2 = undefined;
      const idx = selectedFilters.findIndex(
        (item: any) => item.name === obj2.name && item.tableName === tableName,
      );
      idx !== -1 && selectedFilters[idx] === obj2;
      setSelectedFilters([...selectedFilters]);
    } else {
      obj.value = value;
      setSelectedFilters([...selectedFilters]);
    }

    clearTimeout(timer);
    setLoaders({
      ...loaders,
      ...(name === "date" || name === "entryDate"
        ? {
            dateStart: true,
            dateEnd: true,
          }
        : name === "sort"
          ? {
              order: true,
              orderKey: true,
            }
          : { [name]: true }),
    });
    const newTimer = setTimeout(
      () => {
        if (Object.values(values).length || name === "sort") {
          onPaginationModelChange({
            ...initialPaginationState,
            page: 0,
          });
          // values.hasOwnProperty(name) || name ==='sort' &&
          searchData(selectedFilters, {
            ...values,
            ...(name === "date"
              ? {
                  dateStart: value?.from?.toISOString(),
                  dateEnd: value?.to?.toISOString(),
                }
              : name === "sort"
                ? {
                    order: value?.desc ? Order[1] : Order[0],
                    orderKey: value?.id,
                  }
                : {
                    [name]: value,
                    ...(sorting.length && {
                      order: sorting[0].desc ? Order[1] : Order[0],
                      orderKey: sorting[0]?.id,
                    }),
                  }),
          });
        }
        setLoaders({
          ...loaders,
          ...(name === "date"
            ? {
                dateStart: false,
                dateEnd: false,
              }
            : name === "sort"
              ? {
                  order: false,
                  orderKey: false,
                }
              : { [name]: false }),
        });
      },
      selectedFilters.filter((item: any) => item.name === name).length > 0
        ? 3000
        : 200,
    );
    setTimer(newTimer as unknown as number);
  };

  const onSelectDate = (range: any, type: any, name: any) => {
    type === "range" ? setDate(range) : type === "single" && setDate2(range);
    handleChange(name, range);
  };

  return (
    <>
      {table ? (
        <div className="min-w-full space-y-4">
          <div className="flex items-center overflow-auto rounded-lg py-4">
            <div className="flex w-full items-center justify-between rounded-lg">
              <div className="flex w-fit flex-row flex-nowrap justify-start">
                {selectedFilters.map((filter: any) => {
                  return (
                    (table
                      ?.getAllColumns()
                      .find(
                        (column) =>
                          column.id.toLocaleLowerCase() ===
                            filter.name.toLocaleLowerCase() ||
                          column.id.toLocaleLowerCase() ===
                            "message".toLocaleLowerCase(),
                      )?.id ||
                      filter.name === "search") && (
                      <div key={filter.name} className="mr-2 flex items-center">
                        <label
                          key={filter.name}
                          htmlFor={filter.name}
                          className="relative ml-3 block text-gray-400 focus-within:text-gray-600"
                        >
                          {loaders[filter.name] ? (
                            <Loader
                              size={4}
                              className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2"
                              color={undefined}
                            />
                          ) : filter.name === "search" && !filter.value ? (
                            <SearchIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                          ) : filter.value && filter.value.length ? (
                            <Button
                              size="sm"
                              variant="outline"
                              style={{ zIndex: 7 }}
                              className="absolute right-1 top-1/2 ml-auto h-7 w-7 -translate-y-1/2 cursor-pointer  border-none p-0 text-gray-600 hover:text-gray-800"
                              onClick={() => handleChange(filter.name, "")}
                            >
                              <X className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
                            </Button>
                          ) : null}
                          {filter.operator.filter(
                            (operator: any) => operator.selected === true,
                          )[0].value === "BETWEEN" &&
                          filter.hasOwnProperty("value2") ? (
                            <div className=" flex w-full items-center rounded-lg">
                              <CanlendarDateFilterRangePicker
                                translation={tableTranslation}
                                placeholder={tableTranslation.Selectdaterange}
                                className="h-8 px-3"
                                date={
                                  filter.value || filter.value2
                                    ? { from: filter.value, to: filter.value2 }
                                    : undefined
                                }
                                captionLayout="dropdown-buttons"
                                fromYear={2015}
                                toYear={new Date().getFullYear()}
                                setDate={(
                                  range: DateRange | undefined,
                                  selectedDay: Date,
                                  activeModifiers: ActiveModifiers,
                                  e: any,
                                ) => onSelectDate(range, "range", filter.name)}
                                className2="h-8 w-[100px] lg:w-[180px] lg:w-[180px] lg:mw-auto"
                              />
                            </div>
                          ) : filter.name === "date" ||
                            filter.name === "entryDate" ? (
                            <CalendarDatePicker
                              name={tableTranslation.Pickadate}
                              date={filter.value || undefined}
                              setDate={(
                                range: DateRange | undefined,
                                selectedDay: Date,
                                activeModifiers: ActiveModifiers,
                                e: any,
                              ) => onSelectDate(range, "single", filter.name)}
                              // captionLayout="dropdown"
                              fromYear={2015}
                              toYear={new Date().getFullYear()}
                            />
                          ) : (
                            <Input
                              placeholder={
                                filter.name === "search"
                                  ? `${tableTranslation.SearchDescription}...`
                                  : `${filter.label}...`
                              }
                              value={filter.value as string}
                              onChange={(e) =>
                                handleChange(filter.name, e.target.value)
                              }
                              type={filter.type}
                              pattern={filter.pattern}
                              style={{ zIndex: 1 }}
                              className={cn(
                                "h-8 w-[150px] pr-8 lg:w-[150px]",
                                filter.name === "search" &&
                                  "border-solid border-indigo-400/60 lg:w-[200px]",
                                filter.name === "id" &&
                                  "w-[80px] border-solid border-indigo-200 lg:w-[100px]",
                              )}
                            />
                          )}
                        </label>
                        {(filter.name === "date" ||
                          filter.name === "entryDate") &&
                          table
                            .getAllColumns()
                            .find(
                              (column) =>
                                column.id === "date" ||
                                column.id === "entryDate" ||
                                column.id.toLocaleLowerCase() ===
                                  "message".toLocaleLowerCase(),
                            )?.id && (
                            <Select
                              value={
                                filter.operator.filter(
                                  (operator: any) => operator.selected === true,
                                )[0].value
                              }
                              onValueChange={(value: string) => {
                                handleChange(
                                  filter.name + "_Operator",
                                  value as string,
                                );
                              }}
                            >
                              <SelectTrigger className=" ml-3 h-auto w-[100px] lg:w-[200px]">
                                <SelectValue
                                  placeholder="Operator"
                                  defaultValue={
                                    Operator.filter((item) => item.selected)[0]
                                      .value
                                  }
                                />
                              </SelectTrigger>
                              {(loaders["dateOperator"] ||
                                loaders["dateStart"] ||
                                loaders["dateEnd"]) && (
                                <Loader
                                  size={5}
                                  className="pointer-events-none absolute right-[210px] top-[210px] h-4 w-4 -translate-y-1/2"
                                  color={undefined}
                                />
                              )}
                              <SelectContent>
                                <SelectGroup>
                                  <SelectLabel>
                                    {tableTranslation.DateOperator}
                                  </SelectLabel>
                                  {filter.operator.map(
                                    (operator: any, idx: any) => (
                                      <SelectItem
                                        key={idx}
                                        value={operator.value}
                                      >
                                        {operator.label}
                                      </SelectItem>
                                    ),
                                  )}
                                </SelectGroup>
                              </SelectContent>
                            </Select>
                          )}
                      </div>
                    )
                  );
                })}

                {table.getAllColumns().find((column) => column.id === "tags")
                  ?.id && (
                  <div className=" px-2 py-4">
                    <DataTableToolbar
                      domain={domain}
                      // title={tableTranslation.Tags}
                      // reset={tableTranslation.Reset}
                      table={table}
                      tableTranslation={tableTranslation}
                    />
                  </div>
                )}
              </div>

              <div className="flex w-fit flex-nowrap items-center justify-end space-x-2 px-3">
                {loading ? (
                  <Icons.spinner className="mr-2 h-6 w-6 animate-spin" />
                ) : (
                  ""
                )}
                {table?.getAllColumns()?.length ? (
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
                              {tableName === "All_Items" ||
                              tableName === "Parex" ||
                              tableName === "Forecast" ||
                              tableName === "Product" ||
                              tableName.includes("Supplier")
                                ? column.id.split("_").join(" ")
                                : column.id.split(/(?=[A-Z][a-z])/).join(" ")}
                            </DropdownMenuCheckboxItem>
                          );
                        })}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>

          <div className="rounded-md border">
            {!loading && columns?.length !== 0 && data?.length !== 0 ? (
              <Table divClassName="max-h-screen h-[500px] overflow-y-scroll">
                <TableHeader className="border-border bg-background sticky top-0 h-10 w-full rounded-t-md border-b-2">
                  {table?.getHeaderGroups().map((headerGroup) => (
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
                {data?.length === 0 ? (
                  <Loader
                    size={8}
                    color="fill-purple-600"
                    className={undefined}
                  />
                ) : (
                  <TableBody>
                    {table?.getRowModel().rows?.length ? (
                      table?.getRowModel().rows.map((row) => (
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
            ) : loading && columns?.length === 0 && data?.length === 0 ? (
              <EmptyPlaceholder>
                <EmptyPlaceholder.Icon name="info" />
                <EmptyPlaceholder.Title>
                  {tableTranslation.pleaseWait}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            ) : !loading && columns?.length === 0 && data?.length === 0 ? (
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
          {data.length ? (
            <div className="flex items-center justify-between overflow-auto px-2 sm:justify-end">
              <div className="text-muted-foreground flex-1 text-sm ">
                {table?.getFilteredSelectedRowModel().rows?.length}{" "}
                {tableTranslation.of}{" "}
                {table?.getFilteredRowModel().rows?.length}{" "}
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
                    {pageSizeOptions.map((pageSize) => (
                      <SelectItem key={pageSize} value={`${pageSize}`}>
                        {pageSize}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex w-auto items-center justify-center px-5 text-sm font-medium">
                {tableTranslation.Page} {initialPaginationState.page + 1}{" "}
                {tableTranslation.of} {pageCount}
                {/*table.getPageCount()*/}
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
                  //table.getCanPreviousPage()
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
                  //table.getCanPreviousPage()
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
                  //table.getCanNextPage()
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
                      page: pageCount - 1,
                    });
                  }}
                  disabled={!hasNextPage}
                  //table.getCanNextPage()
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
      ) : (
        <div className="flex h-full flex-col items-center justify-center">
          <Loader size={8} color="fill-purple-600" className={undefined} />
        </div>
      )}
    </>
  );
}
