"use client";

import { DashboardNav } from "@/components/nav";
import React from "react";

export default function DashboardAside({
  defaultSidebarNav,
  lang,
  domain,
}: any) {
  return <DashboardNav items={defaultSidebarNav} />;
}
