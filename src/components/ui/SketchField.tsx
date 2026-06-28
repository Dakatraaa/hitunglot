"use client";
import { InputHTMLAttributes } from "react";

interface SketchFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  tooltip?: string;
  optional?: boolean;
  hint?: string;
}

export default function SketchField({ label, tooltip, optional, hint, className = "", ...props }: SketchFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
        {label}
        {optional && (
          <span className="text-[10px] bg-gray-100 text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">
            opsional
          </span>
        )}
        {tooltip && (
          <span
            title={tooltip}
            className="w-3.5 h-3.5 border-[1.5px] border-gray-300 rounded-full inline-flex items-center justify-center text-[9px] text-gray-400 cursor-help flex-shrink-0"
          >
            ?
          </span>
        )}
      </label>
      <input
        className={`sketch-field text-sm ${optional ? "field-optional" : ""} ${className}`}
        {...props}
      />
      {hint && <p className="text-[10px] text-gray-400 leading-relaxed">{hint}</p>}
    </div>
  );
}
