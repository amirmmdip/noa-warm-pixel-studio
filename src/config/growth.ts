import type { GrowthInputs } from "@/lib/growth-estimate";
import type { Locale } from "@/i18n/types";

export interface RangeSetting {
  min: number;
  max: number;
  step: number;
}

export type GrowthInputKey = keyof GrowthInputs;

interface GrowthLocaleConfig {
  defaults: GrowthInputs;
  ranges: Record<GrowthInputKey, RangeSetting>;
}

const sharedRanges = {
  monthlyVisits: { min: 500, max: 50000, step: 500 },
  conversionRate: { min: 0.5, max: 10, step: 0.1 },
  monthlyGrowth: { min: 0, max: 20, step: 1 },
} satisfies Partial<Record<GrowthInputKey, RangeSetting>>;

/** Example assumptions for the estimator. Lead value differs per currency. */
export const growthConfig: Record<Locale, GrowthLocaleConfig> = {
  fa: {
    defaults: { monthlyVisits: 3000, conversionRate: 2, leadValue: 2_000_000, monthlyGrowth: 5 },
    ranges: { ...sharedRanges, leadValue: { min: 500_000, max: 20_000_000, step: 500_000 } },
  },
  en: {
    defaults: { monthlyVisits: 3000, conversionRate: 2, leadValue: 150, monthlyGrowth: 5 },
    ranges: { ...sharedRanges, leadValue: { min: 20, max: 2000, step: 10 } },
  },
};
