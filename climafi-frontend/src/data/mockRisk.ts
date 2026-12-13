export const mockRisk = {
  smeId: "SME-001",

  overallRisk: "High",
  riskScore: 78,

  hazard: {
    type: "Flood",
    exposureLevel: "High",
    estimatedFloodDepth: 0.6,
    estimatedDuration: "6-12 hours",
    frequency: "Recurring seasonal exposure",
  },

  vulnerability: {
    level: "High",
    affectedAssets: [
      "Processing Facility",
      "Production Machinery",
      "Inventory",
    ],
    businessInterruption: "High",
    recoveryDifficulty: "Medium",
  },

  estimatedImpact: {
    potentialAnnualLoss: 180000000,
    potentialAssetDamage: 350000000,
    operationalDisruption: "3-5 days",
  },

  factors: [
    {
      name: "Location Exposure",
      level: "High",
      description: "Business location has elevated flood exposure.",
    },
    {
      name: "Asset Vulnerability",
      level: "High",
      description: "Important equipment is located at ground level.",
    },
    {
      name: "Business Dependency",
      level: "Medium",
      description: "Production activities may stop during flood events.",
    },
  ],

  dataSources: [
    "Mock local flood hazard dataset",
    "SME-provided business information",
    "Illustrative historical damage records",
  ],

  confidence: "Medium",
  lastAssessed: "2026-12-10",
};