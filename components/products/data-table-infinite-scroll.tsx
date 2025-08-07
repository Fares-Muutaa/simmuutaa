"use client";

import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Icons } from "@/components/icons";
import Loader from "@/components/loader";
import { Button } from "@/components/ui/button";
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
import { Order } from "@/config/data-insights";
import { fetchPaginateProds, fetchTags } from "@/utils/api";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  Row,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { CheckCircle2 } from "lucide-react";
import * as React from "react";
import { useState } from "react";
import { useVirtual } from "react-virtual";
import { ApiResponse } from "@/types";
import { useRouter } from "next/navigation";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  domain: string;
  lang: string;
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
  };
  pageSizeOptions: number[];
  pageSize: number; // rowPerpage
  onPaginationModelChange: (model: object) => void;
  getNewData: any;
  setSelectedTags: any;
  selectedTags: number[] | any;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  page: number;
  meta: any;
  loading: boolean;
  setLoading: any;
  params: { lang: Locale; domain: string };
  // loading: boolean;
}

export function DataTableInfiniteScroll<TData, TValue>({
  params,
  columns,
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
  lang,
}: DataTableProps<TData, TValue>) {
  const rerender = React.useReducer(() => ({}), {})[1];
  //we need a reference to the scrolling element for logic down below
  const tableContainerRef = React.useRef<HTMLDivElement>(null);

  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [searchValue, setSearchValue] = useState("");
  const [timer, setTimer] = React.useState<number>(0);
  const [currentTag, setCurrentTag] = useState<any>(null);
  const [tagNames, setTagNames] = useState<any>(null);
  const [sorting, setSorting] = useState<SortingState>([]);
  const router = useRouter();

  //react-query has an useInfiniteQuery hook just for this situation!
  const { data, fetchNextPage, isFetching, isLoading } =
    useInfiniteQuery<ApiResponse>(
      ["table-data", sorting], //adding sorting state as key causes table to reset and fetch from new beginning upon sort
      async ({ pageParam = 0 }) => {
        const start = pageParam * pageSize;
        const { products: data, metaData: meta } = await fetchPaginateProds(
          params.domain,
          page,
          pageSize,
          false,
          "id",
          "ASC",
          "",
          selectedTags,
          lang,
          undefined,
          "",
          [],
          setLoading,
          undefined,
          router,
          false,
        );
        return { data, meta };
      },
      {
        getNextPageParam: (_lastGroup, groups) => groups.length,
        keepPreviousData: true,
        refetchOnWindowFocus: false,
      },
    );

  //we must flatten the array of arrays from the useInfiniteQuery hook
  const flatData = React.useMemo(
    () => data?.pages?.flatMap((page) => page?.data) ?? [],
    [data],
  );
  const totalDBRowCount = data?.pages?.[0]?.meta?.itemCount ?? 0;
  const totalFetched = flatData?.length;

  //called on scroll and possibly on mount to fetch more data as the user scrolls and reaches bottom of table
  const fetchMoreOnBottomReached = React.useCallback(
    (containerRefElement?: HTMLDivElement | null) => {
      if (containerRefElement) {
        const { scrollHeight, scrollTop, clientHeight } = containerRefElement;
        //once the user has scrolled within 300px of the bottom of the table, fetch more data if there is any
        if (
          scrollHeight - scrollTop - clientHeight < 300 &&
          !isFetching &&
          totalFetched < totalDBRowCount
        ) {
          fetchNextPage();
        }
      }
    },
    [fetchNextPage, isFetching, totalFetched, totalDBRowCount],
  );
  //a check on mount and after a fetch to see if the table is already scrolled to the bottom and immediately needs to fetch more data
  React.useEffect(() => {
    fetchMoreOnBottomReached(tableContainerRef.current);
  }, [fetchMoreOnBottomReached]);

  React.useEffect(() => {
    fetchTags(domain).then((Tags) => {
      setCurrentTag(Tags);
      setTagNames(
        Tags.map((tag: any) => ({
          id: tag.id,
          value: tag.name,
          label: tag.name,
          checked: false,
          icon: CheckCircle2,
        })),
      );
    });
  }, []);

  React.useEffect(() => {
    return () => setSorting([]);
  }, [setSorting]);

  const table = useReactTable({
    data: flatData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    // getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: (sort) => {
      // @ts-ignore
      const res = sort();
      setSorting(res);
      getNewData(
        page,
        pageSize,
        res?.[0] ? res[0].id : "id",
        (res?.[0].desc ? Order[1] : Order[0]) || Order[0],
        searchValue,
        selectedTags,
      );
    },
    // onColumnFiltersChange: setColumnFilters,
    // getFilteredRowModel: getFilteredRowModel(),
    // onColumnVisibilityChange: setColumnVisibility,
    // onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      // columnFilters,
      // columnVisibility,
      // rowSelection,
    },
    debugTable: true,
  });

  const { rows } = table.getRowModel();

  //Virtualizing is optional, but might be necessary if we are going to potentially have hundreds or thousands of rows
  const rowVirtualizer = useVirtual({
    parentRef: tableContainerRef,
    size: rows.length,
    overscan: 10,
  });
  const { virtualItems: virtualRows, totalSize } = rowVirtualizer;
  const paddingTop = virtualRows.length > 0 ? virtualRows?.[0]?.start || 0 : 0;
  const paddingBottom =
    virtualRows.length > 0
      ? totalSize - (virtualRows?.[virtualRows.length - 1]?.end || 0)
      : 0;

  const initialPaginationState = {
    page: page - 1,
    pageSize: pageSize,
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
          sorting?.[0] ? sorting?.[0].id : "id",
          sorting?.[0] ? (sorting[0].desc ? Order[1] : Order[0]) : "ASC",
          value,
          selectedTags,
        );
      }
      setLoading(false);
    }, 2000);

    setTimer(newTimer as unknown as number);
  };

  if (isLoading) {
    return <>Loading...</>;
  }
  return (
    <>
      {table ? (
        <div className="min-w-full space-y-4">
          <div
            className="h-[600px] overflow-auto rounded-md border"
            onScroll={(e) =>
              fetchMoreOnBottomReached(e.target as HTMLDivElement)
            }
            ref={tableContainerRef}
          >
            {flatData.length > 0 ? (
              <Table className="table-fixed">
                <TableHeader className="sticky top-0 m-0">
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
                {flatData?.length === 0 ? (
                  <Loader
                    size={8}
                    color="fill-purple-600"
                    className="m-[25px] h-[500px] w-full items-center justify-center self-center"
                  />
                ) : (
                  <TableBody>
                    {paddingTop > 0 && (
                      <TableRow>
                        <TableCell style={{ height: `${paddingTop}px` }} />
                      </TableRow>
                    )}
                    {virtualRows.length > 0 ? (
                      virtualRows.map((virtualRow) => {
                        const row = rows[virtualRow.index] as Row<any>;
                        return (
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
                        );
                      })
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
                    {paddingBottom > 0 && (
                      <TableRow>
                        <TableCell style={{ height: `${paddingBottom}px` }} />
                      </TableRow>
                    )}
                  </TableBody>
                )}
              </Table>
            ) : loading ? (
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
              <EmptyPlaceholder>
                <EmptyPlaceholder.Icon name="info" />
                <EmptyPlaceholder.Title>
                  {tableTranslation.emptyData}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  {tableTranslation.checkFilters}
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            )}
          </div>
          {flatData?.length ? (
            <div className="flex items-center justify-between px-2 sm:justify-end">
              <div className="flex-1 text-sm text-muted-foreground ">
                Fetched {flatData.length} of {totalDBRowCount} Rows.
              </div>
              {/*<div className='flex-1 text-sm text-muted-foreground '>*/}
              {/*  {table?.getFilteredSelectedRowModel().rows?.length} {tableTranslation.of}{' '}*/}
              {/*  {table?.getFilteredRowModel().rows?.length} {tableTranslation.row} {tableTranslation.selected}*/}
              {/*</div>*/}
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
              {/*<div className='flex w-auto items-center justify-center px-5 text-sm font-medium'>*/}
              {/*  {tableTranslation.Page} {initialPaginationState.page + 1} {tableTranslation.of} {meta.pageCount || 1}*/}
              {/*</div>*/}
              <div className="flex items-center space-x-2">
                {/*<Button*/}
                {/*  variant='outline'*/}
                {/*  className='hidden h-8 w-8 p-0 lg:flex'*/}
                {/*  onClick={() => {*/}
                {/*    table.setPageIndex(0);*/}
                {/*    onPaginationModelChange({*/}
                {/*      ...initialPaginationState,*/}
                {/*      page: 0,*/}
                {/*    });*/}
                {/*  }}*/}
                {/*  disabled={!hasPreviousPage}*/}
                {/*>*/}
                {/*  <span className='sr-only'>Go to first page</span>*/}
                {/*  <ChevronsLeft className='h-4 w-4' />*/}
                {/*</Button>*/}
                {/*<Button*/}
                {/*  variant='outline'*/}
                {/*  className='h-8 w-8 p-0'*/}
                {/*  onClick={() => {*/}
                {/*    table.previousPage();*/}
                {/*    onPaginationModelChange({*/}
                {/*      ...initialPaginationState,*/}
                {/*      page: initialPaginationState.page - 1,*/}
                {/*    });*/}
                {/*  }}*/}
                {/*  disabled={!hasPreviousPage}*/}
                {/*  //table.getCanPreviousPage()*/}
                {/*>*/}
                {/*  <span className='sr-only'>Go to previous page</span>*/}
                {/*  <ChevronLeft className='h-4 w-4' />*/}
                {/*</Button>*/}
                {/*<Button*/}
                {/*  variant='outline'*/}
                {/*  className='h-8 w-8 p-0'*/}
                {/*  onClick={() => {*/}
                {/*    table.nextPage();*/}
                {/*    onPaginationModelChange({*/}
                {/*      ...initialPaginationState,*/}
                {/*      page: initialPaginationState.page + 1,*/}
                {/*    });*/}
                {/*  }}*/}
                {/*  disabled={!hasNextPage}*/}
                {/*>*/}
                {/*  <span className='sr-only'>Go to next page</span>*/}
                {/*  <ChevronRight className='h-4 w-4' />*/}
                {/*</Button>*/}
                {/*<Button*/}
                {/*  variant='outline'*/}
                {/*  className='hidden h-8 w-8 p-0 lg:flex'*/}
                {/*  onClick={() => {*/}
                {/*    table.setPageIndex(table.getPageCount() - 1);*/}
                {/*    onPaginationModelChange({*/}
                {/*      ...initialPaginationState,*/}
                {/*      page: meta.pageCount - 1,*/}
                {/*    });*/}
                {/*  }}*/}
                {/*  disabled={!hasNextPage}*/}
                {/*  //table.getCanNextPage()*/}
                {/*>*/}
                {/*  <span className='sr-only'>Go to last page</span>*/}
                {/*  <ChevronsRight className='h-4 w-4' />*/}
                {/*</Button>*/}
                <Button
                  variant="outline"
                  className="hidden h-full w-full lg:flex"
                  onClick={() => rerender()}
                  // disabled={!hasNextPage}
                  //table.getCanNextPage()
                >
                  <span className="sr-only">rerender</span>
                  Rerender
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
