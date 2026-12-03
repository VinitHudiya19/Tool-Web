"use client";

import { useState } from "react";
import { CalcShell, NumberField } from "@/components/calc/ui";

const units = {
  B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, PB: 1e15,
  KiB: 2 ** 10, MiB: 2 ** 20, GiB: 2 ** 30, TiB: 2 ** 40, PiB: 2 ** 50,
};
type Unit = keyof typeof units;
const decimal: Unit[] = ["KB", "MB", "GB", "TB", "PB"];
const binary: Unit[] = ["KiB", "MiB", "GiB", "TiB", "PiB"];

function UnitSelect({ label, value, onChange }: { label: string; value: Unit; onChange: (value: Unit) => void }) {
  return (
    <label className="block text-sm font-medium text-text-2">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value as Unit)} className="mt-1.5 h-12 w-full rounded-lg border border-border-custom bg-bg px-3 text-text-custom">
        <option value="B">Bytes (B)</option>
        <optgroup label="Decimal">{decimal.map((unit) => <option key={unit}>{unit}</option>)}</optgroup>
        <optgroup label="Binary">{binary.map((unit) => <option key={unit}>{unit}</option>)}</optgroup>
      </select>
    </label>
  );
}

export default function DataStorageTool() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState<Unit>("TB");
  const [to, setTo] = useState<Unit>("GiB");
  const number = Number(amount);
  const converted = number * (units[from] / units[to]);
  const valid = amount.trim() && number >= 0 && Number.isFinite(converted);
  const output = valid ? `${Number(converted.toPrecision(12)).toLocaleString("en-US", {
    maximumSignificantDigits: 12,
    notation: (converted !== 0 && converted < 1e-6) || converted >= 1e15 ? "scientific" : "standard",
  })} ${to}` : "Enter a non-negative amount within range.";

  return (
    <CalcShell>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Amount" value={amount} onChange={setAmount} min={0} step={0.01} />
        <UnitSelect label="From" value={from} onChange={setFrom} />
        <UnitSelect label="To" value={to} onChange={setTo} />
      </div>
      <div className="rounded-lg bg-[#f2f1ff] px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-text-2">Converted size</p>
        <output className="mt-1 block break-words text-2xl font-bold text-text-custom" aria-live="polite">{output}</output>
      </div>
    </CalcShell>
  );
}
