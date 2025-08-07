"use client";

import { getProductReportView, getReportbyId } from "@/utils/api";

export function ExportToCsv(id: string, domain: string) {
  const report = {
    name: "",
    description: "",
    configuration: "",
  };
  getReportbyId(id, domain)
    .then((datareport: any) => {
      if (!datareport?.[0]) {
        return;
      }
      for (let dt of datareport) {
        report.name = dt.name;
        report.description = dt.description;
        report.configuration = dt.configuration;
      }
    })
    .then(() => {
      getProductReportView(
        domain,
        1,
        8000,
        "Item",
        "ASC",
        "",
        [],
        report.configuration,
        null,
        null,
        undefined,
        false,
        undefined,
      ).then(({ data }: any) => {
        if (!data?.[0]) {
          return;
        }
        const columns: string[] = Object.keys(data?.[0]);
        const lines: string[][] = data.map((item: any) => {
          const tagName: string[] = [];
          if (Array.isArray(item?.["tags"])) {
            item?.["tags"].forEach((tag: any) => {
              tagName.push(`${tag.id} - ${tag.name}`);
            });
            item.tags = tagName.join("; ");
          }
          return Object.values(item) as string[];
        });
        const csvString: string = `${columns.join(",")}\r\n${lines
          .map((line: string[]) => line.join(","))
          .join("\r\n")}`;
        const url = window.URL.createObjectURL(
          new Blob([csvString], { type: "text/csv" }),
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = `${report.name}_${new Date()
          .toLocaleString("en-GB")
          .split(" ")
          .join("_")}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    });
  // getReportByProduct(id, domain).then((data) => {
  //   if (!data?.[0]) {
  //     return;
  //   }
  //   console.log(data);
  //   const ActualData = data
  //     .filter((item: any) => item.type === "actual")
  //     .sort((a: any, b: any) =>
  //       a.date > b.date ? 1 : b.date > a.date ? -1 : 0
  //     )
  //     .map((dt: any) => {
  //       delete dt.forecast_low;
  //       delete dt.forecast_high;
  //       delete dt.type;
  //       const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
  //       const forecast: any =
  //         Object.values(dt)[Object.keys(dt).indexOf("forecast")];
  //       dt[`${date}`] =
  //         typeof forecast === "string"
  //           ? parseFloat(forecast).toFixed(2)
  //           : forecast.toFixed(2);
  //       delete dt.date;
  //       delete dt.forecast;
  //       return dt;
  //     });
  //   const FutureData = data
  //     .filter((item: any) => item.type === "future")
  //     .sort((a: any, b: any) =>
  //       a.date > b.date ? 1 : b.date > a.date ? -1 : 0
  //     )
  //     .map((dt: any) => {
  //       delete dt.forecast_low;
  //       delete dt.forecast_high;
  //       delete dt.type;
  //       delete dt?.Descript;
  //       delete dt["Supplier num"];
  //       delete dt["Supplier name"];
  //       const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
  //       const forecast: any =
  //         Object.values(dt)[Object.keys(dt).indexOf("forecast")];
  //       dt[`${date}`] =
  //         typeof forecast === "string"
  //           ? parseFloat(forecast).toFixed(2)
  //           : forecast.toFixed(2);
  //       delete dt.date;
  //       delete dt.forecast;
  //       return dt;
  //     });
  //   const DataActual = combineAndReplaceObjectsByKey(
  //     ActualData,
  //     "Item"
  //   ).map((obj: any) => {
  //     const newObj: any = {};
  //     const objectProps = Object.keys(obj);
  //     const unknownProps = [
  //       ...objectProps.slice(0, 3),
  //       ...objectProps.slice(-6),
  //     ]; // Get the last ten properties
  //     unknownProps.forEach((prop) => {
  //       newObj[prop] = obj[prop];
  //     });
  //     return newObj;
  //   });
  //   const DataForecast = combineAndReplaceObjectsByKey(FutureData, "Item");
  //   const AllData = combineAndReplaceObjectsByKey(
  //     [...DataActual, ...DataForecast],
  //     "Item"
  //   );
  // });
  // });
}
