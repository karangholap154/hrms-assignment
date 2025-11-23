import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getTeamsApi, createTeamApi, deleteTeamApi } from "../api/team.api";

function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function fetchTeams() {
    try {
      const res = await getTeamsApi();
      setTeams(res.data);
    } catch (err) {
      setError("Failed to load teams");
    }
  }

  useEffect(() => {
    fetchTeams();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    setError("");

    try {
      await createTeamApi({ name });
      setName("");
      fetchTeams();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add team");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTeamApi(id);
      fetchTeams();
    } catch (err) {
      alert("Delete failed");
    }
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-semibold mb-4">Teams ✅</h1>

      {/* Add Form */}
      <form onSubmit={handleAdd} className="bg-white p-4 rounded shadow w-80 space-y-3 mb-6">
        <input
          type="text"
          placeholder="Team Name"
          className="border p-2 w-full rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="bg-blue-600 text-white p-2 rounded w-full">
          Add Team
        </button>

        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>

      {/* Teams List */}
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-left">ID</th>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {teams.map((team) => (
            <tr key={team.id} className="border-b">
              <td className="p-2">{team.id}</td>
              <td className="p-2">{team.name}</td>
              <td className="p-2">
                <button
                  className="bg-red-600 text-white px-2 py-1 rounded"
                  onClick={() => handleDelete(team.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {teams.length === 0 && (
            <tr>
              <td className="p-4 text-center text-gray-500" colSpan="3">
                No teams found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </DashboardLayout>
  );
}

export default TeamsPage;
