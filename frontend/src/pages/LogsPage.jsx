import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getLogsApi } from "../api/log.api";

function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");

  async function fetchLogs() {
    try {
      const res = await getLogsApi();
      setLogs(res.data);
    } catch (err) {
      setError("Failed to load logs");
    }
  }

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-semibold mb-4">Action Logs ✅</h1>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-left">ID</th>
            <th className="p-2 text-left">Action</th>
            <th className="p-2 text-left">Message</th>
            <th className="p-2 text-left">Date</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log) => (
            <tr key={log.id} className="border-b">
              <td className="p-2">{log.id}</td>
              <td className="p-2 font-semibold">{log.action}</td>
              <td className="p-2">{log.message}</td>
              <td className="p-2">
                {new Date(log.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}

          {logs.length === 0 && (
            <tr>
              <td className="p-4 text-center text-gray-500" colSpan="4">
                No logs found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </DashboardLayout>
  );
}

export default LogsPage;
