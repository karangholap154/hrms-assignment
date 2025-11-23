import axiosClient from "./axiosClient";

export function getEmployeesApi() {
  return axiosClient.get("/employees");
}

export function createEmployeeApi(data) {
  return axiosClient.post("/employees", data);
}

export function deleteEmployeeApi(id) {
  return axiosClient.delete(`/employees/${id}`);
}
