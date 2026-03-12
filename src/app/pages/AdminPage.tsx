import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Users,
  Activity,
  DollarSign,
  Search,
  Edit,
  Trash2,
  Save,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import logo from "/logo.png";

export function AdminPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    "users" | "analytics" | "ai" | "pricing"
  >("users");

  // Mock data
  const users = [
    {
      id: 1,
      name: "Dr. John Smith",
      email: "john@hospital.com",
      plan: "Professional",
      usage: "347/500",
      status: "active",
    },
    {
      id: 2,
      name: "Dr. Sarah Johnson",
      email: "sarah@clinic.com",
      plan: "Basic",
      usage: "89/100",
      status: "active",
    },
    {
      id: 3,
      name: "Dr. Michael Brown",
      email: "michael@medcenter.com",
      plan: "Enterprise",
      usage: "1247/∞",
      status: "active",
    },
    {
      id: 4,
      name: "Dr. Emily Davis",
      email: "emily@healthcare.com",
      plan: "Professional",
      usage: "423/500",
      status: "active",
    },
  ];

  const analyticsData = [
    { month: "Aug", analyses: 1240, revenue: 7350 },
    { month: "Sep", analyses: 1580, revenue: 8920 },
    { month: "Oct", analyses: 1920, revenue: 10450 },
    { month: "Nov", analyses: 2340, revenue: 12780 },
    { month: "Dec", analyses: 2650, revenue: 14200 },
    { month: "Jan", analyses: 2980, revenue: 16340 },
    { month: "Feb", analyses: 3120, revenue: 17890 },
  ];

  const [aiModel, setAiModel] = useState("gpt-4-medical");
  const [systemPrompt, setSystemPrompt] = useState(
    "You are an advanced medical AI assistant specialized in analyzing blood test results and identifying biological anomalies. Provide detailed, evidence-based interpretations with clinical recommendations.",
  );

  const [pricingPlans, setPricingPlans] = useState([
    { name: "Basic", price: 49, analyses: 100 },
    { name: "Professional", price: 149, analyses: 500 },
    { name: "Enterprise", price: "Custom", analyses: "Unlimited" },
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <img src={logo} alt="Auralis" className="h-10" />
            <span className="text-gray-400">|</span>
            <span className="text-lg">Admin Dashboard</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-2xl">247</span>
            </div>
            <h3 className="text-sm text-gray-600">Total Users</h3>
            <p className="text-xs text-green-600 mt-1">↑ 12% this month</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <Activity className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-2xl">3,120</span>
            </div>
            <h3 className="text-sm text-gray-600">Analyses This Month</h3>
            <p className="text-xs text-green-600 mt-1">↑ 8% from last month</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-2xl">$17.8K</span>
            </div>
            <h3 className="text-sm text-gray-600">Monthly Revenue</h3>
            <p className="text-xs text-green-600 mt-1">↑ 15% from last month</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Activity className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-2xl">94.2%</span>
            </div>
            <h3 className="text-sm text-gray-600">System Uptime</h3>
            <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex">
              {[
                { key: "users", label: "User Management" },
                { key: "analytics", label: "Analytics" },
                { key: "ai", label: "AI Configuration" },
                { key: "pricing", label: "Pricing Control" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`px-6 py-4 transition-all ${
                    activeTab === tab.key
                      ? "border-b-2 border-[#0891b2] text-[#0891b2]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {/* User Management */}
            {activeTab === "users" && (
              <div className="animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    />
                  </div>
                  <button className="px-4 py-2 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all">
                    Add User
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs text-gray-600">
                          Name
                        </th>
                        <th className="px-4 py-3 text-left text-xs text-gray-600">
                          Email
                        </th>
                        <th className="px-4 py-3 text-left text-xs text-gray-600">
                          Plan
                        </th>
                        <th className="px-4 py-3 text-left text-xs text-gray-600">
                          Usage
                        </th>
                        <th className="px-4 py-3 text-left text-xs text-gray-600">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-xs text-gray-600">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm">{user.name}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">
                            {user.email}
                          </td>
                          <td className="px-4 py-4">
                            <span className="px-3 py-1 bg-[#e0f2fe] text-[#0891b2] text-xs rounded-full">
                              {user.plan}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm">{user.usage}</td>
                          <td className="px-4 py-4">
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                              {user.status}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex gap-2">
                              <button className="p-2 hover:bg-blue-50 rounded-lg transition-all">
                                <Edit className="w-4 h-4 text-blue-600" />
                              </button>
                              <button className="p-2 hover:bg-red-50 rounded-lg transition-all">
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Analytics */}
            {activeTab === "analytics" && (
              <div>
                <h3 className="text-xl mb-6">Usage & Revenue Analytics</h3>

                <div className="mb-8">
                  <h4 className="text-sm text-gray-600 mb-4">
                    AI Analyses per Month
                  </h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analyticsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="analyses" fill="#0891b2" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div>
                  <h4 className="text-sm text-gray-600 mb-4">
                    Revenue per Month ($)
                  </h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analyticsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#06b6d4" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* AI Configuration */}
            {activeTab === "ai" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl mb-4">AI Model Configuration</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">
                        AI Model
                      </label>
                      <select
                        value={aiModel}
                        onChange={(e) => setAiModel(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                      >
                        <option value="gpt-4-medical">GPT-4 Medical</option>
                        <option value="gpt-4-turbo">GPT-4 Turbo</option>
                        <option value="claude-3-opus">Claude 3 Opus</option>
                        <option value="custom-model">Custom Model</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-gray-700">
                        System Prompt
                      </label>
                      <textarea
                        value={systemPrompt}
                        onChange={(e) => setSystemPrompt(e.target.value)}
                        rows={6}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                      />
                    </div>

                    <div className="flex gap-4">
                      <button className="px-6 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        <span>Save Configuration</span>
                      </button>
                      <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                        Reset to Default
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-lg mb-4">Model Performance Metrics</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-1">97.3%</div>
                      <div className="text-sm text-gray-600">Accuracy</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-1">2.4s</div>
                      <div className="text-sm text-gray-600">
                        Avg Response Time
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-1">99.8%</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pricing Control */}
            {activeTab === "pricing" && (
              <div>
                <h3 className="text-xl mb-6">Manage Pricing Plans</h3>

                <div className="space-y-4">
                  {pricingPlans.map((plan, index) => (
                    <div
                      key={index}
                      className="p-6 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">
                            Plan Name
                          </label>
                          <input
                            type="text"
                            value={plan.name}
                            onChange={(e) => {
                              const newPlans = [...pricingPlans];
                              newPlans[index].name = e.target.value;
                              setPricingPlans(newPlans);
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">
                            Price ($)
                          </label>
                          <input
                            type="text"
                            value={plan.price}
                            onChange={(e) => {
                              const newPlans = [...pricingPlans];
                              newPlans[index].price = e.target.value as any;
                              setPricingPlans(newPlans);
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">
                            Analyses/Month
                          </label>
                          <input
                            type="text"
                            value={plan.analyses}
                            onChange={(e) => {
                              const newPlans = [...pricingPlans];
                              newPlans[index].analyses = e.target.value as any;
                              setPricingPlans(newPlans);
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all">
                            Save
                          </button>
                          <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-all">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="mt-6 px-6 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-all w-full">
                  + Add New Plan
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
