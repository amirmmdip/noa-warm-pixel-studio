import { estimateGrowth } from "@/lib/growth-estimate";

describe("estimateGrowth", () => {
  it("with no growth, totals are twelve equal months", () => {
    const { totals } = estimateGrowth({ monthlyVisits: 1000, conversionRate: 2, leadValue: 50, monthlyGrowth: 0 });

    expect(totals).toEqual({ visits: 12000, leads: 240, revenue: 12000 });
  });

  it("compounds visits month over month", () => {
    const { months } = estimateGrowth({ monthlyVisits: 1000, conversionRate: 10, leadValue: 1, monthlyGrowth: 10 });

    expect(months[1]?.visits).toBe(1100);
    expect(months[2]?.visits).toBe(1210);
    expect(months[2]?.leads).toBe(121);
  });
});
