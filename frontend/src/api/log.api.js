import axiosClient from "./axiosClient";

export function getLogsApi() {
  return axiosClient.get("/logs");
}
