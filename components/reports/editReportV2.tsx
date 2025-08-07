"use client";

import { CreateButton } from "@/components/create-button";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { Icons } from "@/components/icons";
import { CustomFacetedFilter2 } from "@/components/reports/custom-faceted-filter2";
import { DataTable } from "@/components/reports/data-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { areObjectsEqual } from "@/utils";
import {
  getFilterData,
  getProductReportView,
  getReportbyId,
} from "@/utils/api";
import fetchWithToken from "@/utils/fetchWithToken";
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu";
import { Cross2Icon } from "@radix-ui/react-icons";
import { ColumnDef } from "@tanstack/react-table";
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
  checkFilters: string;
  emptyData: string;
  pleaseWait: string;
  Pickadate: string;
  DateOperator: string;
  total: string;
  Select: string;
}

const initData = {
  name: "",
  description: "",
  public: false,
  types: [],
  configuration: [],
};

const EditReportV2 = ({
  id,
  domain,
  tableTranslation,
  EditTranslation,
  tagsDictonary,
}: {
  domain: string;
  id: string;
  tableTranslation: tableTranslation;
  EditTranslation: any;
  tagsDictonary: any;
}) => {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedTags, setSelectedTags] = useState([]);
  const [metaData, setmetaData] = useState<any>({});
  const [date, setDate] = React.useState<DateRange | any>({});

  const [reports, setReports] = useState(initData);
  const [data, setData] = useState(initData);
  const [loading, setLoading] = useState<boolean>(false);
  const [previewData, setPreviewData] = useState<any>([]);
  const [previewColumn, setPreviewColumn] = useState<ColumnDef<any>[]>([]);
  const router = useRouter();

  const [FiltersData, setFiltersData] = useState<any>({});

  const handleChance = (e: { target: any }) => {
    const { name, value, typeId } = e.target;
    setData((prev: any) => {
      const next = { ...prev };
      name === "typeId"
        ? (next["types"] = [
            ...value.map((val: any) => {
              return {
                typeId: val,
                ids: [],
              };
            }),
          ])
        : name === "Ids"
          ? (next["types"] = [
              ...(prev.types?.length &&
              prev.types.filter((item: any) => item.typeId === typeId)?.length
                ? prev.types.map((type: any) => {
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
                  })
                : [
                    ...prev.types,
                    {
                      typeId,
                      ids: value
                        .map((val: any) => {
                          if (val.typeId === typeId) {
                            return val.id;
                          }
                        })
                        .filter((val: any) => val !== undefined),
                    },
                  ]),
            ])
          : (next[name] = value);

      if (
        name === "Ids" &&
        next["types"].filter((type: any) => type.ids?.length > 0)?.length > 0
      ) {
        setLoading(true);
        getNewData(
          page,
          rowsPerPage,
          "Item",
          "ASC",
          "",
          selectedTags,
          next["types"]?.filter((item: any) => item?.typeId !== null),
          EditTranslation,
          tagsDictonary,
          date,
        );
      }
      if (
        name === "Ids" &&
        next["types"]?.filter((type: any) => type.ids?.length > 0)?.length === 0
      ) {
        setmetaData({});
        setPreviewData([]);
        setPreviewColumn([]);
      }

      return next;
    });
  };

  function updateReport(data: any) {
    try {
      if (
        data.name === "" ||
        data.description === "" ||
        data.types?.length === 0 ||
        data.types.map((item: any) => item.ids)?.length === 0
      ) {
        console.log("data vide");
        return "";
      }
      const subdomain = domain.endsWith(
        `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`,
      )
        ? // eslint-disable-next-line turbo/no-undeclared-env-vars
          domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
        : "bch";
      setLoading(true);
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
        body: JSON.stringify({
          ...data,
          tenantId: subdomain,
          configuration: data.types.filter(
            (item: any) => item?.typeId !== null || item?.ids !== null,
          ),
          types: data.types.filter(
            (item: any) => item?.typeId !== null || item?.ids !== null,
          ),
        }),
      })
        .then(() => {
          setLoading(false);
          router.push("/reportsV2");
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

  function getNewData(
    page: number = 1,
    rowsPerPage: number = 10,
    sortBy: string = "Item",
    sortDesc: string = "ASC",
    searchValue: string = "",
    tags: number[] = [],
    filters: any,
    addReportTranslation: any,
    tagsDictonary: any,
    range?: any,
  ) {
    getProductReportView(
      domain,
      page,
      rowsPerPage,
      sortBy,
      sortDesc,
      searchValue,
      tags,
      filters,
      addReportTranslation,
      tagsDictonary,
      range,
      false,
      undefined,
    ).then(({ columns, data, metaData }: any) => {
      if (!data?.[0]) {
        setPreviewData([]);
        setPreviewColumn([]);
        setLoading(false);
        return;
      }
      setPreviewColumn(columns);
      setPreviewData(data);
      setmetaData(metaData);
      setPreviewColumn(columns || []);
      // setPage(metaData?.page);
      setRowsPerPage(metaData?.take);
      setLoading(false);
    });
  }

  useEffect(() => {
    const tableNames = ["Buyer", "prod", "ProductType", "ProductSubType"];
    // if (domain.includes("ciusss")) tableNames.push("Supplier");
    if (!domain.includes("ciusss")) tableNames.push("supplier_view");

    setLoading(true);
    getReportbyId(id, domain)
      .then((data) => {
        setData(
          {
            ...data?.[0],
            types: data?.[0].configuration,
          } || initData,
        );
        setReports(
          {
            ...data?.[0],
            types: data?.[0].configuration,
          } || initData,
        );
        data?.[0]?.configuration?.filter((item: any) => item?.typeId !== null)
          ?.length > 0 &&
          getNewData(
            page,
            rowsPerPage,
            "Item",
            "ASC",
            "",
            selectedTags,
            data?.[0]?.configuration?.filter(
              (item: any) => item?.typeId !== null,
            ),
            EditTranslation,
            tagsDictonary,
            date,
          );
        setLoading(false);
        return data?.[0];
      })
      .then((data: any) => {
        tableNames.forEach((tableName) => {
          getFilterData(domain, tableName).then((res: any) => {
            const ids = data?.configuration
              ?.filter((item: any) =>
                item.typeId === tableName.includes("view")
                  ? tableName.replace("_view", "")
                  : tableName,
              )[0]
              ?.ids?.map((it: any) => parseInt(it));
            Array.isArray(res) &&
              setFiltersData((prev: any) => {
                return {
                  ...prev,
                  [tableName.includes("view")
                    ? tableName.replace("_view", "")
                    : tableName]: res
                    ?.sort((a: any, b: any) =>
                      a.name > b.name ? 1 : b.name > a.name ? -1 : 0,
                    )
                    ?.map((item: any) => {
                      if (
                        Array.isArray(ids) &&
                        ids.includes(parseInt(item?.id))
                      )
                        return { ...item, checked: true };
                      return { ...item, checked: false };
                    }),
                };
              });
          });
        });
      });
  }, [id, domain]);

  return (
    <div className="">
      <div className="mb-6 flex w-full max-w-sm items-center space-x-2">
        <Label htmlFor="name" className="w-[150px]">
          {EditTranslation.Name}
        </Label>
        <Input
          id="name"
          name="name"
          value={data.name}
          onChange={handleChance}
          placeholder="name"
        />
      </div>
      <div className="mb-6 flex w-full max-w-sm items-center space-x-2 ">
        <Label htmlFor="description" className="w-[150px]">
          {EditTranslation.Description}
        </Label>
        <Input
          id="description"
          name="description"
          value={data.description}
          onChange={handleChance}
          placeholder="Description"
        />
      </div>
      <div className="flex w-full flex-col items-start">
        {FiltersData && (
          <div className="flex w-full max-w-sm flex-row items-center justify-between gap-2 space-x-2">
            <Label className="mb-3 w-[150px] pr-3 text-left">
              {EditTranslation.SelectItems}
            </Label>
            {Object.entries(FiltersData).map(([key, value]: any, idx) => {
              return Array.isArray(value) ? (
                <div
                  key={idx}
                  className="ml-12 flex h-[70px] w-full flex-row flex-wrap items-start justify-start"
                >
                  <CustomFacetedFilter2
                    index={key}
                    title={EditTranslation[key]}
                    options={value}
                    handleChange={handleChance}
                    setIds={setFiltersData}
                  />
                  {value.filter((type: any) => type.checked)?.length > 0 && (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setFiltersData((prev: any) => {
                          const next = { ...prev };
                          next[key] = next[key].map((type: any) => {
                            return { ...type, checked: false };
                          });
                          handleChance({
                            target: {
                              name: "Ids",
                              value: next[key]
                                .filter((type: any) => type.checked)
                                .map((type: any) => {
                                  return {
                                    typeId: key,
                                    id: type?.id?.toString(),
                                  };
                                }),
                              typeId: key,
                              typeName: key,
                            },
                          });
                          return next;
                        });
                        // setLoading(false);
                      }}
                      className="h-8 px-2 lg:px-3"
                    >
                      {EditTranslation.Reset}
                      <Cross2Icon className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </div>
              ) : (
                ""
              );
            })}
          </div>
        )}

        <div className="flex w-[100%] flex-row items-center justify-between">
          <div className="my-7 flex items-center space-x-2">
            <Switch
              checked={data.public}
              // className='rounded-md border-2 border-gray-400'
              onCheckedChange={(checked) =>
                setData({ ...data, public: checked })
              }
              id="make-public"
            />
            <Label htmlFor="make-public">{EditTranslation.Makepublic}</Label>
          </div>
          <div className="flex w-full flex-row items-center justify-end">
            {loading ? (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              ""
            )}
            <CreateButton
              variant="outline"
              onClick={() => updateReport(data)}
              Loader={loading}
              icon="add"
              className="m-2 cursor-pointer outline-none"
              disabled={areObjectsEqual(reports, data) || loading}
              name={EditTranslation.Savereport}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {EditTranslation.total}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metaData?.itemCount
                ?.toString()
                .replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1 ") || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-5 grid min-h-full w-full grid-cols-1 items-start justify-center overflow-auto rounded-lg p-2">
        {previewData?.length && previewColumn?.length ? (
          <DataTable
            columns={previewColumn}
            data={previewData}
            meta={metaData}
            page={page || 1}
            domain={domain.replace("%3A", ":")}
            pageSizeOptions={[5, 10, 20, 30, 40, 50]}
            pageSize={rowsPerPage}
            initialState={{
              pagination: {
                paginationModel: { page: page - 1, pageSize: rowsPerPage },
              },
            }}
            onPaginationModelChange={(model: {
              page: number;
              pageSize: number;
            }): void => {
              setPage(model.page + 1);
              setRowsPerPage(model.pageSize);
              setLoading(true);
              getNewData(
                model.page + 1,
                model.pageSize,
                "Item",
                "ASC",
                "",
                selectedTags,
                data?.configuration,
                EditTranslation,
                tagsDictonary,
                date,
              );
            }}
            hasPreviousPage={metaData?.hasPreviousPage || false}
            hasNextPage={metaData?.hasNextPage || false}
            paginationMode="server"
            scrollbarSize={0}
            getNewData={getNewData}
            tableTranslation={tableTranslation}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            loading={loading}
            setLoading={setLoading}
            tagsDictonary={tagsDictonary}
            filters={data?.configuration}
            addReportTranslation={EditTranslation}
            enableDateForecast
            DelEmptyPrev={false}
            date={date}
            setDate={setDate}
          />
        ) : loading ? (
          <EmptyPlaceholder className="min-w-[500px]">
            <EmptyPlaceholder.Icon name="info" />
            <EmptyPlaceholder.Title>
              {EditTranslation.pleaseWait}
            </EmptyPlaceholder.Title>
            <EmptyPlaceholder.Description>
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            </EmptyPlaceholder.Description>
          </EmptyPlaceholder>
        ) : (
          <EmptyPlaceholder className="min-w-[500px]">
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
    </div>
  );
};

export default EditReportV2;
