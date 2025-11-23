import axiosClient from "./axiosClient";

export function registerApi(data) {
  return axiosClient.post("/auth/register", data);
}

export function loginApi(data) {
  return axiosClient.post("/auth/login", data);
}
