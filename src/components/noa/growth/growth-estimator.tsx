import { useMemo, useState } from "react";

import { useTweenedNumbers } from "@/animations/use-tweened-numbers";
import { growthConfig, type GrowthInputKey } from "@/config/growth";
import { useLanguage } from "@/i18n/language-context";
import { estimateGrowth, type GrowthInputs } from "@/lib/growth-estimate";

import { GrowthChart } from "./growth-chart";
import { RangeField } from "./range-field";

const inputOrder: { key: GrowthInputKey; label: "visits" | "conversion" | "leadValue" | "growth" }[] = [
  { key: "monthlyVisits", label: "visits" },
  { key: "conversionRate", label: "conversion" },
  { key: "leadValue", label: "leadValue" },
  { key: "monthlyGrowth", label: "growth" },
];

export function GrowthEstimator() {
  const { dict, locale } = useLanguage();
  const config = growthConfig[locale];
  const [inputs, setInputs] = useState<GrowthInputs>(config.defaults);

  const numberLocale = locale === "fa" ? "fa-IR" : "en-US";

  const formatters = useMemo(
    () => ({
      number: new Intl.NumberFormat(numberLocale, { maximumFractionDigits: 0 }),
      compact: new Intl.NumberFormat(numberLocale, { notation: "compact", maximumFractionDigits: 1 }),
      percent: new Intl.NumberFormat(numberLocale, { maximumFractionDigits: 1 }),
    }),
    [numberLocale],
  );

  const estimate = estimateGrowth(inputs);
  const monthlyRevenue = estimate.months.map((month) => month.revenue);
  const { visits, leads, revenue } = estimate.totals;

  const animated = useTweenedNumbers([...monthlyRevenue, visits, leads, revenue]);
  const animatedSeries = animated.slice(0, monthlyRevenue.length);
  const [shownVisits = 0, shownLeads = 0, shownRevenue = 0] = animated.slice(monthlyRevenue.length);

  const withCurrency = (value: number) => `${formatters.compact.format(value)} ${dict.growth.currency}`;

  const formatInput = (key: GrowthInputKey, value: number) => {
    if (key === "conversionRate" || key === "monthlyGrowth") return `${formatters.percent.format(value)}${locale === "fa" ? "٪" : "%"}`;
    if (key === "leadValue") return withCurrency(value);
    return formatters.number.format(value);
  };

  const monthLabels = estimate.months.map((month) =>
    locale === "fa" ? formatters.number.format(month.month) : `${dict.growth.monthShort}${month.month}`,
  );

  const results = [
    { label: dict.growth.results.views, value: formatters.compact.format(shownVisits) },
    { label: dict.growth.results.conversion, value: formatInput("conversionRate", inputs.conversionRate) },
    { label: dict.growth.results.leads, value: formatters.number.format(shownLeads) },
    { label: dict.growth.results.revenue, value: withCurrency(shownRevenue) },
  ];

  return (
    <div className="estimator-panel grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
      <div className="border-b border-border p-6 md:p-10 lg:border-b-0 lg:border-e">
        <h3 className="text-sm font-semibold text-muted-foreground">{dict.growth.controlsTitle}</h3>

        <div className="mt-8 flex flex-col gap-8">
          {inputOrder.map(({ key, label }) => (
            <RangeField
              key={key}
              id={`growth-${key}`}
              label={dict.growth.inputs[label]}
              value={inputs[key]}
              range={config.ranges[key]}
              displayValue={formatInput(key, inputs[key])}
              onChange={(value) => setInputs((current) => ({ ...current, [key]: value }))}
            />
          ))}
        </div>
      </div>

      <div className="p-6 md:p-10">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold">{dict.growth.chartTitle}</h3>
          <p className="text-sm text-muted-foreground">{dict.growth.chartCaption}</p>
        </div>

        <div className="mt-8">
          <GrowthChart values={animatedSeries} labels={monthLabels} formatValue={withCurrency} />
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border md:grid-cols-4" aria-live="polite">
          {results.map((result) => (
            <div key={result.label} className="bg-card p-4 md:p-5">
              <dt className="text-xs text-muted-foreground">{result.label}</dt>
              <dd className="mt-2 text-xl font-bold tabular-nums md:text-2xl">{result.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{dict.growth.disclaimer}</p>
      </div>
    </div>
  );
}
