export const mockFinancials = {
  smeId: "SME-001",

  investment: {
    totalCost: 500000000,
    ownCapital: 150000000,
    financingRequired: 350000000,
  },

  assumptions: {
    annualAvoidedLoss: 180000000,
    annualMaintenanceCost: 20000000,
    loanInterestRate: 0.08,
    loanTermYears: 5,
  },

  existingFinancials: {
    annualOperatingCashFlow: 240000000,
    existingAnnualDebtService: 100000000,
  },

  projection: [
    { year: 0, cashFlow: -500000000 },
    { year: 1, cashFlow: 160000000 },
    { year: 2, cashFlow: 160000000 },
    { year: 3, cashFlow: 160000000 },
    { year: 4, cashFlow: 160000000 },
    { year: 5, cashFlow: 160000000 },
  ],

  currency: "VND",
};

