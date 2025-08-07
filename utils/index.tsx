import * as htmlToImage from "html-to-image";
import { stringify } from "csv-stringify";
import { Tag } from "@/types/forecast";
import {
  actual_date_valuesbd,
  forecastacutelbd2,
  ForecastAcutelbdp2,
  forecastp0,
  forecastp11,
  forecastp22,
} from "@/data/index";
import { Message } from "ai/react";
import * as React from "react";

export const getRenderedMessage = (m: Message) => {
  if (m.content === "" && m.function_call !== undefined) {
    const functionCallString =
      typeof m.function_call === "string"
        ? m.function_call
        : JSON.stringify(m.function_call);
    return (
      <>
        {functionCallString.split("\\n").map((line, index) => (
          <p key={`${index}-${line}`}>{line}</p>
        ))}
      </>
    );
  } else {
    return m.content;
  }
};

export const createFileName = (extension = "", ...names: any) => {
  if (!extension) {
    return "";
  }
  return `${names.join("")}.${extension}`;
};
export const takeScreenShot = async (node: any) => {
  const dataURI = await htmlToImage.toJpeg(node);
  return dataURI;
};

const dateExport = new Date();
let currentDay = String(dateExport.getDate()).padStart(2, "0");
let currentMonth = String(dateExport.getMonth() + 1).padStart(2, "0");
let currentYear = dateExport.getFullYear();
// we will display the date as DD-MM-YYYY
export const currentDate = `${currentDay}-${currentMonth}-${currentYear}`;

export function generatePagination(currentPage: any, totalPages: any) {
  const pagination = [];
  if (currentPage === totalPages + 1) {
    for (let i = currentPage - 4; i < currentPage; i++) {
      if (i > 0) {
        pagination.push(i);
      }
    }
    return pagination;
  }
  // Déterminer les pages précédentes
  for (let i = currentPage - 2; i < currentPage; i++) {
    if (i > 0) {
      pagination.push(i);
    }
  }
  // Ajouter la page actuelle
  pagination.push(currentPage);
  // Déterminer les pages suivantes
  for (let i = currentPage + 1; i <= currentPage + 2; i++) {
    if (i <= totalPages - 1) {
      pagination.push(i);
    }
  }

  return pagination;
}

export function cumulativeSum(numbers: number[]): number[] {
  let result: number[] = [];
  let sum = 0;
  for (const number of numbers) {
    sum += number;
    result.push(sum);
  }
  return result;
}

export const downloadCsv = (dataToDownload: any, filename: any) => {
  stringify(dataToDownload, { header: true }, (err, output) => {
    if (err) throw err;
    const blob = new Blob([output], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
};

export const download = (
  image: any,
  { name = "img", extension = "png" } = {},
) => {
  const a = document.createElement("a");
  a.href = image;
  a.download = createFileName(extension, name);
  a.click();
};

export const downloadScreenshot = (imageRef: any) =>
  takeScreenShot(imageRef.current).then((image: any) =>
    download(image, {
      name: imageRef?.current?.attributes?.id?.nodeValue,
    }),
  );

export const addNAToEmptyProperties = (data: any) => {
  const modifiedData = { ...data };
  for (const key in modifiedData) {
    if (modifiedData[key] === "" || modifiedData[key] === null) {
      modifiedData[key] = "N/A";
    }
  }

  return modifiedData;
};

export function combineAndReplaceObjectsByKey(objects: any, key: string): any {
  const mergedObjects: any = {};
  for (const obj of objects) {
    const id = obj[key];
    if (mergedObjects[id]) {
      if (!obj.Actual) delete obj.Actual;
      if (!obj?.tags?.[0]?.id) obj.tags = [];
      mergedObjects[id] = {
        ...mergedObjects[id],
        ...obj,
      };
    } else {
      mergedObjects[id] = {
        ...obj,
      };
    }
  }
  return Object.values(mergedObjects);
}

export function areObjectsEqual(objA: any, objB: any) {
  const keysA = Object.keys(objA);
  const keysB = Object.keys(objB);
  // Check if the number of keys is the same
  if (keysA.length !== keysB.length) {
    return false;
  }
  // Iterate through keys and compare values
  for (const key of keysA) {
    if (objA[key] !== objB[key]) {
      return false;
    }
  }
  // If all properties and values match, the objects are equal
  return true;
}

export function getProductTags(observations: any[]): Tag[] {
  let tags: Tag[] = [];

  const highDemand = observations.length > 100;
  const lowDemand = observations.length < 20;
  const consistentDemand = observations.every((observation, index, array) => {
    if (index === 0) return true;
    return (
      Math.abs(Number(observation.Actual) - Number(array[index - 1].Actual)) < 5
    );
  });
  const volatileDemand = !consistentDemand;
  const frequentlyOrdered =
    new Set(observations.map((observation) => observation.date.split("T")[0]))
      .size > 50;
  const rarelyOrdered =
    new Set(observations.map((observation) => observation.date.split("T")[0]))
      .size < 5;
  const newDate = new Date();
  newDate.setMonth(newDate.getMonth() - 1);
  const newArrival =
    observations?.[0]?.date && new Date(observations?.[0].date) > newDate;

  if (highDemand) {
    tags.push({ name: "High Demand", color: "bg-red-500" });
  }
  if (lowDemand) {
    tags.push({ name: "Low Demand", color: "bg-blue-500" });
  }
  if (consistentDemand) {
    tags.push({ name: "Consistent Demand", color: "bg-green-500" });
  }
  if (volatileDemand) {
    tags.push({ name: "Volatile Demand", color: "bg-yellow-500" });
  }
  if (frequentlyOrdered) {
    tags.push({ name: "Frequently Ordered", color: "bg-purple-500" });
  }
  if (rarelyOrdered) {
    tags.push({ name: "Rarely Ordered", color: "bg-indigo-500" });
  }
  if (newArrival) {
    tags.push({ name: "New Arrival", color: "bg-pink-500" });
  }

  return tags;
}

export const statusStyles: any = {
  ACTIVE: "bg-green-100 dark:bg-green-100  text-green-800 dark:text-green-900",
  processing:
    "bg-yellow-100 dark:bg-yellow-100 text-yellow-800 dark:text-yellow-800",
  failed: "bg-gray-100 dark:bg-gray-100 text-gray-800 dark:text-gray-800",
};

export function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}

export const codeColor: any = {
  Good: "bg-green-500",
  Poor: "bg-red-500",
  Excellent: "bg-blue-500",
  "Below Average": "bg-yellow-500",
  Average: "bg-purple-500",
  "Above Average": "bg-indigo-500",
};

const startingDate = "2021-08-01";
export function getInventoryOption(
  id_product: any,
  subdomain: string | null,
  hospitaltype: string,
  selectedSite: string,
  lang: Intl.LocalesArgument,
  DataInventory: any,
  chartDictonary: any,
) {
  let allDatesSet = new Set([
    ...DataInventory.map((item: any) => item.created),
  ]);

  let allDates = [...allDatesSet.values()].sort((e1, e2) => {
    return new Date(e1).valueOf() - new Date(e2).valueOf();
  });

  let par_level_date_values = allDates?.map((item) => {
    let elements = [...DataInventory].filter((e: any) => {
      return e.created === item;
    });
    return elements.length > 0 ? parseInt(elements[0].par_level) : null;
  });

  let suggested_par_level_date_values = allDates?.map((item) => {
    let elements: any[] = [...DataInventory].filter((e: any) => {
      return e.created === item;
    });
    return elements.length > 0
      ? parseInt(elements[0].suggested_par_level)
      : null;
  });

  return {
    color: [
      "#273045",
      "#ed1515",
      "#69e151",
      "#ee736f",
      "#0c813f",
      "#4fa7de",
      "#0c813f",
      "#f54c22",
      "#f54c22",
    ],
    xAxis: {
      type: "category",
      data: allDates,
      axisLabel: {
        formatter: function (value: any) {
          // Function formatter
          return new Date(value).toLocaleDateString(lang, {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
        },
      },
    },
    tooltip: {
      trigger: "axis",
    },
    yAxis: {
      type: "value",
    },

    series: [
      {
        name: chartDictonary.ParLevel,
        data: par_level_date_values,
        type: "bar",
        smooth: true,
        showSymbol: false,
        zlevel: 2,
        itemStyle: {
          normal: {
            color: "rgba(130,39,225,0.52)",
            // borderWidth: 1,
            // borderType: "dotted",
            // borderRadius: 5,
          },
        },
      },
      {
        name: chartDictonary.SuggestedParLevel,
        data: suggested_par_level_date_values,
        type: "bar",
        showSymbol: false,
        zlevel: 2,
        itemStyle: {
          normal: {
            color: "rgba(225,126,39,0.52)",
          },
        },
      },
    ],
    legend: {
      data: [chartDictonary.ParLevel, chartDictonary.SuggestedParLevel],
    },
    dataZoom: [
      {
        start: 0,
        end: 100,
      },
    ],
  };
}
function isMonday(dateString: string) {
  // Parse the date string in "YYYY-MM-DD" format into year, month, and day
  const [year, month, day] = dateString.split("-").map(Number);
  // check if we are in different timezone and do day-1

  // Create a new Date in local time using year, month, and day parts
  const date = new Date(Date.UTC(year, month - 1, day)); // month is 0-based
  // console.log(date.getDay())
  // Check if the day of the week is Monday (1)
  return date.getUTCDay() === 1;
}
function isInSameWeek(date1: Date, date2: Date) {
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays < 3;
}
export function getOptions(
  id_product: any,
  subdomain: string | null,
  hospitaltype: string,
  selectedSite: string,
  lang: Intl.LocalesArgument,
  forecast: any[],
  PreferenceCardForecast: any[],
  DataInventory: any,
  ReplenishmentDatas: any[],
  DataConsumption: any,
  chartDictonary: {
    Actual: any;
    PreferenceCardForecast: any;
    Forecast: any;
    LowerForecast: any;
    UpperForecast: any;
    ParLevel: any;
    SuggestedParLevel: any;
    Consumption: any;
    SuggestedOrderQty: any;
    SuggestedOrderQtyRegularOrders: any;
  },
  cummulativeSuggestedOrder: boolean = false,
) {
  let test_data = forecast.filter(
    (item: any) =>
      item.type === "test" &&
      item.product === id_product &&
      new Date(item.date) > new Date(startingDate),
  );
  let actual_data: any = forecast.filter(
    (item: any) =>
      item.type === "actual" &&
      item.product === id_product &&
      new Date(item.date) > new Date(startingDate) &&
      item.Actual !== "",
  );
  let allactualdateset = new Set([
    ...actual_data.map((item: any) => new Date(item.date)),
  ]);
  const minActualDate = new Date(Math.min(...allactualdateset));

  let forecast_data = forecast.filter(
    (item: any) =>
      item.type === "future" &&
      item.product === id_product &&
      new Date(item.date) > new Date(startingDate),
  );
  let PreferenceCardForecast_data = PreferenceCardForecast?.filter(
    (item) =>
      item.grm_original === `${id_product}.0` &&
      new Date(item.date) >= new Date(minActualDate),
  );
  let allDatesSet = new Set([
    ...test_data.map((item: any) => item.date),
    ...actual_data.map((item: any) => item.date),
    ...forecast_data.map((item: any) => item.date),
    ...PreferenceCardForecast_data.map((item: any) => item.date),
  ]);

  let allDates = [...allDatesSet.values()].sort((e1, e2) => {
    return new Date(e1).valueOf() - new Date(e2).valueOf();
  });
  let allDatesSetPreferenceCard = new Set([
    ...actual_data.map((item: any) => item.date),
    ...forecast_data.map((item: any) => item.date),
    ...PreferenceCardForecast_data.map((item: any) => item.date),
  ]);

  let allDatesPrerenceCard = [...allDatesSetPreferenceCard.values()].sort(
    (e1, e2) => {
      return new Date(e1).valueOf() - new Date(e2).valueOf();
    },
  );

  let actual_date_values = allDates.map((item) => {
    let elements = [...actual_data, ...test_data].filter((e: any) => {
      return e.date === item;
    });
    return elements.length > 0 ? parseInt(elements[0].Actual) : null;
  });

  let forecast_date_values = allDates?.map((item) => {
    let elements: any[] = [...test_data, ...forecast_data].filter((e: any) => {
      return e.date === item;
    });
    return elements.length > 0 ? parseInt(elements[0].forecast) : null;
  });

  let lower_forecast_date_values = allDates?.map((item) => {
    let elements: any[] = [...test_data, ...forecast_data].filter((e: any) => {
      return e.date === item;
    });
    return elements.length > 0 ? parseInt(elements[0].forecast_low) : null;
  });

  let replen_date_values = allDates?.map((item: any) => {
    let elements: any[] = [...ReplenishmentDatas]
      ?.filter((item: any) => item.site === selectedSite)
      ?.filter((e: any) => {
        return e.Date === item;
      });
    return elements.length > 0 ? parseInt(elements[0].SuggestedOrderQty) : null;
  });
  // daily to weekly
  let week_values = 0;
  let SuggestedOrderQtyRegularOrdersElements: any[] = [...ReplenishmentDatas]
    ?.filter((item: any) => item.site === selectedSite)
    ?.map((e: any, id: number, self: any) => {
      if (isMonday(e.Date)) {
        const SuggestedOrderQtyRegularOrders = week_values;
        week_values = 0;
        return {
          Date: e.Date,
          SuggestedOrderQtyRegularOrders,
        };
      }
      week_values += parseInt(e.SuggestedOrderQtyRegularOrders);
    });
  let replen_date_weekly_values = allDates?.map((item) => {
    // if SuggestedOrderQtyRegularOrdersElements week is in same week for item associate values
    let elements: any[] = SuggestedOrderQtyRegularOrdersElements.map(
      (e: any) => {
        if (isInSameWeek(new Date(e?.Date), new Date(item))) {
          return {
            Date: item,
            SuggestedOrderQtyRegularOrders: e?.SuggestedOrderQtyRegularOrders,
          };
        }
      },
    ).filter((e: any) => {
      return e?.Date === item;
    });

    return elements.length > 0
      ? parseInt(elements[0].SuggestedOrderQtyRegularOrders)
      : null;
  });

  let consump_date_values = allDates?.map((item) => {
    let elements: any[] = [...DataConsumption]
      ?.filter((item: any) => item.site === selectedSite)
      ?.filter((e: any) => {
        return e.Date === item;
      });
    return elements.length > 0 ? parseInt(elements[0].Consumption) : null;
  });

  let PreferenceCard_forecast_date_values = allDatesPrerenceCard.map((item) => {
    let elements: any[] = [...PreferenceCardForecast_data].filter((e: any) => {
      return e.date === item;
    });
    return elements.length > 0 ? parseInt(elements[0].quantity) : 0;
  });

  let high_forecast_date_values = allDates.map((item) => {
    let elements: any[] = [...test_data, ...forecast_data].filter((e: any) => {
      return e.date === item;
    });
    return elements.length > 0 ? parseInt(elements[0].forecast_high) : null;
  });

  return {
    color:
      subdomain === "ciusss"
        ? ["#273045", "#0c813f", "#2837d7", "#4fa7de", "#0c813f"]
        : [
            "#273045",
            "#ed1515",
            "#69e151",
            "#ee736f",
            "#0c813f",
            "#4fa7de",
            "#0c813f",
            "#f54c22",
            "#f54c22",
          ],
    xAxis: {
      type: "category",
      data: subdomain === "ciusss" ? allDatesPrerenceCard : allDates,
      axisLabel: {
        formatter: function (value: any) {
          // Function formatter
          return new Date(value).toLocaleDateString(lang, {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
        },
      },
    },
    tooltip: {
      trigger: "axis",
    },
    yAxis: {
      type: "value",
    },
    series:
      subdomain === "ciusss"
        ? [
            {
              name: chartDictonary.Actual,
              data: actual_date_values,
              type: "line",
              smooth: true,
            },
            {
              name: chartDictonary.PreferenceCardForecast,
              data: PreferenceCard_forecast_date_values,
              type: "line",
              showSymbol: true,
              smooth: true,
              lineStyle: {
                color: "#0c813f",
              },
            },
            // {
            //   name: "Par Level",
            //   data: actual_date_values.map((item) => {
            //     return DataInventory?.par_level || 0;
            //   }),
            //   type: "line",
            //   smooth: true,
            //   showSymbol: false,
            //   lineStyle: {
            //       color: "red",
            //       width: 2,
            //       type: "dashed",
            //   },
            // },
            // {
            //   name: "Suggested Par Level",
            //   data: forecast_date_values.map((item) => {
            //     return DataInventory?.suggested_par_level || 0;
            //   }),
            //   type: "line",
            //   showSymbol: false,
            //   lineStyle: {
            //       color: "#2bbaa7",
            //       width: 2,
            //       type: "dashed",
            //   },
            // },
            {
              name: !cummulativeSuggestedOrder
                ? chartDictonary.SuggestedOrderQty
                : chartDictonary.SuggestedOrderQtyRegularOrders,
              data: cummulativeSuggestedOrder
                ? replen_date_weekly_values
                : replen_date_values,
              type: "bar",
              showSymbol: false,
              zlevel: 2,
              itemStyle: {
                normal: {
                  color: cummulativeSuggestedOrder
                    ? "rgba(58,39,225,0.52)"
                    : "rgba(130,39,225,0.52)",
                  // borderWidth: 1,
                  // borderType: "dotted",
                  // borderRadius: 5,
                },
              },
            },
            {
              name: chartDictonary.Consumption,
              data: consump_date_values,
              type: "bar",
              showSymbol: false,
              zlevel: 2,
              itemStyle: {
                normal: {
                  color: "rgba(225,126,39,0.52)",
                },
              },
            },
            {
              name: chartDictonary.Forecast,
              data: forecast_date_values,
              type: "line",
              smooth: true,
              lineStyle: {
                color: "#2837d7",
              },
            },
            // {
            //   name: chartDictonary.LowerForecast,
            //   type: "line",
            //   data: lower_forecast_date_values,
            //   lineStyle: {
            //     opacity: 0,
            //   },
            //   smooth: true,
            //   stack: "confidence-band",
            //   symbol: "none",
            // },
            // {
            //   name: chartDictonary.UpperForecast,
            //   type: "line",
            //   data: high_forecast_date_values,
            //   smooth: true,
            //   lineStyle: {
            //     opacity: 0,
            //   },
            //   areaStyle: {
            //     color: "#716969",
            //   },
            //   stack: "confidence-band",
            //   symbol: "none",
            // },
          ]
        : hospitaltype === "provider"
          ? [
              {
                name: chartDictonary.Actual,
                data: actual_date_valuesbd,
                type: "line",
                smooth: true,
              },
              {
                name: "Actuel p1",
                data: ForecastAcutelbdp2,
                type: "line",
                smooth: true,
              },
              {
                name: "Actuel p2",
                data: forecastacutelbd2,
                type: "line",
                smooth: true,
              },
              {
                name: chartDictonary.ParLevel,
                data: actual_date_values.map((_) => {
                  return DataInventory?.par_level || 0;
                }),
                type: "line",
                smooth: true,
                showSymbol: false,
                lineStyle: {
                  color: "red",
                  width: 2,
                  type: "dashed",
                },
              },

              {
                name: chartDictonary.SuggestedParLevel,
                data: forecast_date_values.map((_) => {
                  return DataInventory?.suggested_par_level || 0;
                }),
                type: "line",
                showSymbol: false,
                lineStyle: {
                  color: "#2bbaa7",
                  width: 2,
                  type: "dashed",
                },
              },
              {
                name: "Expected order",
                data: cummulativeSuggestedOrder
                  ? replen_date_weekly_values
                  : replen_date_values,
                type: "bar",
                showSymbol: false,
                zlevel: 2,
                itemStyle: {
                  color: cummulativeSuggestedOrder
                    ? "rgba(58,39,225,0.52)"
                    : "rgba(130,39,225,0.52)",
                  // borderWidth: 1,
                  // borderType: "dotted",
                  // borderRadius: 5,
                },
              },
              {
                name: chartDictonary.Consumption,
                data: consump_date_values,
                type: "bar",
                showSymbol: false,
                zlevel: 2,
                itemStyle: {
                  color: "rgba(225,126,39,0.52)",
                  borderWidth: 1,
                  // borderType: "dotted",
                  // borderRadius: 5,
                },
              },
              {
                name: "Forecast",
                data: forecastp0,
                type: "line",
                smooth: true,
                lineStyle: {
                  color: "#6b75e3",
                },
              },
              {
                name: "Forecast p1",
                data: forecastp11,

                type: "line",
                smooth: true,
                lineStyle: {
                  color: "#6b75e3",
                },
              },
              {
                name: "Forecast p2",
                data: forecastp22,
                // .map((item) => {
                //   if (item !== null) {
                //     const dividedValue = item / 3;
                //     return Math.floor(dividedValue); // Removing decimal point
                //   } else {
                //     return null;
                //   }
                // })
                type: "line",
                smooth: true,
                lineStyle: {
                  color: "#6b75e3",
                },
              },
              // {
              //   name: chartDictonary.LowerForecast,
              //   type: "line",
              //   data: lower_forecast_date_values,
              //   lineStyle: {
              //     opacity: 0,
              //   },
              //   smooth: true,
              //   stack: "confidence-band",
              //   symbol: "none",
              // },
              // {
              //   name: chartDictonary.UpperForecast,
              //   type: "line",
              //   data: high_forecast_date_values,
              //   smooth: true,
              //   lineStyle: {
              //     opacity: 0,
              //   },
              //   areaStyle: {
              //     color: "rgba(113,105,105,0.47)",
              //   },
              //   stack: "confidence-band",
              //   symbol: "none",
              // },
            ]
          : [
              {
                name: chartDictonary.Actual,
                data: actual_date_values,
                type: "line",
                smooth: true,
              },
              {
                name: chartDictonary.ParLevel,
                data: actual_date_values.map((_) => {
                  return DataInventory?.par_level || 0;
                }),
                type: "line",
                smooth: true,
                showSymbol: false,
                lineStyle: {
                  color: "red",
                  width: 2,
                  type: "dashed",
                },
              },
              {
                name: chartDictonary.SuggestedParLevel,
                data: forecast_date_values.map((_) => {
                  return DataInventory?.suggested_par_level || 0;
                }),
                type: "line",
                showSymbol: false,
                lineStyle: {
                  color: "#2bbaa7",
                  width: 2,
                  type: "dashed",
                },
              },
              {
                name: !cummulativeSuggestedOrder
                  ? chartDictonary.SuggestedOrderQty
                  : chartDictonary.SuggestedOrderQty + " Regular Orders",
                data: cummulativeSuggestedOrder
                  ? replen_date_weekly_values
                  : replen_date_values,
                type: "bar",
                showSymbol: false,
                zlevel: 2,
                itemStyle: {
                  color: cummulativeSuggestedOrder
                    ? "rgba(58,39,225,0.52)"
                    : "rgba(130,39,225,0.52)",
                  // borderWidth: 1,
                  // borderType: "dotted",
                  // borderRadius: 5,
                },
              },

              {
                name: chartDictonary.Consumption,
                data: consump_date_values,
                type: "bar",
                showSymbol: false,
                zlevel: 2,
                itemStyle: {
                  color: "rgba(225,126,39,0.52)",
                  // borderWidth: 5,
                },
              },

              {
                name: chartDictonary.Forecast,
                data: forecast_date_values,
                type: "line",
                smooth: true,
                lineStyle: {
                  color: "#2837d7",
                },
              },
              // {
              //   name: chartDictonary.LowerForecast,
              //   type: "line",
              //   data: lower_forecast_date_values,
              //   lineStyle: {
              //     opacity: 0,
              //   },
              //   smooth: true,
              //   stack: "confidence-band",
              //   symbol: "none",
              // },
              // {
              //   name: chartDictonary.UpperForecast,
              //   type: "line",
              //   data: high_forecast_date_values,
              //   smooth: true,
              //   lineStyle: {
              //     opacity: 0,
              //   },
              //   areaStyle: {
              //     color: "rgba(113,105,105,0.47)",
              //   },
              //   stack: "confidence-band",
              //   symbol: "none",
              // },
            ],
    legend: {
      data:
        subdomain === "ciusss"
          ? [
              chartDictonary.Actual,
              chartDictonary.Forecast,
              chartDictonary.PreferenceCardForecast,
            ]
          : DataInventory.par_level && DataInventory.suggested_par_level
            ? [
                chartDictonary.Actual,
                chartDictonary.Forecast,
                chartDictonary.ParLevel,
                hospitaltype === "provider" ? "Forecast p1" : "",
                hospitaltype === "provider" ? "Forecast p2" : "",
                hospitaltype === "provider" ? "Expected order" : "",
                chartDictonary.SuggestedParLevel,
                replen_date_values?.filter((i: any) => i)?.length > 0
                  ? !cummulativeSuggestedOrder
                    ? chartDictonary.SuggestedOrderQty
                    : chartDictonary.SuggestedOrderQty + " Regular Orders"
                  : "",
                consump_date_values?.filter((i: any) => i)?.length > 0
                  ? chartDictonary.Consumption
                  : "",
              ]
            : [
                chartDictonary.Actual,
                chartDictonary.Forecast,

                replen_date_values?.filter((i: any) => i)?.length > 0
                  ? !cummulativeSuggestedOrder
                    ? chartDictonary.SuggestedOrderQty
                    : chartDictonary.SuggestedOrderQty + " Regular Orders"
                  : "",
                consump_date_values?.filter((i: any) => i)?.length > 0
                  ? chartDictonary.Consumption
                  : "",
              ],
    },
    dataZoom: [
      {
        // type: 'inside',
        // startvalue: 0,
        start: 50,
        end: 100,
      },
      // {
      //     start:
      //         1 +
      //         parseInt(
      //             (
      //                 (100 * actual_data.length) /
      //                 (forecast_data.length + actual_data.length)
      //             ).toFixed(0)
      //         ),
      //     end: 100,
      // },
    ],
  };
}

export const getCumulativeOptions = (
  id_product: string,
  lang: Intl.LocalesArgument,
  forecast: any,
  PreferenceCardForecast: any,
  chartDictonary: any,
) => {
  let test_data = forecast.filter(
    (item: any) =>
      item.type === "test" &&
      item.product === id_product &&
      new Date(item.date) > new Date(startingDate),
  );
  let actual_data: any = forecast.filter(
    (item: any) =>
      item.type === "actual" &&
      item.product === id_product &&
      new Date(item.date) > new Date(startingDate) &&
      item.Actual !== "",
  );
  let allactualdateset = new Set([
    ...actual_data.map((item: any) => new Date(item.date)),
  ]);
  let forecast_data = forecast.filter(
    (item: any) =>
      item.type === "future" &&
      item.product === id_product &&
      new Date(item.date) > new Date(startingDate),
  );
  const minActualDate = new Date(Math.min(...allactualdateset));

  let PreferenceCardForecast_data = PreferenceCardForecast?.filter(
    (item: any) =>
      item.grm_original === `${id_product}.0` &&
      new Date(item.date) >= new Date(minActualDate),
  );
  let allDatesSet = new Set([
    ...test_data.map((item: any) => item.date),
    ...actual_data.map((item: any) => item.date),
    ...forecast_data.map((item: any) => item.date),
    ...PreferenceCardForecast_data.map((item: any) => item.date),
  ]);

  let allDates = [...allDatesSet.values()].sort((e1, e2) => {
    return new Date(e1).valueOf() - new Date(e2).valueOf();
  });
  let cumulative_actual_data = forecast
    .filter(
      (item: any) =>
        item.product === id_product &&
        new Date(item.date) > new Date(startingDate),
    )
    .map((item: any) => {
      return parseInt(item.Actual ? item.Actual : "0");
    });

  let cumulative_forecast_data = forecast
    .filter(
      (item: any) =>
        item.product === id_product &&
        new Date(item.date) > new Date(startingDate),
    )
    .map((item: any) => {
      return parseInt(item.forecast ? item.forecast : "0");
    });

  return {
    color: ["#273045", "#4fa7de"],
    xAxis: {
      type: "category",
      data: allDates,
      axisLabel: {
        formatter: function (value: any) {
          // Function formatter
          return new Date(value).toLocaleDateString(lang, {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
        },
      },
    },
    tooltip: {
      trigger: "axis",
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: chartDictonary.Actual,
        data: cumulativeSum(
          cumulative_actual_data.map((item: any) => {
            return item || 0;
          }),
        ),
        type: "line",
        smooth: true,
      },
      {
        name: chartDictonary.Forecast,
        data: cumulativeSum(
          cumulative_forecast_data.map((item: any) => {
            return item || 0;
          }),
        ),
        type: "line",
        smooth: true,
      },
      // {
      //     name: 'Lower Forecast',
      //     type: 'line',
      //     data: cumulativeSum(cumulative_low_forecast_data.map(item => { return item ? item : 0 })),
      //     lineStyle: {
      //         opacity: 0
      //     },
      //     smooth: true,
      //     stack: 'confidence-band',
      //     symbol: 'none'
      // },
      // {
      //     name: 'Upper Forecast',
      //     type: 'line',
      //     data: cumulativeSum(cumulative_high_forecast_data.map(item => { return item ? item : 0 })),
      //     smooth: true,
      //     lineStyle: {
      //         opacity: 0
      //     },
      //     areaStyle: {
      //         color: '#ccc'
      //     },
      //     stack: 'confidence-band',
      //     symbol: 'none'
      // },
    ],
    legend: {
      data: [chartDictonary.Actual, chartDictonary.Forecast],
    },
    dataZoom: [
      // {
      //     type: 'inside',
      //     // startvalue: 0,
      //     start: 50,
      //     end: 100
      // },
      {
        start: 0,
        end: 100,
      },
    ],
  };
};
