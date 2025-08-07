"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  TableBody,
  Table,
} from "@/components/ui/table";
import { DashboardHeader } from "@/components/ui/header";
import { Home } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DashboardShell } from "@/components/ui/shell";
import { CreateButton } from "@/components/create-button";
import axiosInstance from "@/utils/fetchwithaxios";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Locale } from "@/i18n-config";

// Votre objet de données

export default function FileExplorer({
  params,
}: {
  params: { table: string; lang: Locale; domain: string };
}) {
  const [path, setPath] = useState([]);
  const [dataObj, setDataObj] = useState({});
  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";
  const fetchFiles = async (path) => {
    const folderPath = path.join("/");

    const response = await axiosInstance.get(
      `${process.env.NEXT_PUBLIC_API_URL}/data-management/list-objects/dmtwo/${folderPath}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...(subdomain && { "x-tenant-id": subdomain }),
        },
      },
    );
    console.log("folderPath", folderPath);
    const objects = response.data.objects.reduce((acc, obj) => {
      const parts = obj.Key.split("/");
      const name = parts.pop();
      console.log(obj.Key);
      const type = name.includes(".") ? "File" : "Folder";
      console.log(type);
      // Create the folder structure
      let currentLevel = acc;
      for (let part of parts) {
        if (!currentLevel[part]) {
          currentLevel[part] = {};
        }
        currentLevel = currentLevel[part];
      }

      // Add the file to the correct place in the structure
      currentLevel[name] = {
        ...obj,
        type,
        path: obj.Key, // Use the full Key as the path
        name,
      };

      return acc;
    }, {});
    setDataObj(objects);
    console.log(objects);
  };
  useEffect(() => {
    fetchFiles(path);
  }, [path]);

  const getCurrentFolder = () => {
    return path.reduce((obj, key) => obj[key], dataObj);
  };

  const navigateTo = (key) => {
    setPath([...path, key]);
  };

  const navigateUpTo = (index) => {
    setPath(path.slice(0, index + 1));
  };

  const isFolder = (key) => {
    return getCurrentFolder()[key].type !== "File";
  };
  const navigateHome = () => {
    setPath([]);
  };
  const handleFileClick = async (key) => {
    //const encodedFileKey = key.replace(/\//g, '%2F');
    if (isFolder(key)) {
      navigateTo(key);
    } else {
      const file = getCurrentFolder()[key];
      const response = await axiosInstance.get(
        `${process.env.NEXT_PUBLIC_API_URL}/data-management/presigned-url/dmtwo/${file.path.replace(/\//g, "%2F")}`,
        {
          headers: {
            "Content-Type": "application/json",
            ...(subdomain && { "x-tenant-id": subdomain }),
          },
        },
      );
      const url = response.data.url;
      window.open(url, "_blank");
    }
  };
  return (
    <DashboardShell>
      <DashboardHeader
        heading={"File Browser"}
        text={"S3 File Browser Dashboard"}
      >
        <CreateButton name={"Refresh"} link="" />
      </DashboardHeader>
      <main className="flex-1 overflow-y-auto p-6 ">
        <nav className="mb-2 ml-4 flex ">
          <div className="flex h-5 items-center  text-sm">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink onClick={navigateHome}>Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />

                {path.map((key, index) => (
                  <div
                    key={index}
                    className="flex h-5 items-center space-x-2 text-sm "
                  >
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        key={index}
                        onClick={() => navigateUpTo(index)}
                      >
                        {key}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </div>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </nav>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Last Modified</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.keys(getCurrentFolder()).map((key) => (
              <TableRow key={key} onClick={() => handleFileClick(key)}>
                <TableCell>
                  <div className="flex items-center">
                    {isFolder(key) ? (
                      <FolderIcon className="mr-2 h-6 w-6 text-gray-500 dark:text-gray-400" />
                    ) : (
                      <FileIcon className="mr-2 h-6 w-6 text-gray-500 dark:text-gray-400" />
                    )}
                    {key}
                  </div>
                </TableCell>
                <TableCell>{isFolder(key) ? "Folder" : "File"}</TableCell>
                <TableCell>
                  {" "}
                  {isFolder(key)
                    ? "-"
                    : (getCurrentFolder()[key].Size / 1024).toFixed(2) + " KB"}
                </TableCell>
                <TableCell>
                  {isFolder(key)
                    ? "-"
                    : new Date(
                        getCurrentFolder()[key].LastModified,
                      ).toLocaleString("en-En", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </main>
    </DashboardShell>
  );
}
function FileIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}
function FolderIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
    </svg>
  );
}

function UserIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
