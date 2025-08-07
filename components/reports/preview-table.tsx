"use client";

import { CanlendarDateFilterRangePicker } from "@/components/canlendar-date-filter-range-picker";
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
import { Cross2Icon } from "@radix-ui/react-icons";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";
import { DateRange } from "react-day-picker";

interface PreviewTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[] | any;
  data: TData[];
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
    emptyPrev: string;
  };
  enableDateForecast: boolean;
  getNewForecastData: any;
  handleOnChange?: any;
  DelEmptyPrev?: boolean;
  isChecked?: any;

  [key: string]: any;
}

export function PreviewTable<TData, TValue>({
  columns,
  data,
  domain,
  getNewForecastData,
  // filteredColumnName = 'Supplier name',
  // pageSizeOptions,
  tableTranslation,
  DelEmptyPrev = true,
  enableDateForecast = false,
  handleOnChange,
  isChecked,
}: // page,
// pageCount,
// hasPreviousPage,
// hasNextPage,
// onPaginationModelChange,
PreviewTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [date, setDate] = React.useState<DateRange | any>({});
  // const [dates, setDates] = React.useState([]);
  const [filteredData, setFilteredData] = React.useState<TData | any>([]);

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    // getFacetedRowModel: getFacetedRowModel(),
    // getFacetedUniqueValues: getFacetedUniqueValues(),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  React.useEffect(() => {
    setFilteredData(data);
    return () => setSorting([]);
  }, [data, setSorting]);
  // const initialPaginationState = {
  //   page: page - 1,
  //   pageSize: pageSize,
  // };
  // const getDate = (inc) => {
  //   const d = new Date();
  //   d.setDate(d.getDate() + inc);
  //   d.setHours(0);
  //   d.setSeconds(0);
  //   d.setMinutes(d.getTimezoneOffset());
  //   return d.toLocaleDateString();
  // };
  const onSelectDate = (range: any, type: any) => {
    type === "range" && setDate(range);
    getNewForecastData(range, undefined);
    //  date.from && date.to && setDates(getDaysArray(new Date(date.from), new Date(date.to)));
    // setFilteredData(data.filter((item) =>
    //   getDaysArray(new Date(date.from), new Date(date.to)).includes(Object.keys(item))));
  };

  return (
    <>
      {table ? (
        <div className="min-h-[300px] min-w-full space-y-4">
          <div className="flex items-center rounded-lg py-4">
            {columns?.filter((item: any) => item?.accessorKey === "Descript")
              .length > 0 ? (
              <div className="flex flex-1 flex-row items-center space-x-2">
                <Input
                  placeholder={tableTranslation.SearchDescription}
                  value={
                    (table.getColumn("Descript")?.getFilterValue() as string) ??
                    ""
                  }
                  onChange={(event) =>
                    table
                      .getColumn("Descript")
                      ?.setFilterValue(event.target.value)
                  }
                  className="h-8 w-[150px] lg:w-[250px]"
                />
                <div className=" px-2 py-4">
                  <DataTableToolbar
                    tableTranslation={tableTranslation}
                    domain={domain}
                    table={table}
                  />
                </div>
                {enableDateForecast ? (
                  <div className="flex w-full flex-row flex-nowrap items-end justify-start">
                    <CanlendarDateFilterRangePicker
                      className="h-8 px-2 align-middle"
                      date={date}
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
                    {/*<CreateButton variant='outline'*/}
                    {/*              onClick={() => {*/}
                    {/*                date.from && date.to && setDates(getDaysArray(new Date(date.from), new Date(date.to)));*/}
                    {/*                setFilteredData(data.filter((item) => getDaysArray(new Date(date.from), new Date(date.to)).includes(item.date)));*/}
                    {/*              }}*/}
                    {/*              className='m-2 cursor-pointer outline-none'*/}
                    {/*              name='Get Forecast' />*/}
                  </div>
                ) : (
                  ""
                )}
              </div>
            ) : (
              ""
            )}
            {DelEmptyPrev && (
              <div className="my-7 flex w-fit flex-nowrap items-center justify-end space-x-2 px-3">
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

            {columns.length ? (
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
                          {column.id}
                        </DropdownMenuCheckboxItem>
                      );
                    })}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              ""
            )}
          </div>

          <div className="overflow-auto rounded-md border">
            <Table>
              <TableHeader>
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
                      className="h-[300px] text-center"
                    >
                      <p className="text-sm text-muted-foreground">
                        {tableTranslation.Noresults}
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between px-2">
            <div className="flex-1 text-sm text-muted-foreground">
              {table.getFilteredSelectedRowModel().rows.length}{" "}
              {tableTranslation.of} {table.getFilteredRowModel().rows.length}{" "}
              {tableTranslation.row} {tableTranslation.selected}.
            </div>
            <div className="flex items-center space-x-6 lg:space-x-8">
              <div className="flex items-center space-x-2">
                <p className="text-sm font-medium">
                  {tableTranslation.Rowsperpage}
                </p>
                <Select
                  value={`${table.getState().pagination.pageSize}`}
                  onValueChange={(value) => {
                    table.setPageSize(Number(value));
                  }}
                >
                  <SelectTrigger className="h-8 w-[70px]">
                    <SelectValue
                      placeholder={table.getState().pagination.pageSize}
                    />
                  </SelectTrigger>
                  <SelectContent side="top">
                    {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                      <SelectItem key={pageSize} value={`${pageSize}`}>
                        {pageSize}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                {tableTranslation.Page}{" "}
                {table.getState().pagination.pageIndex + 1}{" "}
                {tableTranslation.of} {table.getPageCount()}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  className="hidden h-8 w-8 p-0 lg:flex"
                  onClick={() => table.setPageIndex(0)}
                  disabled={!table.getCanPreviousPage()}
                >
                  <span className="sr-only">Go to first page</span>
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="h-8 w-8 p-0"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <span className="sr-only">Go to previous page</span>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="h-8 w-8 p-0"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  <span className="sr-only">Go to next page</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="hidden h-8 w-8 p-0 lg:flex"
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                  disabled={!table.getCanNextPage()}
                >
                  <span className="sr-only">Go to last page</span>
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[300px] min-w-full flex-row items-center justify-center space-y-4">
          <Loader size={8} color="fill-purple-600" className={undefined} />
        </div>
      )}
    </>
  );
}
