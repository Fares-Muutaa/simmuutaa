"use client";
import React, { useMemo, useEffect, useState } from "react";
import { useTable, usePagination } from "react-table";
import axios from "axios";
import { columns as columnData } from "./columns";
import { format } from "date-fns"; // Ajoutez cette ligne
import moment from "moment-timezone";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { LoaderIcon } from "lucide-react";
import axiosInstance from "@/utils/fetchwithaxios";
export function DataTable(subdomain) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageCount, setPageCount] = useState(0); // Définir pageCount ici
  const fetchData = async ({ pageSize, pageIndex }) => {
    setLoading(true);
    console.log("sub", subdomain.subdomain);
    const response = await axiosInstance.get(
      `${process.env.NEXT_PUBLIC_API_URL}/data-management/data-logs?page=${pageIndex + 1}&take=${pageSize}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(subdomain && { "x-tenant-id": subdomain.subdomain }),
        },
      },
    );
    let readableDuration;
    const formattedData = response.data.items.map((item) => {
      const durationMoment = moment.duration(item.executionTime, "seconds");
      console.log(item.executionTime);
      const days = durationMoment.days();
      const hours = durationMoment.hours();
      const minutes = durationMoment.minutes();
      const seconds = durationMoment.seconds(); // Inclure les secondes

      let parts = [];

      if (days > 0) parts.push(days + " jour" + (days > 1 ? "s" : ""));
      if (hours > 0) parts.push(hours + " heure" + (hours > 1 ? "s" : ""));
      if (minutes > 0)
        parts.push(minutes + " minute" + (minutes > 1 ? "s" : ""));
      if (seconds > 0)
        parts.push(seconds + " seconde" + (seconds > 1 ? "s" : "")); // Ajouter la logique pour les secondes

      readableDuration = parts.length > 0 ? parts.join(" et ") : "-";
      return {
        ...item,
        date: format(new Date(item.date), "MMMM dd, yyyy 'at' HH:mm:ss"),
        executionTime: readableDuration,
      };
    });

    setData(formattedData);
    setPageCount(Math.ceil(response.data.totalItems / pageSize)); // Mettre à jour pageCount ici
    setLoading(false);
  };

  const columns = useMemo(() => columnData, []);
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    canPreviousPage,
    canNextPage,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize },
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0 },
      manualPagination: true,
      pageCount, // Utiliser pageCount ici
    },
    usePagination,
  );
  useEffect(() => {
    fetchData({ pageIndex, pageSize });
  }, [pageIndex, pageSize]);

  // Render the UI for your table
  if (loading) {
    return (
      <div className="flex items-center space-x-2">
        <LoaderIcon className="h-5 w-5 animate-spin" />
        <span className="text-sm font-medium">Loading</span>
      </div>
    ); // Ou tout autre indicateur de chargement que vous souhaitez afficher
  }
  return (
    <>
      <div className="rounded-md border">
        <Table {...getTableProps()}>
          <TableHeader>
            {headerGroups.map((headerGroup, index) => (
              <TableRow key={index} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <TableHead key={column.id} {...column.getHeaderProps()}>
                    {column.render("header")}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody {...getTableBodyProps()}>
            {page.map((row, rowIndex) => {
              prepareRow(row);
              return (
                <TableRow key={rowIndex} {...row.getRowProps()}>
                  {row.cells.map((cell) => {
                    return (
                      <TableCell key={cell.column.id} {...cell.getCellProps()}>
                        {cell.render("Cell")}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="mt-2 flex items-center justify-end space-x-6 lg:space-x-8">
        <div className="flex items-center space-x-2">
          <span className="flex items-center">
            <p className="mr-2 text-sm font-medium">Go to page</p>
            <Input
              type="number"
              defaultValue={pageIndex + 1}
              onChange={(e) => {
                const page = e.target.value ? Number(e.target.value) - 1 : 0;
                gotoPage(page);
              }}
              style={{ width: "100px" }}
            />
          </span>
          <p className="text-sm font-medium">Rows per page</p>

          <Select
            value={pageSize}
            onValueChange={(value) => {
              setPageSize(Number(value));
            }}
          >
            <SelectTrigger className="h-8 w-[70px]">{pageSize}</SelectTrigger>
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
          Page {pageIndex + 1} of {pageCount}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => gotoPage(0)}
            disabled={!canPreviousPage}
          >
            <span className="sr-only">Go to first page</span>
            <DoubleArrowLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => previousPage()}
            disabled={!canPreviousPage}
          >
            <span className="sr-only">Go to previous page</span>
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => nextPage()}
            disabled={!canNextPage}
          >
            <span className="sr-only">Go to next page</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => gotoPage(pageCount - 1)}
            disabled={!canNextPage}
          >
            <span className="sr-only">Go to last page</span>
            <DoubleArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
