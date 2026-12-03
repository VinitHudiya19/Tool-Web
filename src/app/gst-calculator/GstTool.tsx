"use client";

import { useState } from "react";
import { CalcShell, NumberField, OptionGroup } from "@/components/calc/ui";

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const money = (paise: number) => currency.format(paise / 100);

export default function GstTool() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [supply, setSupply] = useState<"within" | "between">("within");

  const rupees = Number(amount);
  const percent = Number(rate);
  const valid = amount.trim() && rate.trim() && rupees >= 0 && rupees <= 1e9 && percent >= 0 && percent <= 100;
  const inputPaise = Math.round(rupees * 100);
  const factor = 1 + percent / 100;
  const base = mode === "add" ? inputPaise : Math.round(inputPaise / factor);
  const total = mode === "add" ? inputPaise + Math.round(inputPaise * percent / 100) : inputPaise;
  const tax = total - base;
  const central = Math.floor(tax / 2);
  const figures = [
    { label: "Before GST", paise: base },
    { label: "GST amount", paise: tax },
    ...(supply === "within"
      ? [{ label: "CGST", paise: central }, { label: "SGST or UTGST", paise: tax - central }]
      : [{ label: "IGST", paise: tax }]),
    { label: "Including GST", paise: total },
  ];

  return (
    <CalcShell>
      <OptionGroup label="Calculation" value={mode} onChange={setMode} options={[
        { id: "add", label: "Add GST" }, { id: "remove", label: "Remove GST" },
      ]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label={mode === "add" ? "Price before GST" : "Price including GST"} value={amount} onChange={setAmount} min={0} max={1e9} step={0.01} prefix="₹" />
        <NumberField label="GST rate" value={rate} onChange={setRate} min={0} max={100} step={0.01} suffix="%" hint="Enter the rate that applies to your supply." />
      </div>
      <OptionGroup label="Supply type" value={supply} onChange={setSupply} options={[
        { id: "within", label: "Within state or UT" }, { id: "between", label: "Between states or UTs" },
      ]} />
      <div aria-live="polite" className="rounded-lg bg-[#f2f1ff] p-4">
        {valid ? (
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {figures.map(({ label, paise }) => (
              <div key={label}>
                <dt className="text-xs font-semibold text-text-2">{label}</dt>
                <dd className="mt-0.5 break-words text-lg font-bold text-text-custom">{money(paise)}</dd>
              </div>
            ))}
          </dl>
        ) : <p className="text-sm text-text-2">Enter a price from ₹0 to ₹100 crore and a GST rate from 0% to 100%.</p>}
      </div>
    </CalcShell>
  );
}
