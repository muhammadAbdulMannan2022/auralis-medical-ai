import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  User,
  Bell,
  Lock,
  CreditCard,
  Globe,
  Palette,
  Save,
} from "lucide-react";
import logo from "/logo.png";

export function SettingsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    "profile" | "notifications" | "security" | "billing" | "preferences"
  >("profile");

  // Form states
  const [profile, setProfile] = useState({
    name: "Dr. John Smith",
    email: "john.smith@hospital.com",
    phone: "+1 (555) 123-4567",
    specialty: "Internal Medicine",
    license: "MED-12345678",
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    caseUpdates: true,
    weeklyReport: false,
    marketingEmails: false,
  });

  const [preferences, setPreferences] = useState({
    language: "en",
    timezone: "UTC-5",
    theme: "light",
  });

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
            <span className="text-lg">Settings</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {[
                { key: "profile", label: "Profile", icon: User },
                { key: "notifications", label: "Notifications", icon: Bell },
                { key: "security", label: "Security", icon: Lock },
                { key: "billing", label: "Billing", icon: CreditCard },
                { key: "preferences", label: "Preferences", icon: Globe },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`flex items-center gap-2 px-6 py-4 transition-all whitespace-nowrap ${
                    activeTab === tab.key
                      ? "border-b-2 border-[#0891b2] text-[#0891b2]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {/* Profile Settings */}
            {activeTab === "profile" && (
              <div className="max-w-2xl">
                <h3 className="text-xl mb-6">Profile Information</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile({ ...profile, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Medical Specialty
                    </label>
                    <input
                      type="text"
                      value={profile.specialty}
                      onChange={(e) =>
                        setProfile({ ...profile, specialty: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Medical License Number
                    </label>
                    <input
                      type="text"
                      value={profile.license}
                      onChange={(e) =>
                        setProfile({ ...profile, license: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    />
                  </div>

                  <button className="flex items-center gap-2 px-6 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all">
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === "notifications" && (
              <div className="max-w-2xl">
                <h3 className="text-xl mb-6">Notification Preferences</h3>

                <div className="space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all"
                    >
                      <div>
                        <h4 className="font-medium mb-1">
                          {key === "emailAlerts" && "Email Alerts"}
                          {key === "caseUpdates" && "Case Updates"}
                          {key === "weeklyReport" && "Weekly Report"}
                          {key === "marketingEmails" && "Marketing Emails"}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {key === "emailAlerts" &&
                            "Receive email notifications for important events"}
                          {key === "caseUpdates" &&
                            "Get notified when case analysis is complete"}
                          {key === "weeklyReport" &&
                            "Weekly summary of your activities"}
                          {key === "marketingEmails" &&
                            "News and product updates"}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          setNotifications({ ...notifications, [key]: !value })
                        }
                        className={`relative w-12 h-6 rounded-full transition-all ${
                          value ? "bg-[#0891b2]" : "bg-gray-300"
                        }`}
                      >
                        <div
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                            value ? "right-1" : "left-1"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === "security" && (
              <div className="max-w-2xl">
                <h3 className="text-xl mb-6">Security Settings</h3>

                <div className="space-y-6">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-3">Change Password</h4>
                    <div className="space-y-3">
                      <input
                        type="password"
                        placeholder="Current Password"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                      />
                      <input
                        type="password"
                        placeholder="New Password"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                      />
                      <input
                        type="password"
                        placeholder="Confirm New Password"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                      />
                      <button className="px-6 py-2 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all">
                        Update Password
                      </button>
                    </div>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-2">
                      Two-Factor Authentication
                    </h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Add an extra layer of security to your account
                    </p>
                    <button className="px-6 py-2 border border-[#0891b2] text-[#0891b2] rounded-lg hover:bg-[#e0f2fe] transition-all">
                      Enable 2FA
                    </button>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-2">Active Sessions</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      Manage devices where you're currently logged in
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-sm font-medium">Current Device</p>
                          <p className="text-xs text-gray-600">
                            Chrome on MacOS • Active now
                          </p>
                        </div>
                        <span className="text-xs text-green-600">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Billing Settings */}
            {activeTab === "billing" && (
              <div className="max-w-2xl">
                <h3 className="text-xl mb-6">Billing & Subscription</h3>

                <div className="space-y-6">
                  <div className="p-6 border-2 border-[#0891b2] rounded-lg bg-[#e0f2fe]">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-medium">
                          Professional Plan
                        </h4>
                        <p className="text-sm text-gray-600">
                          500 analyses per month
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-medium">$149</p>
                        <p className="text-sm text-gray-600">per month</p>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate("/subscription")}
                      className="w-full py-2 bg-white border border-[#0891b2] text-[#0891b2] rounded-lg hover:bg-gray-50 transition-all"
                    >
                      Change Plan
                    </button>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-3">Payment Method</h4>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="text-sm font-medium">
                            •••• •••• •••• 4242
                          </p>
                          <p className="text-xs text-gray-600">
                            Expires 12/2026
                          </p>
                        </div>
                      </div>
                      <button className="text-sm text-[#0891b2] hover:underline">
                        Update
                      </button>
                    </div>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium mb-3">Billing History</h4>
                    <div className="space-y-2">
                      {[
                        {
                          date: "Feb 1, 2026",
                          amount: "$149.00",
                          status: "Paid",
                        },
                        {
                          date: "Jan 1, 2026",
                          amount: "$149.00",
                          status: "Paid",
                        },
                        {
                          date: "Dec 1, 2025",
                          amount: "$149.00",
                          status: "Paid",
                        },
                      ].map((invoice, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-all"
                        >
                          <div>
                            <p className="text-sm font-medium">
                              {invoice.date}
                            </p>
                            <p className="text-xs text-gray-600">
                              Professional Plan
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm">{invoice.amount}</span>
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                              {invoice.status}
                            </span>
                            <button className="text-sm text-[#0891b2] hover:underline">
                              Download
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences Settings */}
            {activeTab === "preferences" && (
              <div className="max-w-2xl">
                <h3 className="text-xl mb-6">App Preferences</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Language
                    </label>
                    <select
                      value={preferences.language}
                      onChange={(e) =>
                        setPreferences({
                          ...preferences,
                          language: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="zh">Chinese</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Timezone
                    </label>
                    <select
                      value={preferences.timezone}
                      onChange={(e) =>
                        setPreferences({
                          ...preferences,
                          timezone: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                    >
                      <option value="UTC-5">Eastern Time (UTC-5)</option>
                      <option value="UTC-6">Central Time (UTC-6)</option>
                      <option value="UTC-7">Mountain Time (UTC-7)</option>
                      <option value="UTC-8">Pacific Time (UTC-8)</option>
                      <option value="UTC+0">UTC</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      Theme
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      {["light", "dark", "auto"].map((theme) => (
                        <button
                          key={theme}
                          onClick={() =>
                            setPreferences({ ...preferences, theme })
                          }
                          className={`p-4 border-2 rounded-lg transition-all capitalize ${
                            preferences.theme === theme
                              ? "border-[#0891b2] bg-[#e0f2fe]"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <Palette className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button className="flex items-center gap-2 px-6 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all">
                    <Save className="w-4 h-4" />
                    <span>Save Preferences</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
