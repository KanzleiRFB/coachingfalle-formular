import React, { useState } from "react";
import ProgressBar from "./components/ProgressBar";
import StepPersonalData from "./components/StepPersonalData";
import StepQuestionnaire from "./components/StepQuestionnaire";
import StepUploadDocuments from "./components/StepUploadDocuments";

export default function App() {
  const [step, setStep] = useState(0);
  const totalSteps = 3;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    contractDate: "",
    revoked: "",
    contractType: "",
  });

  const [files, setFiles] = useState([]);

  const nextStep = () => {
    if (step < totalSteps - 1) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = () => {
    // Hier später Backend-Anbindung
    console.log("Formulardaten:", formData);
    console.log("Dateien:", files);
    alert("Formular wurde abgeschickt! (Backend folgt)");
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Kostenlose Ersteinschätzung</h1>
      <ProgressBar step={step} totalSteps={totalSteps} />

      {step === 0 && (
        <StepPersonalData formData={formData} setFormData={setFormData} />
      )}
      {step === 1 && (
        <StepQuestionnaire formData={formData} setFormData={setFormData} />
      )}
      {step === 2 && (
        <StepUploadDocuments files={files} setFiles={setFiles} />
      )}

      <div className="mt-6 flex justify-between">
        {step > 0 && (
          <button
            onClick={prevStep}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Zurück
          </button>
        )}
        {step < totalSteps - 1 ? (
          <button
            onClick={nextStep}
            className="ml-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Weiter
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="ml-auto px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Abschicken
          </button>
        )}
      </div>
    </div>
  );
}
