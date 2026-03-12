import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Upload, FileText, Camera, Check, X } from "lucide-react";
import logo from "/logo.png";

export function UploadPage() {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadMode, setUploadMode] = useState<"pdf" | "camera">("pdf");

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    const fileNames = files.map((f) => f.name);
    setUploadedFiles([...uploadedFiles, ...fileNames]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const fileNames = files.map((f) => f.name);
      setUploadedFiles([...uploadedFiles, ...fileNames]);
      // Reset input
      e.target.value = "";
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleAnalyze = () => {
    navigate("/processing");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/patient-form")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <img src={logo} alt="Auralis" className="h-10" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Upload Blood Test Results</h1>
          <p className="text-gray-600">
            Upload PDF reports or scan documents with your camera
          </p>
        </div>

        {/* Upload Mode Toggle */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setUploadMode("pdf")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${
              uploadMode === "pdf"
                ? "bg-[#0891b2] text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>PDF Upload</span>
          </button>
          <button
            onClick={() => setUploadMode("camera")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${
              uploadMode === "camera"
                ? "bg-[#0891b2] text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Camera className="w-5 h-5" />
            <span>Camera Scan</span>
          </button>
        </div>

        {uploadMode === "pdf" ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            {/* Drag and Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                isDragging
                  ? "border-[#0891b2] bg-[#e0f2fe]"
                  : "border-gray-300 hover:border-[#0891b2] hover:bg-gray-50"
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-[#e0f2fe] rounded-full">
                  <Upload className="w-8 h-8 text-[#0891b2]" />
                </div>
                <div>
                  <h3 className="text-lg mb-2">
                    Drag and drop your files here
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Supports PDF, JPG, PNG files up to 10MB
                  </p>
                </div>
                <label className="cursor-pointer">
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <div className="px-6 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all">
                    Browse Files
                  </div>
                </label>
              </div>
            </div>

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div className="mt-6 space-y-2">
                <h3 className="text-lg mb-3">Uploaded Files</h3>
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#e0f2fe] rounded">
                        <FileText className="w-5 h-5 text-[#0891b2]" />
                      </div>
                      <div>
                        <div className="text-sm">{file}</div>
                        <div className="text-xs text-gray-500">
                          Upload complete
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-green-100 rounded-full">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="p-1 hover:bg-red-100 rounded-full transition-all"
                      >
                        <X className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            {/* Camera Interface */}
            <div className="aspect-video bg-gray-900 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <Camera className="w-16 h-16 text-gray-400" />
              </div>
              <div className="absolute inset-0 border-2 border-[#0891b2] rounded-xl m-8" />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setUploadedFiles([
                    ...uploadedFiles,
                    `scan-${Date.now()}.jpg`,
                  ]);
                }}
                className="flex-1 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all"
              >
                Capture Image
              </button>
              <button
                onClick={() => {
                  // Remove the last captured image
                  if (uploadedFiles.length > 0) {
                    setUploadedFiles(uploadedFiles.slice(0, -1));
                  }
                }}
                disabled={uploadedFiles.length === 0}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Retake
              </button>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-4">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileText className="w-8 h-8 text-gray-400" />
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={() => navigate("/patient-form")}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
          >
            Back
          </button>
          <button
            onClick={handleAnalyze}
            disabled={uploadedFiles.length === 0}
            className="flex-1 py-3 bg-[#0891b2] text-white rounded-lg hover:bg-[#0e7490] transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Analyze with AI ({uploadedFiles.length} file
            {uploadedFiles.length !== 1 ? "s" : ""})
          </button>
        </div>
      </div>
    </div>
  );
}
