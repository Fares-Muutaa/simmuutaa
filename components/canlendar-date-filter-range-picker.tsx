import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

export function CanlendarDateFilterRangePicker({
  className,
  className2,
  date,
  setDate,
  translation,
  placeholder = "Select date range",
  ...props
}: any) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "h-fit w-[300px] justify-start py-2 text-left font-normal",
              !date && "text-muted-foreground",
              className2,
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <>
                <span className="hidden h-fit py-2 text-sm font-medium lg:inline-flex">
                  {translation?.Selectdaterange || placeholder}
                </span>
                <span className="inline-flex lg:hidden">
                  {translation?.Select}
                </span>
              </>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[600px] p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
            // captionLayout="dropdown-buttons"
            fromYear={2019}
            toYear={new Date().getFullYear()}
            {...props}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
