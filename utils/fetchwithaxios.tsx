import axios from "axios";
import { Configuration, FrontendApi } from "@ory/client";
import { edgeConfig } from "@ory/integrations/next";
const ory = new FrontendApi(new Configuration(edgeConfig));
// Create an Axios instance
const axiosInstance = axios.create();

// Request interceptor to add headers automatically
axiosInstance.interceptors.request.use(
  async (config) => {
    // Retrieve session data using Ory
    const { data: sessionData } = await ory.toSession();
    const sessionId = sessionData?.id;
    const userId = sessionData?.identity.id;

    // Add the session-based headers to the request
    //   if (config.subdomain) {
    //     config.headers['x-tenant-id'] = config.subdomain;
    //   }
    config.headers["identity"] = sessionId;
    config.headers["userid"] = userId;

    return config;
  },
  (error) => {
    // Handle request error
    console.error("Error in request interceptor:", error);
    return Promise.reject(error);
  },
);

export default axiosInstance;
