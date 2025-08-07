import { Icons } from "@/components/icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

interface ReportItemProps {
  report: Pick<
    "id" | "name" | "archive" | "description" | "published" | "modified",
    any
  >;
  linkBase: string;
  ReportActionTranslation: {
    Open: string;
    Edit: string;
    Archive: string;
    Desarchive: string;
    Delete: string;
  };
  [key: string]: any;
}

export function ReportItem({
  report,
  reportAction,
  linkBase,
  ReportActionTranslation,
  children,
}: ReportItemProps) {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="grid gap-1">
        <Link
          href={`${linkBase}/${report.id}`}
          className="font-semibold hover:underline"
        >
          {report.name}
        </Link>
        <div>
          <p className="text-sm text-muted-foreground">{report.description}</p>
          <p className="text-sm text-muted-foreground">
            {formatDate(report.modified)}
          </p>
        </div>
      </div>
      <></>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors hover:bg-muted">
          <Icons.ellipsis className="h-4 w-4" />
          <span className="sr-only">{ReportActionTranslation.Open}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Link href={`${linkBase}/${report.id}`} className="flex w-full">
              {ReportActionTranslation.Open}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link
              href={`${linkBase}/addReport/${report.id}`}
              className="flex w-full"
            >
              {ReportActionTranslation.Edit}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {!report.archive ? (
            <DropdownMenuItem
              onSelect={() => reportAction(report.id, "archive")}
              className="flex cursor-pointer items-center"
            >
              {ReportActionTranslation.Archive}
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              onSelect={() => reportAction(report.id, "desarchive")}
              className="flex cursor-pointer items-center"
            >
              {ReportActionTranslation.Desarchive}
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="flex cursor-pointer items-center text-destructive focus:text-destructive"
            onSelect={() => reportAction(report.id, "delete")}
          >
            {ReportActionTranslation.Delete}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {children}
    </div>
  );
}

ReportItem.Skeleton = function ReportItemSkeleton() {
  return (
    <div className="p-4">
      <div className="space-y-3">
        <Skeleton className="h-5 w-2/5" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
};
