import React from "react";

export default function ProgressBar({ step, totalSteps }) {
  const percentage = ((step + 1) / totalSteps) * 100;
  return (
    <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
      <div
        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
}
