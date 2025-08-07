"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
// import { Separator } from "../ui/separator"
import Link from "next/link";
import { useRouter } from "next/navigation";

const data = [
  {
    title: "Your call has been confirmed.",
    description: "1 hour ago",
  },
  {
    title: "You have a new message!",
    description: "1 hour ago",
  },
  {
    title: "Your subscription is expiring soon!",
    description: "2 hours ago",
  },
];
type MessagePayload = {
  body: {
    userid: string;
    body: string;
    id: number;
    createdAt: string;
  };
};
type MessageCreated = {
  title: string;
  body: string;
  id: number;
  link: string;
  variant: string;
  structure: string;
  createdAt: string;
};

type CardProps = React.ComponentProps<typeof Card> & {
  notifications: MessageCreated[];
  checked: boolean;
  setchecked: React.Dispatch<React.SetStateAction<boolean>>;
  handleCheckedChange: (newValue: any) => void;
  notdisturbe: boolean;
};

export function CardDemo({ className, ...props }: CardProps) {
  const { checked, notdisturbe, setchecked } = props;
  const router = useRouter();

  // const handleSwitchChange = () => {
  //   handleCheckedChange(!checked);
  // };

  const handleSwitchChange = async () => {
    setchecked(!checked);
    try {
      const response = await fetch(
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        process.env.NEXT_PUBLIC_API_URL + "/users/26",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ NotDisturbe: !notdisturbe }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to update notification settings.");
      }
      router.refresh();

      // Handle the successful update
      console.log("Notification settings updated successfully.");
    } catch (error) {
      console.error("Error updating notification settings:", error);
      // Display an error toast or handle the error in another way
    }
  };
  function getTimeAgo(input: string | Date): string {
    const date = input instanceof Date ? input : new Date(input);
    const now = new Date();

    const elapsedMilliseconds = now.getTime() - date.getTime();
    const elapsedSeconds = Math.floor(elapsedMilliseconds / 1000);

    if (elapsedSeconds < 5) {
      return "Just now";
    } else if (elapsedSeconds < 60) {
      return `${elapsedSeconds} seconds ago`;
    } else if (elapsedSeconds < 3600) {
      const minutes = Math.floor(elapsedSeconds / 60);
      return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
    } else if (elapsedSeconds < 86400) {
      const hours = Math.floor(elapsedSeconds / 3600);
      return `${hours} hour${hours === 1 ? "" : "s"} ago`;
    } else {
      const days = Math.floor(elapsedSeconds / 86400);
      return `${days} day${days === 1 ? "" : "s"} ago`;
    }
  }
  function timeAgo(input: string | Date) {
    const date = input instanceof Date ? input : new Date(input);
    date.setHours(date.getHours() - 1);

    const formatter = new Intl.RelativeTimeFormat("en");
    const ranges: { [key: string]: number } = {
      year: 3600 * 24 * 365,
      month: 3600 * 24 * 30,
      week: 3600 * 24 * 7,
      day: 3600 * 24,
      hour: 3600,
      minute: 60,
      second: 1,
    };
    const secondsElapsed = (date.getTime() - Date.now()) / 1000;

    for (const key in ranges) {
      if (ranges.hasOwnProperty(key)) {
        const rangeKey = key as Intl.RelativeTimeFormatUnit;
        if (
          ranges[rangeKey as keyof typeof ranges] < Math.abs(secondsElapsed)
        ) {
          const delta =
            secondsElapsed / ranges[rangeKey as keyof typeof ranges];
          return formatter.format(Math.round(delta), rangeKey);
        }
      }
    }
  }

  console.log(getTimeAgo("2023-05-26T18:44:56.688Z"));

  return (
    <Card className={cn("w-[380px]", className)} {...props}>
      <CardHeader>
        <div className="grid grid-cols-2">
          <div>
            <CardTitle>Notifications</CardTitle>
          </div>

          <div className=" flex ">
            <div className="flex-1 space-y-1">
              {/* <p className="text-sm font-medium leading-none">
              Push Notifications
            </p> */}
              <p className="text-sm text-muted-foreground">Do not disturbe</p>
            </div>
            <Switch
              checked={notdisturbe}
              onCheckedChange={handleSwitchChange}
            />

            {/* <Switch checked={checked} onCheckedChange={handleSwitchChange} /> */}
          </div>
        </div>

        {/* <CardDescription>You have 3 unread messages.</CardDescription> */}
      </CardHeader>
      <CardContent className="grid gap-4">
        <hr></hr>

        <h4 className="scroll-m-20 text-base font-semibold tracking-tight">
          important
        </h4>
        <div className=" grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0">
          <span className="flex h-2 w-2 translate-y-1 rounded-full bg-sky-500" />
          <div className="space-y-1">
            <p className="text-sm font-medium leading-none">new forecast</p>
            <p className="text-sm text-muted-foreground">product forecast</p>
          </div>
        </div>
        {/* <hr></hr> */}
        <h4 className="scroll-m-20 text-base	 font-semibold tracking-tight">
          latest notifications
        </h4>
        <div>
          {props.notifications.map((notification, id) => (
            <div
              key={id}
              className="mb-4 grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0"
            >
              <span className="flex h-2 w-2 translate-y-1 rounded-full bg-sky-500" />
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">
                  {notification.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {notification.body}
                </p>
                <p className="text-sm text-muted-foreground">
                  {timeAgo(notification.createdAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <div className="my-4 w-full justify-center border-t">
          {/* <Button className="w-full">
          <Check className="mr-2 h-4 w-4" /> Mark all as read
        </Button> */}
          <p className="mt-2 flex justify-center  leading-7">
            <Link
              prefetch={false}
              href="/dashboard/notification"
              className="text-lg font-semibold  hover:underline"
            >
              display all
            </Link>
          </p>
        </div>
      </CardFooter>
    </Card>
  );
}
