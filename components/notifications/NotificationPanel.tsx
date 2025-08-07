"use client";
import { io } from "socket.io-client";
import * as React from "react";
import { useEffect, useState } from "react";
import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
// import { CardDemo } from "./notification/Cardnotification"

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CardDemo } from "./Cardnotification";
import { toast } from "@/hooks/use-toast";
import { Notification } from "@/app/[domain]/[lang]/(main)/dashboard/notification/page";

// const socket = io(process.env.NEXT_PUBLIC_API_URL+'/notification');
type Checked = DropdownMenuCheckboxItemProps["checked"];
type MessagePayload = {
  body: {
    userid: string;
    body: string;
    id: number;
    createdAt: string;
  };
};
type MessageCreated = {
  createdAt: string;
  title: string;
  body: string;
  id: number;
  link: string;
  variant: string;
  structure: string;
};
type SwitchDoNotDisturbe = {
  notdisturbe: boolean;
  notificationData: Notification[];
};

export function DropdownMenuCheckboxes({
  notdisturbe,
  notificationData,
}: SwitchDoNotDisturbe) {
  const [showStatusBar, setShowStatusBar] = React.useState<Checked>(true);
  const [showActivityBar, setShowActivityBar] = React.useState<Checked>(false);
  const [showPanel, setShowPanel] = React.useState<Checked>(false);
  const [socketId, setSocketId] = useState<string>("");
  const [messages, setMessages] = useState<MessagePayload[]>([]);
  const [notification, setNotification] = useState<Notification[]>([]);
  const [checked, setchecked] = useState<boolean>(notdisturbe);
  const [ischecked, issetchecked] = useState<boolean>(false);
  const [disableNotifications, setDisableNotifications] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = React.useState<boolean>(false);
  const router = useRouter();
  const handleCheckedChange = (newValue: boolean) => {
    setchecked(newValue);
  };
  // useEffect(() => {
  //   socket.on('connect', () => {
  //     console.log('Connected new user!');
  //   });

  //   socket.on('onMessage', (newMessage) => {
  //     console.log('onMessage event received!');
  //    console.log(newMessage);

  //  if(newMessage.body.structure=='alerts'){
  //     toast({
  //         variant: "destructive",
  //         title: "Uh oh! Something went wrong.",
  //         description: ` ${newMessage.body.body}`,
  //         action: <Link href="/notifcation" className="hidden items-center space-x-2 md:flex">more details</Link>,
  //       })
  //  }else if(newMessage.body.structure=='simple'){
  //     toast({
  //         description: `${newMessage.body.body}`,
  //       })
  //  }

  // });
  // socket.on('newPrivateMessage', (privateMessage) => {

  //   // setMessages((prev) => [...prev, newMessage]);
  // });
  // socket.on('oncreatedNotification', (oncreatedNotification : MessageCreated) => {
  //   setIsDeleteLoading(true)
  //     if(oncreatedNotification.variant==='alerts' && checked ===false){
  //       if(checked===false){

  //         checked === false &&  toast({
  //           variant: "destructive",
  //           title: "Uh oh! Something went wrong.",
  //           description: ` ${oncreatedNotification.body}`,
  //           action: <Link href="/notifcation" className="hidden items-center space-x-2 md:flex">more details</Link>
  //         })
  //       }

  //    }else
  //     if(oncreatedNotification.variant==='information'  && checked === false){
  //    if(checked === false){
  //     console.log("tost send");
  //     checked === false &&  toast({

  //       title: ` ${oncreatedNotification.title}`,
  //       description: ` ${oncreatedNotification.body}`,
  //       })
  //    }

  //     }

  //   setNotification((prevNotifications) => {
  //     // Check if a notification with the same ID already exists in the state
  //     const isDuplicate = prevNotifications.some(
  //       (notification) => notification.id === oncreatedNotification.id
  //     );

  //     // Add the new notification only if it's not a duplicate
  //     if (!isDuplicate) {
  //       return [...prevNotifications, oncreatedNotification];
  //     }

  //     return prevNotifications;
  //   });

  //     // setMessages((prev) => [...prev, newMessage]);
  //   });

  //   return () => {
  //     console.log('Unregistering Events...');
  //     socket.off('connect');
  //     socket.off('onMessage');
  //     socket.off('oncreatedNotification');
  //     socket.off('newPrivateMessage');

  //   };
  // }, [checked]);

  const data = notificationData.filter((o) => !o.read);
  const Notification: any = data.slice(0, 5);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center	">
          <Bell fill="white" color="black" className="mr-4 h-6  w-6" />
          {/* <FontAwesomeIcon icon={faBell} color="black" className="h-6 w-6  mr-2" /> */}
          {data.length > 0 && (
            <div
              className="absolute flex
            h-4 w-3 items-center justify-center
            rounded bg-red-500	p-1 text-white"
            >
              {data.length}
            </div>
          )}
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="mr-[250px] w-[90px]">
        <CardDemo
          checked={checked}
          notdisturbe={notdisturbe}
          setchecked={setchecked}
          handleCheckedChange={handleCheckedChange}
          notifications={Notification}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
