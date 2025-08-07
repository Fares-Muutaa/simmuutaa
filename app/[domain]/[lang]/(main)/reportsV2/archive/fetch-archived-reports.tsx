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

interface ReportsArchiveProps {
  lang: string;
  domain: string;
  ArchiveDetails: {
    Header: string;
    HeaderText: string;
    show: string;
    ArchiveReport: string;
  };
  AlertActionTranslation: any;
  ReportActionTranslation: any;
}
export function FetchArchiveReports({
  domain,
  lang,
  ArchiveDetails,
  AlertActionTranslation,
  ReportActionTranslation,
}: ReportsArchiveProps) {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [dialog, setDialog] = useState(false);
  const [publicReport, setPublicReport] = useState(false);
  // const [onlyMyReport, setOnlyMyReport] = useState(false);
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
    getReports(subdomain, userIdForFetch, true)
      .then((data: any) => {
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
  }, [subdomain]);

  const handleDialog = (id: string, name: string) => {
    setDialog(!dialog);
    setActionId(id);
    setActionName(name);
  };

  function ReportAction(id: string, actionName: string) {
    try {
      if (actionName === "delete") {
        fetchWithToken(`${process.env.NEXT_PUBLIC_API_URL}/reports/${id}`, {
          method: "DELETE",
        }).then(() => {
          console.log(`${id} deleted`);
          window.location.reload();
        });
      } else if (actionName === "desarchive") {
        fetchWithToken(
          `${process.env.NEXT_PUBLIC_API_URL}/archivedReport/${id}`,
          {
            method: "PATCH",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
              "Content-Type": "application/json",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({
              archive: false,
            }),
          },
        ).then(() => {
          console.log(`${id} Desarchived`);
          window.location.reload();
        });
      }
    } catch (e: any) {
      console.log("reportAction", e.message); //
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
          <Label htmlFor="public-report">{ArchiveDetails.show} </Label>
        </div>
      </div>
      <div className="-mx-4 mt-8 sm:-mx-0">
        <div className="divide-y divide-border rounded-md border">
          {reports?.length ? (
            filteredReports
              ?.sort((a: any, b: any) =>
                a.modified < b.modified ? 1 : b.modified < a.modified ? -1 : 0,
              )
              ?.map((report: any, id: number) => (
                <ReportItem
                  report={report}
                  key={id}
                  linkBase={`/${lang}/reportsV2`}
                  reportAction={(id: string, actionName: string) =>
                    handleDialog(id, actionName)
                  }
                  ReportActionTranslation={ReportActionTranslation}
                >
                  <ActionAlertDialog
                    actionName={actionName}
                    open={dialog}
                    setOpen={setDialog}
                    title={ReportActionTranslation.ActionAlert[actionName]}
                    id={actionId}
                    ReportAction={ReportAction}
                    AlertActionTranslation={AlertActionTranslation}
                  />
                </ReportItem>
              ))
          ) : (
            <EmptyPlaceholder>
              <EmptyPlaceholder.Icon name="post" />
              <EmptyPlaceholder.Title>
                {ArchiveDetails.Header}
              </EmptyPlaceholder.Title>
              <EmptyPlaceholder.Description>
                {ArchiveDetails.HeaderText}
              </EmptyPlaceholder.Description>
              <CreateButton
                variant="outline"
                name={ArchiveDetails.ArchiveReport}
                link="/reportsV2"
              />
            </EmptyPlaceholder>
          )}
        </div>
      </div>
    </div>
  );
}
