import type { CSSProperties } from "react";

import type { RangeSetting } from "@/config/growth";

interface RangeFieldProps {
  id: string;
  label: string;
  value: number;
  range: RangeSetting;
  displayValue: string;
  onChange: (value: number) => void;
}

export function RangeField({ id, label, value, range, displayValue, onChange }: RangeFieldProps) {
  const progress = ((value - range.min) / (range.max - range.min)) * 100;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.95rem] font-medium">
          {label}
        </label>
        <output htmlFor={id} className="text-sm font-semibold tabular-nums">
          {displayValue}
        </output>
      </div>

      <input
        id={id}
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        aria-valuetext={displayValue}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range-input mt-4"
        style={{ "--range-progress": `${progress}%` } as CSSProperties}
      />
    </div>
  );
}
