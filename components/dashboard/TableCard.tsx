import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import * as React from "react";
import { DashboardDataTable } from "@/components/dashboard/data-table";

export function TableCard({
  title,
  chartRef,
  description,
  hasData,
  data,
  columns,
  noDataMessage,
  domain,
  meta,
  pageSize,
  page,
  hasPreviousPage,
  hasNextPage,
  onPaginationModelChange,
  tableTranslation,
  getNewData,
  setSelectedTags,
  selectedTags,
  loading,
  setLoading,
  tagsDictonary,
  paginationMode,
}: any) {
  return (
    <Card
      ref={chartRef}
      id={`${title?.split(" ").join("_")}`}
      className="m-2 h-full w-full"
    >
      <CardHeader className="my-0 flex flex-row items-center justify-between">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <DashboardDataTable
            data={data}
            columns={columns}
            domain={domain}
            meta={meta}
            pageSize={pageSize}
            page={page}
            hasPreviousPage={hasPreviousPage}
            hasNextPage={hasNextPage}
            onPaginationModelChange={onPaginationModelChange}
            tableTranslation={tableTranslation}
            getNewData={getNewData}
            loading={loading}
            setLoading={setLoading}
            tagsDictonary={tagsDictonary}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            paginationMode={paginationMode}
          />
        ) : (
          <p>{noDataMessage}</p>
        )}
      </CardContent>
    </Card>
  );
}
