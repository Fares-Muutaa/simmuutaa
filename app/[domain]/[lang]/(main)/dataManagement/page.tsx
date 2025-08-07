// pages/upload.js
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/ui/header";
import { DashboardShell } from "@/components/ui/shell";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axiosInstance from "@/utils/fetchwithaxios";
import axios from "axios";
import { UploadCloudIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Locale } from "@/i18n-config";

export default function Upload({
  params,
}: {
  params: { table: string; lang: Locale; domain: string };
}) {
  console.log(params);
  const fileInputRef = useRef<any>(null);
  const [selectedFiles, setSelectedFiles] = useState<any[]>([]);
  const [uploadStatus, setUploadStatus] = useState<any[]>([]);
  const domain = params.domain.replace("%3A", ":");
  const subdomain = domain.endsWith(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`)
    ? // eslint-disable-next-line turbo/no-undeclared-env-vars
      domain.replace(`.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`, "")
    : "bch";
  const createWorkflows = async () => {
    try {
      // Remplacer 'your-workflow-creation-api-url' par l'URL de votre API
      const response = await axiosInstance.post(
        `${process.env.NEXT_PUBLIC_API_URL}/data-management/workflows`,
        [
          {
            workflowName: "Quality Check Workflow",
            module: "Data_Quality",
            trigger: "System",
            description: "Quality Check workflow description",
            date: "2024-03-10",
            status: "Successfully",
          },
          {
            workflowName: "Interpretation Workflow",
            module: "Interpretation",
            trigger: "System",
            description: "Interpretation workflow description",
            date: "2024-03-09",
            status: "Successfully",
          },
          {
            workflowName: "InsertDataManagementLogs Workflow",
            module: "Data_Management",
            trigger: "System",
            description: "InsertDataManagementLogs workflow description",
            date: "2024-02-08",
            status: "Successfully",
          },
          {
            workflowName: "Data Cleaning Workflow",
            module: "Data_Cleaning",
            trigger: "System",
            description: "Data Cleaning workflow description",
            date: "2024-02-11",
            status: "Successfully",
          },
          {
            workflowName: "InsertLogs Workflow",
            module: "Data_Management_Logs",
            trigger: "System",
            description: "InsertDataManagementLogs workflow description",
            date: "2024-02-08",
            status: "Successfully",
          },
          {
            workflowName: "Insertion & Forecast Workflow",
            module: "Insertion Forecast",
            trigger: "System",
            description: "Insertion & Forecast workflow description",
            date: "2024-02-07",
            status: "Successfully",
          },
          {
            workflowName: "Transformation & Insertion Workflow",
            module: "Transformation Insertion",
            trigger: "System",
            description: "Transformation & Insertion workflow description",
            date: "2024-02-14",
            status: "Successfully",
          },
          {
            workflowName: "Transformation & Insertion Workflow",
            module: "Transformation Insertion",
            trigger: "System",
            description: "Transformation & Insertion workflow description",
            date: "2024-02-06",
            status: "Successfully",
          },
          {
            workflowName: "Interpretation Workflow",
            module: "Interpretation",
            trigger: "System",
            description: "Interpretation workflow description",
            date: "2024-03-09",
            status: "Starting",
          },
          {
            workflowName: "Tags Workflow",
            module: "Tagging",
            trigger: "System",
            description: "Tags workflow description",
            date: "2024-02-12",
            status: "Pending",
          },
          {
            workflowName: "InsertHumanLogs Workflow",
            module: "Insertion",
            trigger: "System",
            description: "InsertHumanLogs workflow description",
            date: "2024-02-20",
            status: "Failed",
          },
        ],
        {
          headers: {
            "Content-Type": "application/json",
            ...(subdomain && { "x-tenant-id": subdomain }),
          },
        },
      );

      console.log("Workflow créé avec succès:", response.data);
      // Vous pouvez ajouter ici d'autres traitements après la création du workflow
    } catch (error) {
      console.error("Erreur lors de la création du workflow:", error);
    }
  };
  const handleFileChange = (event: any) => {
    const files = event.target.files;

    const updatedSelectedFiles = Array.from(files); // Stocker directement les objets File

    setSelectedFiles(updatedSelectedFiles);
    // Initialiser l'état uploadStatus avec le statut "Not Uploaded" pour chaque fichier sélectionné
    const initialUploadStatus = updatedSelectedFiles.map((file) => ({
      name: file.name,
      size: formatFileSize(file.size),
      status: "Not Uploaded",
    }));
    setUploadStatus(initialUploadStatus);
  };

  const handleUpload = async () => {
    if (!selectedFiles.length) {
      console.error("No files selected");
      return;
    }

    const uploadingStatus = uploadStatus.map((status) => ({
      ...status,
      status: "Uploading",
    }));
    setUploadStatus(uploadingStatus);

    const formData = new FormData();
    selectedFiles.forEach((file, index) => {
      formData.append(`files`, file);
    });

    try {
      const response = await axiosInstance.post(
        `${process.env.NEXT_PUBLIC_API_URL}/data-management/uploadFiles`, // Assurez-vous que cette URL est correcte
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(subdomain && { "x-tenant-id": subdomain }),
          },
        },
      );

      console.log("Files uploaded successfully!", response.data);

      // Si l'upload est réussi, mettez à jour le statut à "Uploaded"
      const uploadedStatus = uploadStatus.map((status) => ({
        ...status,
        status: "Uploaded",
      }));
      setUploadStatus(uploadedStatus);
    } catch (error) {
      console.error("Error uploading files:", error);

      // En cas d'erreur, mettez à jour le statut à "Failed"
      const failedStatus = uploadStatus.map((status) => ({
        ...status,
        status: "Failed",
      }));
      setUploadStatus(failedStatus);
    }
  };
  const formatFileSize = (sizeInBytes: any) => {
    // Convert bytes to kilobytes
    const sizeInKB = sizeInBytes / 1024;
    // Round to two decimal places
    const roundedSize = sizeInKB.toFixed(2);
    return `${roundedSize} KB`;
  };
  const handleClick = () => {
    setSelectedFiles([]);
    // Réinitialiser l'état uploadStatus avec le statut "Uploading" pour chaque fichier sélectionné
    const initialUploadStatus = selectedFiles.map((file) => ({
      name: file.name,
      size: formatFileSize(file.size),
      status: "Not uploaded",
      progress: 0,
    }));
    setUploadStatus(initialUploadStatus);
    // Trigger the click event on the hidden input element
    fileInputRef.current.click();
  };
  return (
    <DashboardShell>
      <DashboardHeader
        heading={"Data Upload"}
        text={"S3 Data Upload Dashboard"}
      >
        {/*<PostCreateButton />*/}
      </DashboardHeader>

      <main className="flex-1 overflow-y-auto p-6">
        {/* <CardHeader>
            <CardTitle>Upload Files to S3</CardTitle>
            <CardDescription>Drag and drop your files or click to select files to upload.</CardDescription>
          </CardHeader> */}

        {/* Hidden input element */}
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
          multiple
        />
        {/* Clickable paragraph */}
        <div
          className="flex h-64 cursor-pointer items-center justify-center border-2 border-dashed text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-900"
          onClick={handleClick}
        >
          <p className="flex items-center justify-center text-gray-400">
            <UploadCloudIcon className="dark:text-primary mr-2 h-6 w-6 text-gray-400" />
            Drop your files here or click to select files
          </p>
        </div>

        {/* Display selected files immediately */}
        {selectedFiles.length > 0 && (
          <div className="mt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>File Name</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Status</TableHead>{" "}
                  {/* Ajouter la colonne du statut */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedFiles.map((file, index) => (
                  <TableRow key={index}>
                    <TableCell>{file.name}</TableCell>
                    <TableCell>{file.size} KB</TableCell>
                    <TableCell>
                      {uploadStatus[index] &&
                      uploadStatus[index].status === "Uploading" ? (
                        <Badge className="bg-yellow-500 text-white">
                          Uploading
                        </Badge>
                      ) : uploadStatus[index]?.status === "Uploaded" ? (
                        <Badge className="bg-green-500 text-white">
                          Uploaded
                        </Badge>
                      ) : (
                        <Badge className="bg-gray-500 text-white">
                          Not uploaded
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        <div className="flex items-center justify-end border-t px-0 py-4 ">
          <div className="ml-1 flex items-center justify-around">
            <Button
              className="bg-primary dark:bg-primary text-white"
              onClick={handleUpload}
            >
              Upload files
            </Button>
          </div>
        </div>
      </main>
    </DashboardShell>
  );
}

function UploadIcon(props: any) {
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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" x2="12" y1="3" y2="15" />
    </svg>
  );
}

function UserIcon(props: any) {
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
