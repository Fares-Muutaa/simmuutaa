"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Locale } from "@/i18n-config";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { ArrowUpDown } from "lucide-react";
import React from "react";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  Date: Date;
  Actual: string;
  Forecast: string;
  Range: string;
};
interface dictonary {
  Page: string;
  Forecast: string;
  Rowsperpage: string;
  of: string;
  View: string;
  Togglecolumns: string;
  Date: string;
  Actual: string;
  PreferenceCardForecast: string;
  Range: string;
}
export const columns: ColumnDef<any>[] = [
  {
    accessorKey: "date",
    header: ({ column }) => {
      return (
        <div className="text-left">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Date
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const DateValue: string = row.getValue("date");
      const formattedDate = format(new Date(DateValue), "MMMM dd, yyyy");

      return <div className="text-left font-medium">{formattedDate}</div>;
    },
  },
  {
    accessorKey: "Actual",
    header: (column) => <div className="text-left">Actual </div>,
    cell: ({ row }) => {
      // console.log('row',row.original.type=="train")
      const Actual: string = row.getValue("Actual");

      return <div className="text-left font-medium">{Actual}</div>;
    },
  },
  {
    accessorKey: "quantity",
    header: (column) => (
      <div className="text-left">Preference Card Forecast </div>
    ),
    cell: ({ row }) => {
      // console.log('row',row.original.type=="train")
      const quantity: string = row.getValue("quantity");

      return <div className="text-left font-medium">{quantity}</div>;
    },
  },

  {
    accessorKey: "forecast",
    header: (column) => <div className="text-left">Forecast </div>,
    cell: ({ row }) => {
      const forecast = parseInt(row.getValue("forecast"));

      return <div className="text-left font-medium">{forecast}</div>;
    },
  },
  {
    accessorKey: "forecast_low",

    header: (column) => <div className="text-left">Range </div>,
    cell: ({ row }) => {
      const forecast_low = parseInt(row.getValue("forecast_low"));
      const forecast_high = parseInt(row.original.forecast_high);

      return (
        <div className="text-left font-medium">
          {forecast_low}-{forecast_high}
        </div>
      );
    },
  },
  //   {
  //     accessorKey: "UNIT_OF_MEASURE",
  //     header: (column) => <div className="text-left">Unit</div>,
  //     cell: ({ row }) => {
  //       const Unit = row.getValue("UNIT_OF_MEASURE");

  //       return <div className="text-left font-medium">{Unit}</div>;
  //     },
  //   },
  //   {
  //     accessorKey: "Active",
  //     header: (column) => <div className="text-left">Status</div>,
  //     cell: ({ row }) => {
  //       const Active = row.getValue("Active");

  //       return <div className="text-left font-medium">{Active}</div>;
  //     },
  //   },
];

export const columnsForecast: ColumnDef<any>[] = [
  {
    accessorKey: "date",
    header: ({ column }) => {
      return (
        <div className="text-left">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Date
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const DateValue: string = row.getValue("date");
      const formattedDate = format(new Date(DateValue), "MMMM dd, yyyy");

      return <div className="text-left font-medium">{formattedDate}</div>;
    },
  },
  {
    accessorKey: "Actual",
    header: (column) => <div className="text-left">Actual </div>,
    cell: ({ row }) => {
      // console.log('row',row.original.type=="train")
      const Actual: string = row.getValue("Actual");

      return <div className="text-left font-medium">{Actual}</div>;
    },
  },

  {
    accessorKey: "forecast",
    header: (column) => <div className="text-left">Forecast </div>,
    cell: ({ row }) => {
      const forecast = parseInt(row.getValue("forecast"));

      return <div className="text-left font-medium">{forecast}</div>;
    },
  },
  {
    accessorKey: "forecast_low",

    header: (column) => <div className="text-left">Range </div>,
    cell: ({ row }) => {
      const forecast_low = parseInt(row.getValue("forecast_low"));
      const forecast_high = parseInt(row.original.forecast_high);

      return (
        <div className="text-left font-medium">
          {forecast_low}-{forecast_high}
        </div>
      );
    },
  },
  //   {
  //     accessorKey: "UNIT_OF_MEASURE",
  //     header: (column) => <div className="text-left">Unit</div>,
  //     cell: ({ row }) => {
  //       const Unit = row.getValue("UNIT_OF_MEASURE");

  //       return <div className="text-left font-medium">{Unit}</div>;
  //     },
  //   },
  //   {
  //     accessorKey: "Active",
  //     header: (column) => <div className="text-left">Status</div>,
  //     cell: ({ row }) => {
  //       const Active = row.getValue("Active");

  //       return <div className="text-left font-medium">{Active}</div>;
  //     },
  //   },
];

export const columnsForecastPreference = (
  dictonary: dictonary,
  locale: Locale,
) => {
  const columnsForecast: ColumnDef<any>[] = [
    {
      accessorKey: "date",
      header: ({ column }) => {
        return (
          <div className="text-left">
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {dictonary.Date}
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          </div>
        );
      },
      cell: ({ row }) => {
        const DateValue: string = row.getValue("date");
        const formattedDate =
          locale == "fr"
            ? format(new Date(DateValue), "MMMM dd, yyyy", { locale: fr })
            : format(new Date(DateValue), "MMMM dd, yyyy");

        return <div className="text-left font-medium">{formattedDate}</div>;
      },
    },
    {
      accessorKey: "quantity",
      header: (column) => (
        <div className="text-left">{dictonary.PreferenceCardForecast} </div>
      ),
      cell: ({ row }) => {
        // console.log('row',row.original.type=="train")
        const quantity: string = row.getValue("quantity");

        return <div className="text-left font-medium">{quantity}</div>;
      },
    },
    {
      accessorKey: "Actual",
      header: (column) => <div className="text-left">{dictonary.Actual} </div>,
      cell: ({ row }) => {
        // console.log('row',row.original.type=="train")
        const Actual: string = row.getValue("Actual");

        return <div className="text-left font-medium">{Actual}</div>;
      },
    },

    {
      accessorKey: "forecast",
      header: (column) => (
        <div className="text-left">{dictonary.Forecast} </div>
      ),
      cell: ({ row }) => {
        const forecast = parseInt(row.getValue("forecast"));

        return <div className="text-left font-medium">{forecast}</div>;
      },
    },
    {
      accessorKey: "forecast_low",

      header: (column) => <div className="text-left">{dictonary.Range} </div>,
      cell: ({ row }) => {
        const forecast_low = parseInt(row.getValue("forecast_low"));
        const forecast_high = parseInt(row.original.forecast_high);

        return (
          <div className="text-left font-medium">
            {forecast_low}-{forecast_high}
          </div>
        );
      },
    },
    //   {
    //     accessorKey: "UNIT_OF_MEASURE",
    //     header: (column) => <div className="text-left">Unit</div>,
    //     cell: ({ row }) => {
    //       const Unit = row.getValue("UNIT_OF_MEASURE");

    //       return <div className="text-left font-medium">{Unit}</div>;
    //     },
    //   },
    //   {
    //     accessorKey: "Active",
    //     header: (column) => <div className="text-left">Status</div>,
    //     cell: ({ row }) => {
    //       const Active = row.getValue("Active");

    //       return <div className="text-left font-medium">{Active}</div>;
    //     },
    //   },
  ];

  return columnsForecast;
};
export const columnsForecastV2subproduct = (
  dictonary: dictonary,
  locale: Locale,
) => {
  const columnsForecastSub: ColumnDef<any>[] = [
    {
      accessorKey: "date",
      header: ({ column }) => {
        return (
          <div className="text-left">
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {dictonary.Date}
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          </div>
        );
      },
      cell: ({ row }) => {
        const DateValue: string = row.getValue("date");
        const formattedDate =
          locale == "fr"
            ? format(new Date(DateValue), "MMMM dd, yyyy", { locale: fr })
            : format(new Date(DateValue), "MMMM dd, yyyy");

        return <div className="text-left font-medium">{formattedDate}</div>;
      },
    },
    {
      accessorKey: "Actual1",
      header: (column) => <div className="text-left">Actual p1 </div>,
      cell: ({ row }) => {
        // console.log('row',row.original.type=="train")
        const Actual: number = parseInt(row.getValue("Actual")) / 2;
        const roundedNum = parseFloat(Actual.toFixed(0)); // Round to 0 decimal places and parse back to float
        return <div className="text-left font-medium">{roundedNum}</div>;
      },
    },

    {
      accessorKey: "forecast1",
      header: (column) => <div className="text-left">forecast p1 </div>,
      cell: ({ row }) => {
        const forecast = parseInt(row.getValue("forecast")) / 5;
        const roundedNum = parseFloat(forecast.toFixed(0));
        return <div className="text-left font-medium">{roundedNum}</div>;
      },
    },
    {
      accessorKey: "Actual2",
      header: (column) => <div className="text-left">Actual p2 </div>,
      cell: ({ row }) => {
        // console.log('row',row.original.type=="train")
        const Actual: number = parseInt(row.getValue("Actual")) / 5;
        const roundedNum = parseFloat(Actual.toFixed(0));
        return <div className="text-left font-medium">{roundedNum}</div>;
      },
    },

    {
      accessorKey: "forecast2",
      header: (column) => <div className="text-left">Forecast p2 </div>,
      cell: ({ row }) => {
        const forecast = parseInt(row.getValue("forecast")) / 3;
        const roundedNum = parseFloat(forecast.toFixed(0));
        return <div className="text-left font-medium">{roundedNum}</div>;
      },
    },
    {
      accessorKey: "Actual",
      header: (column) => <div className="text-left">{dictonary.Actual} </div>,
      cell: ({ row }) => {
        // console.log('row',row.original.type=="train")
        const Actual: string = row.getValue("Actual");

        return <div className="text-left font-medium">{Actual}</div>;
      },
    },

    {
      accessorKey: "forecast",
      header: (column) => (
        <div className="text-left">{dictonary.Forecast} </div>
      ),
      cell: ({ row }) => {
        const forecast = parseInt(row.getValue("forecast"));

        return <div className="text-left font-medium">{forecast}</div>;
      },
    },
    /*   {
      accessorKey: "forecast_low",

      header: (column) => <div className="text-left">{dictonary.Range} </div>,
      cell: ({ row }) => {
        const forecast_low = parseInt(row.getValue("forecast_low"));
        const forecast_high = parseInt(row.original.forecast_high);

        return (
          <div className="text-left font-medium">
            {forecast_low}-{forecast_high}
          </div>
        );
      },
    },*/
    //   {
    //     accessorKey: "UNIT_OF_MEASURE",
    //     header: (column) => <div className="text-left">Unit</div>,
    //     cell: ({ row }) => {
    //       const Unit = row.getValue("UNIT_OF_MEASURE");

    //       return <div className="text-left font-medium">{Unit}</div>;
    //     },
    //   },
    //   {
    //     accessorKey: "Active",
    //     header: (column) => <div className="text-left">Status</div>,
    //     cell: ({ row }) => {
    //       const Active = row.getValue("Active");

    //       return <div className="text-left font-medium">{Active}</div>;
    //     },
    //   },
  ];
  return columnsForecastSub;
};
export const columnsForecastV2 = (dictonary: dictonary, locale: Locale) => {
  const columnsForecast: ColumnDef<any>[] = [
    {
      accessorKey: "date",
      header: ({ column }) => {
        return (
          <div className="text-left">
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              {dictonary.Date}
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          </div>
        );
      },
      cell: ({ row }) => {
        const DateValue: string = row.getValue("date");
        const formattedDate =
          locale == "fr"
            ? format(new Date(DateValue), "MMMM dd, yyyy", { locale: fr })
            : format(new Date(DateValue), "MMMM dd, yyyy");

        return <div className="text-left font-medium">{formattedDate}</div>;
      },
    },

    {
      accessorKey: "Actual",
      header: (column) => <div className="text-left">{dictonary.Actual} </div>,
      cell: ({ row }) => {
        // console.log('row',row.original.type=="train")
        const Actual: string = row.getValue("Actual");

        return <div className="text-left font-medium">{Actual}</div>;
      },
    },

    {
      accessorKey: "forecast",
      header: (column) => (
        <div className="text-left">{dictonary.Forecast} </div>
      ),
      cell: ({ row }) => {
        const forecast = parseInt(row.getValue("forecast"));

        return <div className="text-left font-medium">{forecast}</div>;
      },
    },
    {
      accessorKey: "forecast_low",

      header: (column) => <div className="text-left">{dictonary.Range} </div>,
      cell: ({ row }) => {
        const forecast_low = parseInt(row.getValue("forecast_low"));
        const forecast_high = parseInt(row.original.forecast_high);

        return (
          <div className="text-left font-medium">
            {forecast_low}-{forecast_high}
          </div>
        );
      },
    },
    //   {
    //     accessorKey: "UNIT_OF_MEASURE",
    //     header: (column) => <div className="text-left">Unit</div>,
    //     cell: ({ row }) => {
    //       const Unit = row.getValue("UNIT_OF_MEASURE");

    //       return <div className="text-left font-medium">{Unit}</div>;
    //     },
    //   },
    //   {
    //     accessorKey: "Active",
    //     header: (column) => <div className="text-left">Status</div>,
    //     cell: ({ row }) => {
    //       const Active = row.getValue("Active");

    //       return <div className="text-left font-medium">{Active}</div>;
    //     },
    //   },
  ];

  return columnsForecast;
};

export function getTableColumns(
  data: object,
  translation?: any,
  disableSort: boolean = false,
  fixDigit: number = 6,
): ColumnDef<any>[] {
  let tempColumns: ColumnDef<any>[] = [];
  const firstObject = {
    ...data,
  };
  const notDisplayedColumns = ["id", "analysis", "analysis_cumulative"];
  const numberKeyToFix = ["mae", "mse", "cumulative_mae", "cumulative_mse"];
  tempColumns = [
    ...tempColumns,
    ...(data &&
      Object.keys(data) &&
      Object.entries(firstObject)
        // ?.sort((a, b) => (a[0] < b[0]) ? 1 : ((b[0] < a[0]) ? -1 : 0))
        // ?.filter(
        //   ([key, value]) => displayedColumns.includes(key) || key.includes("-")
        // )
        ?.filter(([key, value]) => !notDisplayedColumns.includes(key))
        ?.map(([key, value]: any, index) => {
          const name =
            translation?.[key] || key.includes("_")
              ? key
                  .split("_")
                  .join(" ")
                  .toUpperCase()
                  .replace("CUMULATIVE ", "C")
              : key.toUpperCase().replace("CUMULATIVE ", "C");
          return {
            accessorKey: key,
            header: ({ column }: any) => {
              return (
                <div
                  className={`${
                    key === "id" ? "w-[50px]" : "w-[150px]"
                  } text-left`}
                >
                  <Button
                    variant="ghost"
                    onClick={() =>
                      !disableSort &&
                      column.toggleSorting(column.getIsSorted() === "asc")
                    }
                    className="h-[30px] text-left"
                  >
                    {name}
                    {!disableSort && <ArrowUpDown className="ml-2 h-4 w-4" />}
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
                  : numberKeyToFix.includes(key)
                    ? parseFloat(row.getValue(key)).toFixed(fixDigit)
                    : row.getValue(key);
              const uniqueIds: any = new Set();
              return (
                <div
                  className={`${
                    key === "id" ? "w-[50px]" : "w-[150px]"
                  } text-left`}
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
                            key={tag + Math.random()}
                            className={`mb-1 flex w-fit ${tag.background_color}`}
                          >
                            {tag.name}
                          </Badge>
                        ))}
                    </div>
                  ) : (
                    <div className="w-[100px] break-words text-center font-medium">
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
  return tempColumns;
}
