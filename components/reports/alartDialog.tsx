"use client";

import * as AlertDialog from "@radix-ui/react-alert-dialog";

interface ReportItemProps {
  AlertActionTranslation: {
    Header: string;
    Description: string;
    DescriptionAr: string;
    DescriptionDeAr: string;
    Description2: string;
    DescriptionExtra: string;
    Yes: string;
    type: string;
    Delete: string;
    Cancel: string;
    ActionAlert?: any;
    [key: string]: any;
  };

  [key: string]: any;
}

export default function ActionAlertDialog({
  actionName,
  title,
  open,
  setOpen,
  id,
  ReportAction,
  AlertActionTranslation,
}: Readonly<ReportItemProps>) {
  const handleAction = (id: string, actionName: string) => {
    ReportAction(id, actionName);
  };
  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Portal>
        {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
        <AlertDialog.Overlay className="data-[state=open]:animate-overlayShow fixed inset-0 bg-slate-800/10" />
        {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
        <AlertDialog.Content
          // onEscapeKeyDown={() => setOpen(false)}
          // onFocusOutside={() => setOpen(false)}
          //  eslint-disable-next-line tailwindcss/no-custom-classname
          className="data-[state=open]:animate-contentShow fixed left-[50%] top-[50%] max-h-[85vh] w-[90vw] max-w-[500px] translate-x-[-50%] translate-y-[-50%] rounded-[6px] bg-white p-[25px] shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none"
        >
          <AlertDialog.Title className="text-lg text-red-600">
            {AlertActionTranslation.Header}
          </AlertDialog.Title>
          <AlertDialog.Description className="mb-5 mt-4 text-[15px] leading-normal text-indigo-950">
            {actionName === "archive"
              ? AlertActionTranslation.DescriptionAr
              : actionName === "desarchive"
                ? AlertActionTranslation.DescriptionDeAr
                : AlertActionTranslation.Description}{" "}
            {AlertActionTranslation.Description2} {title}{" "}
            {AlertActionTranslation.DescriptionExtra}
          </AlertDialog.Description>
          <div className="flex justify-end gap-[25px]">
            <AlertDialog.Cancel asChild>
              <button className="inline-flex h-[35px] items-center justify-center rounded-[4px] bg-indigo-200 px-[15px] font-medium leading-none text-indigo-950 outline-none hover:bg-indigo-400 focus:shadow-[0_0_0_2px] focus:shadow-indigo-500">
                {AlertActionTranslation.Cancel}
              </button>
            </AlertDialog.Cancel>
            <AlertDialog.Action asChild>
              <button
                className="inline-flex h-[35px] items-center justify-center rounded-[4px] bg-red-500 px-[15px] font-medium leading-none text-white outline-none
                            hover:bg-red-500 focus:shadow-[0_0_0_2px] focus:shadow-red-700"
                onClick={() => handleAction(id, actionName)}
              >
                {AlertActionTranslation.Yes} {title}{" "}
                {AlertActionTranslation.type}
              </button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
