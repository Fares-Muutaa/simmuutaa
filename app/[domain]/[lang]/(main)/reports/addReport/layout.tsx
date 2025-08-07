import React from "react";

interface addReportProps {
  children?: React.ReactNode;
}
export default function Layout({ children }: addReportProps) {
  return (
    <>
      <main className="flex-1 pb-8">{children}</main>
    </>
  );
}
