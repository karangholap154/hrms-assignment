import { useNavigate } from "react-router-dom";

function DashboardLayout({ children }) {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-5 space-y-4">
        <h2 className="text-2xl font-semibold mb-6">HRMS</h2>

        <p className="cursor-pointer" onClick={() => navigate("/dashboard")}>
          Dashboard
        </p>

        <p className="cursor-pointer" onClick={() => navigate("/employees")}>
          Employees
        </p>

        <p className="cursor-pointer" onClick={() => navigate("/teams")}>
          Teams
        </p>

        <p className="cursor-pointer" onClick={() => navigate("/assignments")}>
          Assignments
        </p>

        <p className="cursor-pointer" onClick={() => navigate("/logs")}>
          Logs
        </p>

        <button
          className="bg-red-600 text-white p-2 rounded w-full mt-6"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-100">{children}</div>
    </div>
  );
}

export default DashboardLayout;
