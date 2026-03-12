import { useNavigate } from "react-router";
import {
  Plus,
  Clock,
  Activity,
  FileText,
  Settings,
  LogOut,
  User,
  Crown,
} from "lucide-react";
import logo from "/logo.png";

export function DashboardPage() {
  const navigate = useNavigate();

  const recentCases = [
    {
      id: "CS-2024-001",
      patient: "Patient #2847",
      date: "Feb 15, 2026",
      status: "completed",
      findings: "Elevated WBC count",
    },
    {
      id: "CS-2024-002",
      patient: "Patient #2848",
      date: "Feb 14, 2026",
      status: "completed",
      findings: "Normal range",
    },
    {
      id: "CS-2024-003",
      patient: "Patient #2849",
      date: "Feb 13, 2026",
      status: "completed",
      findings: "Anemia indicators",
    },
    {
      id: "CS-2024-004",
      patient: "Patient #2850",
      date: "Feb 12, 2026",
      status: "completed",
      findings: "Thyroid markers abnormal",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Auralis" className="h-12" />
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/subscription")}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#0891b2] hover:bg-[#e0f2fe] rounded-lg transition-all"
            >
              <Crown className="w-4 h-4" />
              <span>Upgrade</span>
            </button>
            <button
              onClick={() => navigate("/settings")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => navigate("/")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome back, Dr. Smith</h1>
          <p className="text-gray-600">
            Ready to analyze your next case with AI assistance
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-[#e0f2fe] rounded-lg">
                <Activity className="w-6 h-6 text-[#0891b2]" />
              </div>
              <span className="text-2xl">124</span>
            </div>
            <h3 className="text-gray-600 text-sm">Total Cases</h3>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-[#e0f2fe] rounded-lg">
                <Clock className="w-6 h-6 text-[#0891b2]" />
              </div>
              <span className="text-2xl">8.4h</span>
            </div>
            <h3 className="text-gray-600 text-sm">Time Saved</h3>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-[#e0f2fe] rounded-lg">
                <FileText className="w-6 h-6 text-[#0891b2]" />
              </div>
              <span className="text-2xl">847/1000</span>
            </div>
            <h3 className="text-gray-600 text-sm">API Usage (Monthly)</h3>
          </div>
        </div>

        {/* New Case Button */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/patient-form")}
            className="w-full md:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#0891b2] text-white rounded-xl hover:bg-[#0e7490] transition-all shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            <span className="text-lg">Start New Case</span>
          </button>
        </div>

        {/* Recent Cases */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl">Recent Cases</h2>
            <button
              onClick={() => navigate("/admin")}
              className="text-sm text-[#0891b2] hover:underline"
            >
              View Admin Panel
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">
                    Case ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">
                    Key Findings
                  </th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentCases.map((case_) => (
                  <tr
                    key={case_.id}
                    className="hover:bg-gray-50 transition-all"
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#0891b2]">{case_.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#e0f2fe] rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-[#0891b2]" />
                        </div>
                        <span className="text-sm">{case_.patient}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {case_.date}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                        {case_.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {case_.findings}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => navigate("/results")}
                        className="text-sm text-[#0891b2] hover:underline"
                      >
                        View Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
