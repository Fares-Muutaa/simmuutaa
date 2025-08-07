// PaginationControls.tsx
"use client";

import { FC } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "ui";

interface PaginationControlsProps {
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

const PaginationControls: FC<PaginationControlsProps> = ({
  hasNextPage,
  hasPrevPage,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const page = searchParams?.get("page") ?? "1";
  const per_page = searchParams?.get("per_page") ?? "5";

  return (
    <div className="mb-6 flex justify-center gap-2">
      <Button
        variant="secondary"
        disabled={page === "1"}
        onClick={() => {
          router.push(
            `/en/healthsystem/users?page=${Number(page) - 1}&per_page=${per_page}`,
          );
        }}
      >
        prev page
      </Button>

      <div>{page} / 4</div>

      <Button
        variant="secondary"
        disabled={page === "4"}
        onClick={() => {
          router.push(
            `/en/healthsystem/users?page=${Number(page) + 1}&per_page=${per_page}`,
          );
        }}
      >
        next page
      </Button>
    </div>
  );
};

export default PaginationControls;
