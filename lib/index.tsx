import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CaretSortIcon,
} from "@radix-ui/react-icons";
import React from "react";

export function genColumns(data: any): any {
  let tempColumns: any = [];
  if (data) {
    tempColumns = [
      ...tempColumns,
      ...(data &&
        Object.keys(data)?.length > 0 &&
        Object.entries(data)?.map(([key, value], index) => {
          return {
            accessorKey: key,
            header: ({ column }: any) => {
              const name = key.split(/(?=[A-Z][a-z])/).join(" ");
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
                            column.toggleSorting(column.getIsSorted() === "asc")
                          }
                          className="text-center"
                        >
                          <span className="block w-[80px] truncate">
                            {name}
                          </span>
                          {column.getIsSorted() === "desc" ? (
                            <ArrowDownIcon className="ml-2 h-4 w-4" />
                          ) : column.getIsSorted() === "asc" ? (
                            <ArrowUpIcon className="ml-2 h-4 w-4" />
                          ) : (
                            <CaretSortIcon className="ml-2 h-4 w-4" />
                          )}
                          {/*<ArrowUpDown className='ml-2 h-4 w-4' />*/}
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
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
              return data?.tags ? (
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
                        key.toLocaleLowerCase().includes("desc") && "w-[180px]"
                      }`}
                    >
                      {rowValue}
                    </div>
                  )}
                </div>
              ) : (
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
                for (let index = 0; index < productTags.length; index++) {
                  if (values.includes(productTags[index])) {
                    return true;
                  }
                }
                return false;
              },
            }),
          };
        })),
    ];
  }
  return tempColumns || [];
}
