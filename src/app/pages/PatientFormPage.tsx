import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import logo from "/logo.png";

export function PatientFormPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Form state
  const [patientId, setPatientId] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [symptoms, setSymptoms] = useState("");

  // Medical history
  const [diabetes, setDiabetes] = useState(false);
  const [hypertension, setHypertension] = useState(false);
  const [heartDisease, setHeartDisease] = useState(false);
  const [kidneyDisease, setKidneyDisease] = useState(false);
  const [thyroidDisorder, setThyroidDisorder] = useState(false);
  const [cancer, setCancer] = useState(false);

  // Medications
  const [medications, setMedications] = useState<string[]>([
    "Metformin",
    "Lisinopril",
  ]);
  const [newMed, setNewMed] = useState("");

  // Toggles
  const [smoking, setSmoking] = useState(false);
  const [alcohol, setAlcohol] = useState(false);
  const [pregnancy, setPregnancy] = useState(false);

  const addMedication = () => {
    if (newMed.trim()) {
      setMedications([...medications, newMed.trim()]);
      setNewMed("");
    }
  };

  const handleMedicationKeyPress = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addMedication();
    }
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate("/upload");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate("/dashboard");
    }
  };

  // Keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleNext();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <img src={logo} alt="Auralis" className="h-10" />
          </div>
          <div className="text-sm text-gray-600">Step {step} of 3</div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step >= s
                      ? "bg-[#0891b2] text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step > s ? "bg-[#0891b2]" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Basic Info</span>
            <span>Medical History</span>
            <span>Lifestyle</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl mb-6">Patient Information</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Patient ID
                  </label>
                  <input
                    type="text"
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    placeholder="e.g., PT-2024-001"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g., 45"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g., 75"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g., 175"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm mb-2 text-gray-700">
                  Symptoms / Reason for Examination
                </label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe symptoms or reason for examination (e.g., persistent headache, fever for 3 days, routine checkup)"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Please provide detailed information about symptoms or the
                  reason for this examination
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl mb-6">Medical History</h2>

              <div>
                <h3 className="text-lg mb-4">Pre-existing Conditions</h3>
                <div className="space-y-3">
                  {[
                    {
                      label: "Diabetes",
                      state: diabetes,
                      setState: setDiabetes,
                    },
                    {
                      label: "Hypertension",
                      state: hypertension,
                      setState: setHypertension,
                    },
                    {
                      label: "Heart Disease",
                      state: heartDisease,
                      setState: setHeartDisease,
                    },
                    {
                      label: "Kidney Disease",
                      state: kidneyDisease,
                      setState: setKidneyDisease,
                    },
                    {
                      label: "Thyroid Disorder",
                      state: thyroidDisorder,
                      setState: setThyroidDisorder,
                    },
                    { label: "Cancer", state: cancer, setState: setCancer },
                  ].map((condition) => (
                    <label
                      key={condition.label}
                      className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-all"
                    >
                      <input
                        type="checkbox"
                        checked={condition.state}
                        onChange={(e) => condition.setState(e.target.checked)}
                        className="w-5 h-5 rounded border-gray-300 text-[#0891b2] focus:ring-[#0891b2]"
                      />
                      <span>{condition.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg mb-4">Current Medications</h3>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newMed}
                    onChange={(e) => setNewMed(e.target.value)}
                    onKeyPress={handleMedicationKeyPress}
                    placeholder="Add medication"
                    className="flex-1 px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0891b2] focus:border-transparent"
                  />
                  <button
                    onClick={addMedication}
                    className="px-6 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {medications.map((med, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-4 py-2 bg-[#e0f2fe] text-[#0891b2] rounded-full"
                    >
                      <span className="text-sm">{med}</span>
                      <button
                        onClick={() => removeMedication(index)}
                        className="hover:bg-[#0891b2] hover:text-white rounded-full p-1 transition-all"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl mb-6">Lifestyle Factors</h2>

              <div className="space-y-4">
                {[
                  {
                    label: "Smoking",
                    description: "Does the patient smoke?",
                    state: smoking,
                    setState: setSmoking,
                  },
                  {
                    label: "Alcohol Consumption",
                    description: "Regular alcohol consumption?",
                    state: alcohol,
                    setState: setAlcohol,
                  },
                  {
                    label: "Pregnancy",
                    description: "Is the patient pregnant?",
                    state: pregnancy,
                    setState: setPregnancy,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all"
                  >
                    <div>
                      <div className="text-base mb-1">{item.label}</div>
                      <div className="text-sm text-gray-600">
                        {item.description}
                      </div>
                    </div>
                    <button
                      onClick={() => item.setState(!item.state)}
                      className={`relative w-14 h-8 rounded-full transition-all ${
                        item.state ? "bg-[#0891b2]" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${
                          item.state ? "right-1" : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleNext}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all"
            >
              <span>{step === 3 ? "Continue to Upload" : "Next"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
