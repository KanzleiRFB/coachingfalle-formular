import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";

export default function StepUploadDocuments({ files, setFiles }) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      setFiles([...files, ...acceptedFiles]);
    },
    [files, setFiles]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: [".pdf", ".jpg", ".jpeg", ".png", ".docx"],
  });

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Dokumente hochladen</h2>
      <div
        {...getRootProps()}
        className="border-2 border-dashed p-6 rounded-lg text-center cursor-pointer hover:bg-gray-50"
      >
        <input {...getInputProps()} />
        <p>Dateien hier ablegen oder klicken, um auszuwählen.</p>
        <p className="text-sm text-gray-500">Erlaubte Formate: PDF, JPG, PNG, DOCX</p>
      </div>
      <ul className="mt-4">
        {files.map((file, idx) => (
          <li key={idx} className="text-sm">
            📄 {file.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
