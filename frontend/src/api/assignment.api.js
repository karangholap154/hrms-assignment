import axiosClient from "./axiosClient";

export function getAssignmentsApi() {
  return axiosClient.get("/assignments");
}

export function assignEmployeeApi(data) {
  return axiosClient.post("/assignments", data);
}

export function removeAssignmentApi(id) {
  return axiosClient.delete(`/assignments/${id}`);
}
