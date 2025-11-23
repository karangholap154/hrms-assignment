import axiosClient from "./axiosClient";

export function getTeamsApi() {
  return axiosClient.get("/teams");
}

export function createTeamApi(data) {
  return axiosClient.post("/teams", data);
}

export function deleteTeamApi(id) {
  return axiosClient.delete(`/teams/${id}`);
}
