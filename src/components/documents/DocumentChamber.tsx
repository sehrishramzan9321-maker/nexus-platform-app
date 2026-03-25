import React, { useState, useRef } from "react";
import { Button } from "../ui/Button";
import SignatureCanvas from "react-signature-canvas";

interface DocumentItem {
  name: string;
  status: "Draft" | "In Review" | "Signed";
}

const DocumentChamber: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"Draft" | "In Review" | "Signed">("Draft");

  const sigCanvas = useRef<SignatureCanvas | null>(null);

  const handleUpload = () => {
    if (!file) return;

    const newDoc: DocumentItem = {
      name: file.name,
      status,
    };

    setDocuments([newDoc, ...documents]);
    setFile(null);
  };

  const clearSignature = () => {
    sigCanvas.current?.clear();
  };

  return (
    <div className="w-full text-sm space-y-3">

      <h2 className="font-semibold text-gray-700">📄 Documents</h2>

      {/* UPLOAD */}
      <input
        type="file"
        className="text-xs"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <select
        className="border p-1 rounded w-full text-xs"
        onChange={(e) => setStatus(e.target.value as any)}
      >
        <option>Draft</option>
        <option>In Review</option>
        <option>Signed</option>
      </select>

      <Button size="xs" onClick={handleUpload}>
        Upload
      </Button>

      {/* DOCUMENT LIST */}
      <div className="max-h-24 overflow-y-auto space-y-1">
        {documents.map((doc, index) => (
          <div
            key={index}
            className="flex justify-between text-xs border p-2 rounded"
          >
            <span className="truncate">{doc.name}</span>
            <span className="font-medium">{doc.status}</span>
          </div>
        ))}
      </div>

      {/* SIGNATURE */}
      <div>
        <p className="text-xs font-medium mb-1">Signature</p>

        <SignatureCanvas
          ref={sigCanvas}
          penColor="black"
          canvasProps={{
            width: 250,
            height: 80,
            className: "border rounded w-full",
          }}
        />

        <Button size="xs" onClick={clearSignature} className="mt-1">
          Clear
        </Button>
      </div>
    </div>
  );
};

export default DocumentChamber;