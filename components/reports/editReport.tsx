"use client";

import { CreateButton } from "@/components/create-button";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Icons } from "@/components/icons";
import { CustomFacetedFilter } from "@/components/reports/custom-faceted-filter";
import { PreviewTable } from "@/components/reports/preview-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { combineAndReplaceObjectsByKey } from "@/utils";
import fetchWithToken from "@/utils/fetchWithToken";
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu";
import { Cross2Icon } from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";

type Checked = DropdownMenuCheckboxItemProps["checked"];

type ReportType = {
  id: string;
  name: string;
  checked: Checked;
};
type ReportIds = {
  typeId: string;
  typeName: string;
  id: string;
  name: string;
  checked: Checked;
  [key: string]: any;
};

interface tableTranslation {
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
}

interface EditTranslation {
  SelectItems: string;
  Reset: string;
  Description: string;
  Name: string;
  AddTypes: string;
  Addfilters: string;
  Makepublic: string;
  Savereport: string;
  Clearselection: string;
  emptyData: string;
  checkFilters: string;
  pleaseWait: string;
}

const initData = {
  name: "",
  description: "",
  public: false,
  types: [],
};

const EditReport = ({
  domain,
  id,
  tableTranslation,
  EditTranslation,
}: {
  domain: string;
  id: string;
  tableTranslation: tableTranslation;
  EditTranslation: EditTranslation;
}) => {
  const [reports, setReports] = useState(initData);
  const [type, setType] = React.useState<ReportType[]>([]);
  const [Ids, setIds] = React.useState<ReportIds[]>([]);
  const [savedIdList, setSavedIdList] = React.useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [previewColumn, setPreviewColumn] = useState<ColumnDef<any>[]>([]);
  const router = useRouter();

  const handleChance = (e: any) => {
    const { name, value, typeId } = e.target;
    name === "typeId" && getTypeIdsCallback(type, value, reports.types);

    name === "Ids" &&
      getNewForecastData(
        undefined,
        Ids?.filter((item: any) => item.typeName === "supplier")?.[0]
          ?.list?.filter((type: any) => type.checked === true)
          .map((item: any) => item.Supplier_num) || [],
      );

    setReports((prev: any) => {
      return {
        ...prev,
        ...(name === "typeId"
          ? {
              types: [
                ...value.map((val: any) => {
                  return {
                    typeId: val,
                    ids: [],
                  };
                }),
              ],
            }
          : name === "Ids"
            ? {
                types: [
                  ...prev.types.map((type: any) => {
                    if (type.typeId === typeId) {
                      type.ids = value
                        .map((val: any) => {
                          if (val.typeId === typeId) {
                            return val.id;
                          }
                        })
                        .filter((val: any) => val !== undefined);
                    }
                    return type;
                  }),
                ],
              }
            : {
                [name]: value,
              }),
      };
    });
  };

  async function getReport(id: string | string[]) {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/report/${id}`,
      );
      return await res.json();
    } catch (e: any) {
      console.log("getreport", e.message);
    }
  }

  async function getTypeIdsCallback(
    newTypeList: any,
    typeIds: string[],
    types: any,
  ) {
    try {
      let arr = [];
      for (const type1 of newTypeList.filter((type: any) =>
        typeIds.includes(type.id),
      )) {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/${type1.name}`,
        );
        const data = await res.json();
        arr.push({
          id: type1.id,
          name: type1.name,
          data: data.map((item: any) => {
            return {
              typeId: type1.id,
              typeName: type1.name,
              ...item,
            };
          }),
        });
      }

      const selectedList = types?.map((type: any) => type.ids).flat(1);

      const grouped: any = {};
      if (arr?.[0]?.data) {
        for (const { typeName, ...rest } of [
          ...arr
            .map((item) => item.data)
            .flat(1)
            .map((item) =>
              selectedList.find(
                (id: any) => parseInt(id) === item?.Supplier_num,
              )
                ? { ...item, checked: true }
                : {
                    ...item,
                    checked: false,
                  },
            ),
        ].sort((a, b) => a.typeId - b.typeId)) {
          (grouped[typeName] ??= { typeName, list: [] }).list.push({ ...rest });
        }

        const result: any = Object.values(grouped).sort((a: any, b: any) =>
          a.typeName.localeCompare(b.typeName),
        );
        setIds(result);
        // setIds( arr.length > 0 && arr[0]?.data ? arr
        //     .map(item => item.data).flat(1)
        //     .map(item => selectedList.find(id => parseInt(id) === item.id) ? {...item, checked: true}:{ ...item, checked: false } )
        //   : []);
      }
    } catch (e: any) {
      console.log("getTypeIdsCallback", e.message);
    }
  }

  useEffect(() => {
    setLoading(true);
    getReport(id).then((data) => {
      const typeId = data.map((dt: any, idx: number) => dt.types[idx].typeId);
      const obj: any = {};
      data.forEach((item: any, idx: number) => {
        if (!obj["name"] || !obj["description"]) {
          obj["name"] = item.name;
          obj["description"] = item.description;
          obj["public"] = item.public || false;
        }
        if (!obj["types"]) {
          obj["types"] = [];
        }
        obj["types"].push({
          typeId: item.types[idx].typeId,
          ids: item.types[idx].ids,
        });
      });
      setSavedIdList(obj?.types?.map((type: any) => type.ids).flat(1) || []);
      setReports(obj);
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/type`)
        .then((res) => res.json())
        .then((data) => {
          const savedType = data.map((type: any) => {
            return {
              ...type,
              checked: true,
            };
          });
          setType(savedType);
          Ids.length > 0 && setIds(Ids || []);
          return savedType;
        })
        .then((savedType) => {
          typeId.length > 0 &&
            obj.types !== undefined &&
            getTypeIdsCallback(savedType, typeId, obj.types);
        })
        .then(() => {
          getNewForecastData(
            undefined,
            obj?.types?.map((type: any) => type.ids).flat(1) || [],
          ).then(() => {
            setLoading(false);
          });
        });
    });
  }, [id]);

  function updateReport(data: any) {
    try {
      if (
        data.name === "" ||
        data.description === "" ||
        data.types.length === 0 ||
        data.types.map((item: any) => item.ids).length === 0
      ) {
        console.log("data vide");
        return "";
      }
      setLoading(true);
      const subdomain = domain
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
        ? // eslint-disable-next-line turbo/no-undeclared-env-vars
          domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
        : "bch";

      fetchWithToken(`${process.env.NEXT_PUBLIC_API_URL}/reports/${id}`, {
        method: "PATCH",
        mode: "cors",
        cache: "no-cache",
        credentials: "same-origin",
        subdomain: subdomain,
        headers: {
          "Content-Type": "application/json",
          // "x-tenant-id": subdomain,
        },
        redirect: "follow",
        referrerPolicy: "no-referrer",
        body: JSON.stringify(data),
      })
        .then(() => {
          setLoading(false);
          router.push("/reports");
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (e: any) {
      console.log("updateReport", e.message);
    }
  }

  const getNewForecastData = async (
    range: DateRange | any,
    supplierNumList: string[],
  ) => {
    setLoading(true);
    const res = await fetch(
      `${
        process.env.NEXT_PUBLIC_API_URL
      }/reportView?idList=${supplierNumList.join(",")}`,
      {
        method: "GET",
        cache: "no-cache",
      },
    );
    let { data, futureDates } = await res.json();
    if (!data?.[0]) {
      setPreviewData([]);
      setPreviewColumn([]);
      return;
    }
    const { AllData, tempColumns } = getTableColumnsForEdit(
      range !== undefined && range.from !== undefined && range.to !== undefined
        ? data?.filter((item: any) => {
            const date = new Date(item.date);
            return date >= range?.from && date <= range?.to;
          })
        : data,
      "Item",
    );
    setPreviewData(AllData);
    setPreviewColumn(tempColumns);
  };

  function getTableColumnsForEdit(
    data: any,
    key: string,
  ): { AllData: any[]; tempColumns: ColumnDef<any>[] } {
    let tempColumns: ColumnDef<any>[] = [];
    const ActualData = data
      .filter((item: any) => item.type === "actual")
      .sort((a: any, b: any) =>
        a.date > b.date ? 1 : b.date > a.date ? -1 : 0,
      )
      .map((dt: any) => {
        delete dt.forecast_low;
        delete dt.forecast_high;
        delete dt.type;
        const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
        const forecast = Object.values(dt)[Object.keys(dt).indexOf("forecast")];
        dt[`${date}`] =
          typeof forecast === "string" ? parseInt(forecast) : forecast;
        delete dt.date;
        delete dt.forecast;
        return dt;
      });
    const FutureData = data
      .filter((item: any) => item.type === "future")
      .sort((a: any, b: any) =>
        a.date > b.date ? 1 : b.date > a.date ? -1 : 0,
      )
      .map((dt: any) => {
        delete dt.forecast_low;
        delete dt.forecast_high;
        delete dt.type;
        // delete dt.Item;
        delete dt?.Descript;
        delete dt["Supplier num"];
        delete dt["Supplier name"];
        const date = Object.values(dt)[Object.keys(dt).indexOf("date")];
        const forecast = Object.values(dt)[Object.keys(dt).indexOf("forecast")];
        dt[`${date}`] =
          typeof forecast === "string" ? parseInt(forecast) : forecast;
        delete dt.date;
        delete dt.forecast;
        return dt;
      });
    const DataActual = combineAndReplaceObjectsByKey(ActualData, key).map(
      (obj: any) => {
        const newObj: any = {};
        const objectProps = Object.keys(obj);
        const unknownProps = [
          ...objectProps.slice(0, 4),
          ...objectProps.slice(-6),
        ]; // Get the last ten properties
        unknownProps.forEach((prop) => {
          newObj[prop] = obj[prop];
        });
        return newObj;
      },
    );
    const DataForecast = combineAndReplaceObjectsByKey(FutureData, key);
    const AllData = combineAndReplaceObjectsByKey(
      [...DataActual, ...DataForecast],
      key,
    );
    const firstObject =
      AllData?.[0] && Object.keys(AllData?.[0]).includes("tags")
        ? {
            Item: null,
            tags: null,
            ...AllData?.[0],
          }
        : { ...AllData?.[0] };
    tempColumns = [
      ...tempColumns,
      ...(AllData?.[0] &&
        AllData?.[0]?.Descript &&
        Object.entries(firstObject)
          // ?.sort((a, b) => (a[0] < b[0]) ? 1 : ((b[0] < a[0]) ? -1 : 0))
          ?.filter(([key]) => key !== "Supplier num")
          ?.map(([key, value]: any, index: number) => {
            return {
              accessorKey: key,
              header: ({ column }: any) => {
                return (
                  <div className="w-[100px] text-center">
                    <Button
                      variant="ghost"
                      onClick={() =>
                        index < 3 &&
                        column.toggleSorting(column.getIsSorted() === "asc")
                      }
                      className={
                        index > 8 && key.includes("-")
                          ? "h-[90px] -rotate-90 px-0 text-center text-sky-600"
                          : index > 2 && key.includes("-")
                            ? "h-[90px] -rotate-90 text-center"
                            : "h-[90px] text-center"
                      }
                    >
                      {key.split("_").join(" ")}
                      {index < 3 && <ArrowUpDown className="ml-2 h-4 w-4" />}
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
                    : row.getValue(key);
                return (
                  <div className="w-[100px] text-center">
                    {key === "tags" ? (
                      <div>
                        {value?.[0]?.id &&
                          row?.original?.tags?.map((tag: any) => (
                            <Badge
                              key={tag + Math.random()}
                              className={`mb-1 flex w-fit ${tag.background_color}`}
                            >
                              {tag.name}
                            </Badge>
                          ))}
                      </div>
                    ) : (
                      <div
                        className={
                          index > 8
                            ? `ml-2 w-full text-center font-medium text-sky-600`
                            : index > 2
                              ? `ml-2 w-full text-center font-medium`
                              : "w-[150px] text-left font-medium"
                        }
                      >
                        {rowValue}
                      </div>
                    )}
                  </div>
                );
              },
              ...(key === "tags" &&
                value?.[0]?.id && {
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
    return { AllData, tempColumns };
  }

  return (
    <>
      <div className="mb-6 flex w-full max-w-sm items-center space-x-2 px-9">
        <Label htmlFor="name">{EditTranslation.Name}</Label>
        <Input
          id="name"
          name="name"
          value={reports.name}
          onChange={handleChance}
          placeholder="name"
        />
      </div>
      <div className="mb-6 flex w-full max-w-sm items-center space-x-2 ">
        <Label htmlFor="name">{EditTranslation.Description}</Label>
        <Input
          id="description"
          name="description"
          value={reports.description}
          onChange={handleChance}
          placeholder="Description"
        />
      </div>
      <div className="flex w-full flex-col items-start">
        <div className="grid grid-cols-4 items-start gap-4">
          {type?.filter((item) => item.checked)?.length > 0 && (
            <div className="flex w-full max-w-sm flex-row items-center justify-between gap-2 space-x-2">
              <Label className="w-[150px] text-left">
                {EditTranslation.SelectItems}
              </Label>
              {Ids &&
                Ids?.length > 0 &&
                Ids.map((item, idx) => {
                  return (
                    <div key={idx} className="ml-9 flex w-full flex-row">
                      <CustomFacetedFilter
                        index={idx}
                        title={item.typeName}
                        options={item.list}
                        handleChange={handleChance}
                        setIds={setIds}
                      />
                      {item.list.filter((type: any) => type.checked).length >
                        0 && (
                        <Button
                          variant="ghost"
                          onClick={() => {
                            setIds((prev) => {
                              const next = [...prev];
                              next[idx].list = next[idx].list.map(
                                (type: any) => {
                                  return { ...type, checked: false };
                                },
                              );
                              handleChance({
                                target: {
                                  name: "Ids",
                                  value: next[idx].list
                                    .filter((type: any) => type.checked)
                                    .map((type: any) => {
                                      return {
                                        typeId: type.typeId,
                                        id: type.Supplier_num.toString(),
                                      };
                                    }),
                                  typeId: item.typeId,
                                },
                              });
                              return next;
                            });
                          }}
                          className="h-8 px-2 lg:px-3"
                        >
                          {EditTranslation.Reset}
                          <Cross2Icon className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        <div className="my-7  flex items-center space-x-2">
          <Switch
            checked={reports.public}
            // className='rounded-md border-2 border-gray-400'
            onCheckedChange={(checked) =>
              setReports({ ...reports, public: checked })
            }
            id="make-public"
          />
          <Label htmlFor="make-public">{EditTranslation.Makepublic}</Label>
        </div>
      </div>
      <div className="flex w-full flex-row items-center justify-end">
        <CreateButton
          variant="outline"
          onClick={() => updateReport(reports)}
          Loader={loading}
          icon="add"
          className="m-2 cursor-pointer outline-none"
          disabled={
            !(
              reports.name &&
              reports.description &&
              reports?.types?.filter((type: any) => type?.ids?.length > 0)
                ?.length
            )
          }
          name="Save report"
          link={undefined}
        />
      </div>
      <div className="mt-5 flex min-h-full w-[100%] grid-cols-4 items-start justify-around overflow-auto rounded-lg p-2">
        {previewData?.length && previewColumn?.length ? (
          <PreviewTable
            tableTranslation={tableTranslation}
            data={previewData}
            getNewForecastData={(range: DateRange | undefined) =>
              getNewForecastData(range, savedIdList)
            }
            enableDateForecast
            columns={previewColumn}
            DelEmptyPrev={false}
          />
        ) : loading ? (
          <EmptyPlaceholder>
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {EditTranslation.pleaseWait}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        ) : (
          <EmptyPlaceholder>
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {EditTranslation.emptyData}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              {EditTranslation.checkFilters}
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        )}
      </div>
    </>
  );
};

export default EditReport;
