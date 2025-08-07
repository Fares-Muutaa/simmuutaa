"use client";

import { CreateButton } from "@/components/create-button";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import Loader from "@/components/loader";
import { ReportItem } from "@/components/report-item";
import ActionAlertDialog from "@/components/reports/alartDialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getReports } from "@/utils/api";
import fetchWithToken from "@/utils/fetchWithToken";
import { useEffect, useState } from "react";

interface ReportsProps {
  lang: string;
  domain: string;
  ReportsDetails: {
    Header: string;
    HeaderText: string;
    show: string;
    AddReport: string;
  };
  ReportActionTranslation: {
    Open: string;
    Edit: string;
    Archive: string;
    Desarchive: string;
    Delete: string;
    ActionAlert: any;
  };
  AlertActionTranslation: {
    Header: string;
    Description: string;
    Description2: string;
    DescriptionExtra: string;
    DescriptionAr: string;
    DescriptionDeAr: string;
    Yes: string;
    type: string;
    Delete: string;
    Cancel: string;
    ActionAlert: any;
    [key: string]: any;
  };
}

export function FetchDataReports({
  lang,
  domain,
  ReportsDetails,
  ReportActionTranslation,
  AlertActionTranslation,
}: ReportsProps) {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [open, setOpen] = useState(false);
  const [publicReport, setPublicReport] = useState(false);
  const [actionId, setActionId] = useState("");
  const [actionName, setActionName] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const subdomain = domain
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    .endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "ciusss";
  useEffect(() => {
    const userIdForFetch =
      typeof window !== "undefined" ? localStorage.getItem("userId") : "";
    getReports(subdomain, userIdForFetch, false)
      .then((data) => {
        setReports(data);
        setFilteredReports(data);
        setIsLoading(false);
      })
      .finally(() => {
        setIsLoading(false);
      });
    return () => {
      setReports([]);
      setFilteredReports([]);
    };
  }, [ReportsDetails, subdomain]);

  const handleDialog = (id: string, name: string) => {
    setActionId(id);
    setActionName(name);
    setOpen(true);
  };
  function ReportAction(id: string, actionName: string) {
    try {
      if (actionName === "delete") {
        fetchWithToken(`${process.env.NEXT_PUBLIC_API_URL}/reports/${id}`, {
          method: "DELETE",
          mode: "cors",
          cache: "no-cache",
          credentials: "same-origin",
          subdomain: subdomain,
          headers: {
            // "x-tenant-id": subdomain,
            "Content-Type": "application/json",
          },
          redirect: "follow",
          referrerPolicy: "no-referrer",
        }).then(async () => {
          window.location.reload();
        });
      } else if (actionName === "archive") {
        fetchWithToken(
          `${process.env.NEXT_PUBLIC_API_URL}/archivedReport/${id}`,
          {
            method: "PATCH",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            subdomain: subdomain,
            headers: {
              // "x-tenant-id": subdomain,
              "Content-Type": "application/json",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({
              archive: true,
            }),
          },
        ).then(() => {
          console.log(`${id} Archived`);
          window.location.reload();
        });
      }
    } catch (e: any) {
      console.log("ReportAction", e.message);
    }
  }

  return (
    <div>
      {isLoading && (
        <Loader
          size={8}
          className="pointer-events-none absolute top-[120px] h-8 w-8 -translate-y-1/3 lg:right-[12vw]  2xl:right-[16vw]"
          color={undefined}
        />
      )}
      <div className="flex w-[40%] flex-row items-center justify-between">
        <div className="flex items-center space-x-2">
          <Switch
            checked={publicReport}
            // className='rounded-md border-2 border-gray-400'
            onCheckedChange={(checked) => {
              setPublicReport(checked);
              setFilteredReports(
                reports.filter((report: any) => {
                  if (checked) {
                    return report.public === true;
                  } else {
                    return report;
                  }
                }),
              );
            }}
            id="public-report"
          />
          <Label htmlFor="public-report"> {ReportsDetails.show} </Label>
        </div>
      </div>
      <div className="-mx-4 mt-8 sm:-mx-0">
        <div className="divide-y divide-border rounded-md border">
          {reports?.length ? (
            filteredReports
              ?.sort((a: any, b: any) =>
                a.modified < b.modified ? 1 : b.modified < a.modified ? -1 : 0,
              )
              ?.map((report, id) => (
                <ReportItem
                  ReportActionTranslation={ReportActionTranslation}
                  report={report}
                  linkBase={`/${lang}/reportsV2`}
                  key={id}
                  reportAction={(id: string, actionName: string) => {
                    handleDialog(id, actionName);
                  }}
                >
                  <ActionAlertDialog
                    AlertActionTranslation={AlertActionTranslation}
                    actionName={actionName}
                    title={ReportActionTranslation.ActionAlert[actionName]}
                    open={open}
                    setOpen={setOpen}
                    id={actionId}
                    ReportAction={ReportAction}
                  />
                </ReportItem>
              ))
          ) : (
            <EmptyPlaceholder>
              <EmptyPlaceholder.Icon name="post" />
              <EmptyPlaceholder.Title>
                {ReportsDetails.Header}
              </EmptyPlaceholder.Title>
              <EmptyPlaceholder.Description>
                {ReportsDetails.HeaderText}
              </EmptyPlaceholder.Description>
              <CreateButton
                variant="outline"
                name={ReportsDetails.AddReport}
                link="reportsV2/addReport"
              />
            </EmptyPlaceholder>
          )}
        </div>
      </div>
    </div>
  );
}
