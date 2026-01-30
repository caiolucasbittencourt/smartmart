import React from "react";
import { Upload } from "lucide-react";

export const UploadButton = ({
  label,
  onChange,
  color,
}: {
  label: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  color: string;
}) => (
  <label
    className={`cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 px-4 py-2 rounded-lg flex gap-2 items-center text-sm font-medium transition-all hover:text-white group`}
  >
    <Upload size={16} className="group-hover:text-blue-400 transition-colors" />{" "}
    {label}
    <input type="file" className="hidden" onChange={onChange} />
  </label>
);
