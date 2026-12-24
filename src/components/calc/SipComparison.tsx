import { formatCurrency, type CurrencyId } from "@/components/calc/ui";
import { projectGrowth } from "@/lib/calc/finance";

interface Props {
  monthly: number;
  years: number;
  annualRate: number;
  stepUp: number;
  atStart: boolean;
  currency: CurrencyId;
}

export default function SipComparison({ monthly, years, annualRate, stepUp, atStart, currency }: Props) {
  const months = Math.round(years * 12);
  const rows = Array.from({ length: Math.ceil(months / 12) }, (_, index) => {
    const month = Math.min((index + 1) * 12, months);
    const inputs = { principal: 0, contribution: monthly, annualRatePercent: annualRate, years: month / 12, contributeAtStart: atStart };
    const regular = projectGrowth(inputs);
    const stepped = stepUp ? projectGrowth({ ...inputs, annualIncreasePercent: stepUp }) : regular;
    return { month, regular, stepped };
  });
  const final = rows.at(-1);
  const csv = [
    ["Month", "Currency", "Starting monthly investment", "Assumed annual return (%)", "Step-up (%)", "Deposit timing", "Regular invested", "Regular balance", "Step-up invested", "Step-up balance"],
    ...rows.map(({ month, regular, stepped }) => [
      month, currency, monthly, annualRate, stepUp, atStart ? "Start of month" : "End of month",
      regular.totalInvested.toFixed(2), regular.futureValue.toFixed(2), stepped.totalInvested.toFixed(2), stepped.futureValue.toFixed(2),
    ]),
  ].map((row) => row.join(",")).join("\r\n");

  return (
    <details className="min-w-0 rounded-lg border border-border-custom p-4" open>
      <summary className="cursor-pointer font-semibold">Year-by-year SIP comparison</summary>
      <p className="my-3 text-sm text-text-2">
        {stepUp ? `Both plans start at ${formatCurrency(monthly, currency)} per month. The step-up plan raises this amount by ${stepUp}% each year.` : "Set an annual step-up above zero to compare an increasing investment with a fixed monthly amount."}
      </p>
      {final && stepUp > 0 && (
        <dl className="mb-4 grid gap-3 rounded-lg bg-surface p-3 text-sm sm:grid-cols-3">
          <div><dt>Extra contributions</dt><dd className="font-bold">{formatCurrency(final.stepped.totalInvested - final.regular.totalInvested, currency)}</dd></div>
          <div><dt>Extra projected growth</dt><dd className="font-bold">{formatCurrency(final.stepped.totalGain - final.regular.totalGain, currency)}</dd></div>
          <div><dt>Final monthly payment</dt><dd className="font-bold">{formatCurrency(monthly * (1 + stepUp / 100) ** (rows.length - 1), currency)}</dd></div>
        </dl>
      )}
      <div className="max-h-72 overflow-auto">
        <table className="w-full text-right text-xs tabular-nums">
          <caption className="sr-only">Cumulative contributions and projected balances in {currency}</caption>
          <thead className="sticky top-0 bg-white"><tr>
            {["Month", "Regular invested", "Regular balance", ...(stepUp ? ["Step-up invested", "Step-up balance"] : [])].map((label) => <th key={label} scope="col" className="px-2 py-2">{label}</th>)}
          </tr></thead>
          <tbody>{rows.map(({ month, regular, stepped }) => (
            <tr key={month} className="border-t border-border-custom">
              <th scope="row" className="px-2 py-2">{month}</th>
              <td className="px-2">{formatCurrency(regular.totalInvested, currency)}</td>
              <td className="px-2">{formatCurrency(regular.futureValue, currency)}</td>
              {stepUp > 0 && <><td className="px-2">{formatCurrency(stepped.totalInvested, currency)}</td><td className="px-2">{formatCurrency(stepped.futureValue, currency)}</td></>}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <a href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`} download="sip-comparison.csv" className="mt-3 inline-block text-sm font-semibold text-primary underline">Download comparison (CSV)</a>
    </details>
  );
}
