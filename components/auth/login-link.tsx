"use client";

import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function LoginLink() {
  const [isLocalStorageDeleted, setIsLocalStorageDeleted] = useState(false);
  useEffect(() => {
    // Check if 'identityId' is deleted from local storage
    const isDeleted = localStorage.getItem("userId") === null;
    setIsLocalStorageDeleted(isDeleted);
  }, []);

  useEffect(() => {
    if (isLocalStorageDeleted) {
      console.log("Local storage item deleted successfully");
    } else {
      console.log("Failed to delete local storage item");
    }
  }, [isLocalStorageDeleted]);

  // Rest of your component code...

  return (
    <Link
      href="/"
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "absolute left-4 top-4 md:left-8 md:top-8",
      )}
    >
      <>
        <Icons.chevronLeft className="mr-2 h-4 w-4" />
        Back
      </>
    </Link>
  );
}
