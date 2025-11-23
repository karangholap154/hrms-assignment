import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getEmployeesApi } from "../api/employee.api";
import { getTeamsApi } from "../api/team.api";
import {
  getAssignmentsApi,
  assignEmployeeApi,
  removeAssignmentApi
} from "../api/assignment.api";

function AssignmentsPage() {
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [teamId, setTeamId] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const [empRes, teamRes, assignRes] = await Promise.all([
        getEmployeesApi(),
        getTeamsApi(),
        getAssignmentsApi()
      ]);

      setEmployees(empRes.data);
      setTeams(teamRes.data);
      setAssignments(assignRes.data);
    } catch (err) {
      setError("Failed to load data");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAssign(e) {
    e.preventDefault();
    setError("");

    if (!employeeId || !teamId) {
      setError("Select both employee and team");
      return;
    }

    try {
      await assignEmployeeApi({ employeeId, teamId });
      setEmployeeId("");
      setTeamId("");
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || "Assignment failed");
    }
  }

  async function handleRemove(id) {
    try {
      await removeAssignmentApi(id);
      loadData();
    } catch (err) {
      alert("Failed to remove");
    }
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-semibold mb-4">Assignments ✅</h1>

      {/* Assignment Form */}
      <form onSubmit={handleAssign} className="bg-white p-4 rounded shadow w-96 space-y-3 mb-6">
        <select
          className="border p-2 w-full rounded"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name} ({emp.email})
            </option>
          ))}
        </select>

        <select
          className="border p-2 w-full rounded"
          value={teamId}
          onChange={(e) => setTeamId(e.target.value)}
        >
          <option value="">Select Team</option>
          {teams.map((team) => (
            <option key={team.id} value={team.id}>
              {team.name}
            </option>
          ))}
        </select>

        <button className="bg-blue-600 text-white p-2 rounded w-full">
          Assign Employee
        </button>

        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>

      {/* Assignment List */}
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-left">ID</th>
            <th className="p-2 text-left">Employee</th>
            <th className="p-2 text-left">Team</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {assignments.map((a) => (
            <tr key={a.id} className="border-b">
              <td className="p-2">{a.id}</td>
              <td className="p-2">{a.employee.name}</td>
              <td className="p-2">{a.team.name}</td>
              <td className="p-2">
                <button
                  className="bg-red-600 text-white px-2 py-1 rounded"
                  onClick={() => handleRemove(a.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}

          {assignments.length === 0 && (
            <tr>
              <td className="p-4 text-center text-gray-500" colSpan="4">
                No assignments found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </DashboardLayout>
  );
}

export default AssignmentsPage;
