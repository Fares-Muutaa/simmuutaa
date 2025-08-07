"use client";

import { CanlendarDateFilterRangePicker } from "@/components/canlendar-date-filter-range-picker";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Button } from "@/components/ui/button";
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
  SelectItem,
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
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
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
import { ActiveModifiers, DateRange } from "react-day-picker";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  filteredData: TData[] | any;
  dictonary: {
    Page: string;
    Forecast: string;
    Rowsperpage: string;
    of: string;
    View: string;
    Togglecolumns: string;
    emptyData: string;
    checkFilters: string;
  };
}

export function DataTableSurgerySchedule<TData, TValue>({
  columns,
  filteredData,
  dictonary,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [date, setDate] = React.useState<DateRange | any>({});
  const [data, setData] = React.useState<any>(filteredData);
  const getNewForecastData = (range: DateRange | any) => {
    if (
      range !== undefined &&
      range.from !== undefined &&
      range.to !== undefined
    ) {
      const filteredData = data.filter(
        (item: { date: string | number | Date }) => {
          const itemDate = new Date(item.date);
          return (
            itemDate >= new Date(range.from) && itemDate <= new Date(range.to)
          );
        },
      );
      setData(filteredData);
    }
  };
  // React.useEffect(() => {
  //     console.log('toto')
  //     // setData(newData)
  //     // setData(data);
  // }, [data]);
  const table = useReactTable({
    data,
    columns,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });
  const onSelectDate = (range: any, type: any) => {
    type === "range" && setDate(range);
    range.from && range.to && getNewForecastData(range);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center rounded-lg px-1">
        <Input
          placeholder="Filter Surgery ..."
          value={table.getColumn("Surgery")?.getFilterValue() as string}
          onChange={(event) =>
            table.getColumn("Surgery")?.setFilterValue(event.target.value)
          }
          className="mr-7  h-8 w-[150px] lg:w-[250px]"
        />
        <Input
          placeholder="Filter Surgeon"
          value={table.getColumn("Surgeon")?.getFilterValue() as string}
          onChange={(event) =>
            table.getColumn("Surgeon")?.setFilterValue(event.target.value)
          }
          className="  mr-7 h-8 w-[150px] lg:w-[250px]"
        />
        <div className="flex flex-row items-center justify-center">
          <CanlendarDateFilterRangePicker
            className="h-8 px-2 align-middle"
            date={date}
            placeholder="Range appointment Date"
            fromYear={2019}
            toYear={new Date().getFullYear()}
            setDate={(
              range: DateRange | undefined,
              selectedDay: Date,
              activeModifiers: ActiveModifiers,
              e: any,
            ) => onSelectDate(range, "range")}
            className2="h-8 w-[300px] lg:w-full lg:w-full lg:mw-auto"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size="sm"
              variant="outline"
              className="ml-auto mt-4 hidden h-8  lg:flex"
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              {dictonary.View}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[150px]">
            <DropdownMenuLabel>{dictonary.Togglecolumns} </DropdownMenuLabel>
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(value)}
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="overflow-auto rounded-md border">
        {data.length ? (
          <Table>
            <TableHeader>
              {table.getHeaderGroups()?.map((headerGroup) => (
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
                    {/* <Link
                                          href={`/tasks/${row.original.INV_ITEM_ID}`}
                                          className=
                                               "bg-gray-100 text-gray-900
                                             flex px-4 py-2 text-sm"
                                        >

                                          <span>History and forcast</span>
                                        </Link> */}
                    {row
                      .getVisibleCells()
                      ?.map((cell) => (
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
        ) : (
          <EmptyPlaceholder>
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {dictonary.emptyData}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              {dictonary.checkFilters}
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        )}
      </div>

      {data.length ? (
        <div className="flex items-center justify-between px-2 sm:justify-end ">
          <div className="flex-1 text-sm text-muted-foreground ">
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </div>
          <div className="flex items-center space-x-2">
            <p className="text-sm font-medium">{dictonary.Rowsperpage} </p>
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
                {[10, 20, 30, 40, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex w-[100px] items-center justify-center text-sm font-medium">
            Page {table.getState().pagination.pageIndex + 1} {dictonary.of}{" "}
            {table.getPageCount()}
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
      ) : (
        ""
      )}
    </div>
  );
}
