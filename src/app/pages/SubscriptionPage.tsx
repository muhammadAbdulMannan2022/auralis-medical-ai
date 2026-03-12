import { useNavigate } from "react-router";
import { ArrowLeft, Check, Zap, Crown, Building2 } from "lucide-react";
import logo from "/logo.png";

export function SubscriptionPage() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Basic",
      icon: Zap,
      price: "$49",
      period: "/month",
      description: "Perfect for individual practitioners",
      features: [
        "100 AI analyses per month",
        "PDF export",
        "Email support",
        "Basic reporting",
        "7-day report history",
      ],
      color: "gray",
      buttonText: "Current Plan",
      disabled: true,
    },
    {
      name: "Professional",
      icon: Crown,
      price: "$149",
      period: "/month",
      description: "Ideal for busy medical practices",
      features: [
        "500 AI analyses per month",
        "PDF & Excel export",
        "Priority support",
        "Advanced analytics",
        "90-day report history",
        "Custom report templates",
        "API access",
      ],
      color: "teal",
      buttonText: "Upgrade Now",
      popular: true,
    },
    {
      name: "Enterprise",
      icon: Building2,
      price: "Custom",
      period: "",
      description: "For hospitals and large organizations",
      features: [
        "Unlimited AI analyses",
        "All export formats",
        "24/7 dedicated support",
        "White-label solution",
        "Unlimited history",
        "Custom AI training",
        "On-premise deployment",
        "SLA guarantee",
      ],
      color: "blue",
      buttonText: "Contact Sales",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <img src={logo} alt="Auralis" className="h-10" />
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">Choose Your Plan</h1>
          <p className="text-gray-600 text-lg">
            Unlock the full potential of AI-powered medical diagnostics
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all hover:shadow-xl ${
                  plan.popular
                    ? "border-[#0891b2] scale-105"
                    : "border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1 bg-[#0891b2] text-white text-sm rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="p-8">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      plan.color === "teal"
                        ? "bg-[#e0f2fe]"
                        : plan.color === "blue"
                          ? "bg-blue-100"
                          : "bg-gray-100"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        plan.color === "teal"
                          ? "text-[#0891b2]"
                          : plan.color === "blue"
                            ? "text-blue-600"
                            : "text-gray-600"
                      }`}
                    />
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-2xl mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-600 mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <span className="text-4xl">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-600">{plan.period}</span>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="mt-1">
                          <Check className="w-5 h-5 text-[#0891b2]" />
                        </div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <button
                    disabled={plan.disabled}
                    className={`w-full py-3 rounded-lg transition-all ${
                      plan.popular
                        ? "bg-[#0891b2] text-white hover:bg-[#0e7490]"
                        : plan.disabled
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                          : "border-2 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Comparison */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl mb-6 text-center">Feature Comparison</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4">Feature</th>
                  <th className="text-center py-4 px-4">Basic</th>
                  <th className="text-center py-4 px-4">Professional</th>
                  <th className="text-center py-4 px-4">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    feature: "AI Analyses",
                    basic: "100/month",
                    pro: "500/month",
                    enterprise: "Unlimited",
                  },
                  {
                    feature: "Report History",
                    basic: "7 days",
                    pro: "90 days",
                    enterprise: "Unlimited",
                  },
                  {
                    feature: "Export Formats",
                    basic: "PDF",
                    pro: "PDF, Excel",
                    enterprise: "All formats",
                  },
                  {
                    feature: "Support",
                    basic: "Email",
                    pro: "Priority",
                    enterprise: "24/7 Dedicated",
                  },
                  {
                    feature: "API Access",
                    basic: "—",
                    pro: "✓",
                    enterprise: "✓",
                  },
                  {
                    feature: "Custom Training",
                    basic: "—",
                    pro: "—",
                    enterprise: "✓",
                  },
                ].map((row, index) => (
                  <tr key={index}>
                    <td className="py-4 px-4">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-gray-600">
                      {row.basic}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-600">
                      {row.pro}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-600">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Have questions about our plans?</p>
          <button className="text-[#0891b2] hover:underline">
            Contact our sales team
          </button>
        </div>
      </div>
    </div>
  );
}
