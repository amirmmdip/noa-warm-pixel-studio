export interface GrowthInputs {
  /** Visits in the first month. */
  monthlyVisits: number;
  /** Share of visits that become leads, in percent. */
  conversionRate: number;
  /** Average value of one lead, in the selected currency. */
  leadValue: number;
  /** Month-over-month visit growth, in percent. */
  monthlyGrowth: number;
}

export interface MonthEstimate {
  month: number;
  visits: number;
  leads: number;
  revenue: number;
}

export interface GrowthEstimate {
  months: MonthEstimate[];
  totals: Omit<MonthEstimate, "month">;
}

/** Hypothetical projection: visits compound monthly, leads and revenue follow. */
export function estimateGrowth(inputs: GrowthInputs, monthCount = 12): GrowthEstimate {
  const months: MonthEstimate[] = [];

  for (let index = 0; index < monthCount; index++) {
    const visits = Math.round(inputs.monthlyVisits * Math.pow(1 + inputs.monthlyGrowth / 100, index));
    const leads = Math.round((visits * inputs.conversionRate) / 100);

    months.push({ month: index + 1, visits, leads, revenue: leads * inputs.leadValue });
  }

  const totals = months.reduce(
    (sum, month) => ({
      visits: sum.visits + month.visits,
      leads: sum.leads + month.leads,
      revenue: sum.revenue + month.revenue,
    }),
    { visits: 0, leads: 0, revenue: 0 },
  );

  return { months, totals };
}
