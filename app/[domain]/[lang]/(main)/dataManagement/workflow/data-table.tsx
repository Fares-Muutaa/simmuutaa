"use client";
import React, { useMemo, useEffect, useState } from "react";
import { useTable, usePagination } from "react-table";
import axios from "axios";
import { columns as columnData } from "./columns";
import { format } from "date-fns"; // Ajoutez cette ligne
import { useToast } from "@/components/ui/use-toast";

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
  FileIcon,
} from "@radix-ui/react-icons";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import axiosInstance from "@/utils/fetchwithaxios";
export function DataTable({ DictonaryColumn, params }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageCount, setPageCount] = useState(0); // Définir pageCount ici
  const [codesNameDesc, setCodesNameDesc] = useState([]);

  const [isLoading, setIsLoading] = useState(true); // Ajout de l'indicateur de chargement

  console.log("params", params);

  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";

  console.log("subdomain", subdomain);

  const lang = params.lang;

  useEffect(() => {
    const fetchModulesData = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/data-management/allNamesAndDescription`,
          {
            headers: {
              "Content-Type": "application/json",
              ...(subdomain && { "x-tenant-id": subdomain }),
            },
          },
        );
        const codesNameDesc = await response.json();
        setCodesNameDesc(codesNameDesc);
      } catch (error) {
        console.error("Failed to fetch data:", error);

        // Gérer l'erreur comme vous le souhaitez
      }
    };

    fetchModulesData();
  }, []); // Les crochets vides indiquent que cet effet ne dépend d'aucune variable et ne s'exécute qu'au montage du composant

  console.log(codesNameDesc);

  const fetchData = async ({ pageSize, pageIndex }) => {
    try {
      console.log("subdomainWfl", subdomain);
      const response = await axiosInstance.get(
        `${process.env.NEXT_PUBLIC_API_URL}/data-management/workflow-logs?page=${pageIndex + 1}&take=${pageSize}`,
        {
          headers: {
            "Content-Type": "application/json",
            ...(subdomain && { "x-tenant-id": subdomain }),
          },
        },
      );
      const formattedData = response.data.items.map((item) => {
        // Trouver l'objet correspondant dans codesNameDesc par le code
        const matchingCodeObj = codesNameDesc.find(
          (codeObj) => codeObj.code === item.code,
        );
        if (matchingCodeObj == undefined) {
          setIsLoading(true);
        } else {
          setIsLoading(false);
        }

        // Utiliser le 'name' de l'objet trouvé, ou une valeur par défaut si aucun objet correspondant n'est trouvé
        const workflowName = matchingCodeObj ? matchingCodeObj.name : "";
        const description = matchingCodeObj ? matchingCodeObj.description : "";
        console.log(workflowName);
        return {
          ...item,
          date: item.date
            ? format(new Date(item.date), "MMMM dd, yyyy 'at' HH:mm:ss")
            : "No Name Found",
          workflowName, // Utiliser le nom trouvé
          description,
        };
      });

      setData(formattedData);
      setPageCount(Math.ceil(response.data.totalItems / pageSize));
    } catch {
      console.log("error fetching data");
    }
  };
  useEffect(() => {
    // Assurez-vous que fetchData ne soit appelé que si codesNameDesc n'est pas vide
    if (codesNameDesc.length > 0) {
      fetchData({ pageSize: 10, pageIndex: 1 });
    }
  }, [codesNameDesc]); // Dépendance à codesNameDesc
  console.log("lang", lang);
  const { toast } = useToast();
  const columns = useMemo(() => columnData(DictonaryColumn), []);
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
  function handleHistoryAndForecastClick(itemId) {
    alert(`ID: ${itemId}`);
  }

  const deleteWorkflowAndRefresh = async (id) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/data-management/workflow-logs/${id}`,
        {
          method: "DELETE",
        },
      );
      if (response.ok) {
        console.log("Workflow supprimé avec succès");
        // Rafraîchir les données pour refléter la suppression
        fetchData({ pageIndex, pageSize });
        toast({
          title: "Workflow Deleted !",
          description: "The workflow has been deleted.",
          // status: "success",

          style: {
            backgroundColor: "green", // Change this to the desired color
            color: "white", // Text color
          },
          duration: 5000,
        });
      } else {
        console.error("Échec de la suppression du workflow");
        toast({
          title: "Workflow Not Deleted !",
          description: "Error Deletion.",
          // status: "success",

          style: {
            backgroundColor: "red", // Change this to the desired color
            color: "white", // Text color
          },
          duration: 5000,
        });
      }
    } catch (error) {
      console.error("Erreur lors de la suppression du workflow:", error);
      toast({
        title: "Workflow Not Deleted !",
        description: "Error Deletion.",
        // status: "success",

        style: {
          backgroundColor: "red", // Change this to the desired color
          color: "white", // Text color
        },
        duration: 5000,
      });
    }
  };
  // Render the UI for your table
  if (isLoading) {
    return (
      <div className="flex items-center space-x-2">
        <LoaderIcon className="h-5 w-5 animate-spin" />
        <span className="text-sm font-medium">{DictonaryColumn.Loading}</span>
      </div>
    ); // Ou tout autre indicateur de chargement que vous souhaitez afficher
  }
  return (
    <>
      <div className="rounded-md border">
        <Table {...getTableProps()}>
          <TableHeader>
            {headerGroups.map((headerGroup) => (
              <TableRow
                {...headerGroup.getHeaderGroupProps()}
                key={headerGroup.id}
              >
                {headerGroup.headers.map((column) => {
                  return (
                    <TableHead {...column.getHeaderProps()} key={column.id}>
                      {column.render("header")}
                    </TableHead>
                  );
                })}
                <TableHead key={headerGroup.id}>Actions</TableHead>
              </TableRow>
            ))}
          </TableHeader>
          <TableBody {...getTableBodyProps()}>
            {page.map((row) => {
              prepareRow(row);
              return (
                <TableRow key={row.id}>
                  {row.cells.map((cell) => {
                    // Vérifier si la colonne actuelle est 'status'
                    if (cell.column.id === "status") {
                      // Appliquer le Badge pour la colonne 'status'
                      return (
                        <TableCell {...cell.getCellProps()} key={cell.id}>
                          <Link
                            href={`/${lang}/dataManagement/workflow/${row.original.id}`}
                          >
                            <Badge variant="outline">
                              {cell.render("Cell")}
                            </Badge>
                          </Link>
                        </TableCell>
                      );
                    } else {
                      // Rendre normalement pour les autres colonnes
                      return (
                        <TableCell {...cell.getCellProps()} key={cell.id}>
                          <Link
                            href={`/${lang}/dataManagement/workflow/${row.original.id}`}
                          >
                            {cell.render("Cell")}
                          </Link>
                        </TableCell>
                      );
                    }
                  })}
                  <TableCell>
                    {" "}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        {/* <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.INV_ITEM_ID)}
            >
              Copy payment ID
            </DropdownMenuItem> */}
                        <DropdownMenuSeparator />

                        <DropdownMenuItem>
                          <Link
                            href={`/${lang}/dataManagement/workflow/${row.original.id}`}
                          >
                            {DictonaryColumn.ViewWorkflow}
                          </Link>
                        </DropdownMenuItem>
                        {/* Conditionnellement afficher "Retry Workflow" si le statut est "Failed" */}
                        {row.original.status === "Failed" && (
                          <DropdownMenuItem className={"cursor-pointer"}>
                            {DictonaryColumn.RetryWorkflow}
                          </DropdownMenuItem>
                        )}

                        <DropdownMenuItem>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <DropdownMenuItem
                                className={"cursor-pointer p-0 text-red-600"}
                                onClick={(event) => {
                                  event.stopPropagation(); // Empêche la propagation de l'événement
                                }}
                              >
                                {DictonaryColumn.DeleteWorkflow}
                              </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Are you absolutely sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will be permanently deleted. This action
                                  cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() =>
                                    deleteWorkflowAndRefresh(row.original.id)
                                  }
                                >
                                  Confirm
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </DropdownMenuItem>
                        {/* <DropdownMenuItem>View payment details</DropdownMenuItem> */}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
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

  function LoaderIcon(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" x2="12" y1="2" y2="6" />
        <line x1="12" x2="12" y1="18" y2="22" />
        <line x1="4.93" x2="7.76" y1="4.93" y2="7.76" />
        <line x1="16.24" x2="19.07" y1="16.24" y2="19.07" />
        <line x1="2" x2="6" y1="12" y2="12" />
        <line x1="18" x2="22" y1="12" y2="12" />
        <line x1="4.93" x2="7.76" y1="19.07" y2="16.24" />
        <line x1="16.24" x2="19.07" y1="7.76" y2="4.93" />
      </svg>
    );
  }
}
