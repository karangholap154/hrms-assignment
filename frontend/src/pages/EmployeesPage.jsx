import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getEmployeesApi, createEmployeeApi, deleteEmployeeApi } from "../api/employee.api";

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  async function fetchEmployees() {
    try {
      const res = await getEmployeesApi();
      setEmployees(res.data);
    } catch (err) {
      setError("Failed to load employees");
    }
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    setError("");

    try {
      await createEmployeeApi({ name, email });
      setName("");
      setEmail("");
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add employee");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteEmployeeApi(id);
      fetchEmployees();
    } catch (err) {
      alert("Delete failed");
    }
  }

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-semibold mb-4">Employees ✅</h1>

      {/* Add Form */}
      <form onSubmit={handleAdd} className="bg-white p-4 rounded shadow w-80 space-y-3 mb-6">
        <input
          type="text"
          placeholder="Employee Name"
          className="border p-2 w-full rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="bg-blue-600 text-white p-2 rounded w-full">
          Add Employee
        </button>

        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>

      {/* Employee List */}
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-left">ID</th>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Email</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="border-b">
              <td className="p-2">{emp.id}</td>
              <td className="p-2">{emp.name}</td>
              <td className="p-2">{emp.email}</td>
              <td className="p-2">
                <button
                  className="bg-red-600 text-white px-2 py-1 rounded"
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {employees.length === 0 && (
            <tr>
              <td className="p-4 text-center text-gray-500" colSpan="4">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </DashboardLayout>
  );
}

export default EmployeesPage;
