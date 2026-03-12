import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Download,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  FileText,
  Stethoscope,
  Pill,
  Share2,
} from "lucide-react";
import logo from "/logo.png";

export function ResultsPage() {
  const navigate = useNavigate();

  const abnormalFindings = [
    {
      test: "White Blood Cell Count",
      value: "12.5 × 10⁹/L",
      range: "4.0-11.0 × 10⁹/L",
      severity: "moderate",
    },
    {
      test: "Hemoglobin",
      value: "10.2 g/dL",
      range: "13.5-17.5 g/dL",
      severity: "high",
    },
    {
      test: "Thyroid Stimulating Hormone (TSH)",
      value: "8.5 mIU/L",
      range: "0.4-4.0 mIU/L",
      severity: "high",
    },
  ];

  const recommendedTests = [
    "Complete Blood Count (CBC) - Follow-up",
    "Thyroid Function Panel (T3, T4)",
    "Iron Studies (Serum Iron, Ferritin, TIBC)",
    "Vitamin B12 and Folate Levels",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <img src={logo} alt="Auralis" className="h-10" />
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all">
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header Info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl mb-2">Analysis Report</h1>
              <div className="flex gap-4 text-sm text-gray-600">
                <span>Patient ID: PT-2024-001</span>
                <span>•</span>
                <span>Date: February 16, 2026</span>
                <span>•</span>
                <span>Case ID: CS-2024-005</span>
              </div>
            </div>
            <div className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm">
              3 Abnormalities Detected
            </div>
          </div>
        </div>

        {/* Abnormal Findings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="text-2xl">Abnormal Findings</h2>
          </div>

          <div className="space-y-4">
            {abnormalFindings.map((finding, index) => (
              <div
                key={index}
                className="p-4 border-l-4 border-red-500 bg-red-50 rounded-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg">{finding.test}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      finding.severity === "high"
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                    }`}
                  >
                    {finding.severity === "high" ? "High Risk" : "Moderate"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Patient Value: </span>
                    <span>{finding.value}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Normal Range: </span>
                    <span>{finding.range}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interpretation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl">Clinical Interpretation</h2>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            The elevated white blood cell count suggests a possible immune
            response or infection. Combined with the low hemoglobin levels
            (indicating anemia), this warrants further investigation. The
            elevated TSH levels indicate hypothyroidism, which could be
            contributing to fatigue and other symptoms.
          </p>

          <p className="text-gray-700 leading-relaxed">
            The patient's medical history of thyroid disorder aligns with these
            findings. The current medication regimen should be reviewed in light
            of these results.
          </p>
        </div>

        {/* Hypothesis */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Lightbulb className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-2xl">Working Hypothesis</h2>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="mb-2">Primary: Hypothyroidism with Anemia</h4>
              <p className="text-sm text-gray-700">
                Uncontrolled hypothyroidism leading to metabolic changes and
                secondary anemia. Requires thyroid medication adjustment.
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="mb-2">
                Secondary: Chronic Infection or Inflammation
              </h4>
              <p className="text-sm text-gray-700">
                Elevated WBC count suggests possible underlying infection or
                inflammatory process requiring investigation.
              </p>
            </div>
          </div>
        </div>

        {/* Recommended Tests */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-2xl">Recommended Tests</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recommendedTests.map((test, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#0891b2] rounded-full" />
                  <span className="text-sm">{test}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Referral */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Stethoscope className="w-6 h-6 text-orange-600" />
              </div>
              <h2 className="text-xl">Recommended Referral</h2>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="text-sm mb-1">Endocrinologist</div>
                <div className="text-xs text-gray-600">
                  For thyroid management and medication adjustment
                </div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="text-sm mb-1">Hematologist</div>
                <div className="text-xs text-gray-600">
                  For anemia evaluation and treatment plan
                </div>
              </div>
            </div>
          </div>

          {/* Management Advice */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-teal-100 rounded-lg">
                <Pill className="w-6 h-6 text-teal-600" />
              </div>
              <h2 className="text-xl">Management Advice</h2>
            </div>

            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-[#0891b2]">•</span>
                <span>Review and adjust thyroid medication dosage</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0891b2]">•</span>
                <span>Consider iron supplementation for anemia</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0891b2]">•</span>
                <span>Monitor for signs of infection</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0891b2]">•</span>
                <span>Follow-up blood work in 4-6 weeks</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#0891b2]">•</span>
                <span>Dietary counseling for iron-rich foods</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Disclaimer:</strong> This AI-generated report is intended to
            assist healthcare professionals and should not replace clinical
            judgment. All findings should be verified and interpreted in the
            context of the patient's complete clinical picture.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
          >
            Return to Dashboard
          </button>
          <button
            onClick={() => navigate("/patient-form")}
            className="flex-1 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all"
          >
            Start New Case
          </button>
        </div>
      </div>
    </div>
  );
}
