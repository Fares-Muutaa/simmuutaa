import { Icons } from "@/components/icons";
import React from "react";

const LoadingPage = () => {
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <h2 className="mb-4 text-2xl font-semibold">Loading...</h2>
      <Icons.spinner className="h-8 w-8 animate-spin" />
    </div>
  );
};

export default LoadingPage;
