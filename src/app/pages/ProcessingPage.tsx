import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Activity, FileSearch, Brain, CheckCircle } from "lucide-react";
import logo from "/logo.png";

export function ProcessingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/results");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const steps = [
    { icon: FileSearch, label: "Reading documents", delay: 0 },
    { icon: Activity, label: "Extracting biomarkers", delay: 1 },
    { icon: Brain, label: "Analyzing biological anomalies", delay: 2 },
    { icon: CheckCircle, label: "Generating report", delay: 3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#e0f2fe] to-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-12">
          <img src={logo} alt="Auralis" className="h-20 mx-auto mb-4" />
        </div>

        {/* Main Animation */}
        <div className="bg-white rounded-2xl shadow-xl p-12 mb-8">
          <div className="flex flex-col items-center">
            {/* Pulsing Circle */}
            <div className="relative mb-8">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-[#0891b2] rounded-full blur-2xl"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="relative w-24 h-24 bg-gradient-to-br from-[#0891b2] to-[#06b6d4] rounded-full flex items-center justify-center"
              >
                <Brain className="w-12 h-12 text-white" />
              </motion.div>
            </div>

            <h2 className="text-2xl mb-2 text-center">
              AI Analysis in Progress
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Our advanced AI is analyzing biological anomalies
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-8 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 4.5, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-[#0891b2] to-[#06b6d4]"
              />
            </div>

            {/* Processing Steps */}
            <div className="w-full space-y-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: step.delay * 0.8 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-gray-50"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: step.delay * 0.8 + 0.2 }}
                      className="p-2 bg-[#e0f2fe] rounded-lg"
                    >
                      <Icon className="w-5 h-5 text-[#0891b2]" />
                    </motion.div>
                    <span className="text-gray-700">{step.label}</span>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: step.delay * 0.8 + 0.4 }}
                      className="ml-auto"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-5 h-5 border-2 border-[#0891b2] border-t-transparent rounded-full"
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500">
          This usually takes 30-60 seconds
        </p>
      </div>
    </div>
  );
}
