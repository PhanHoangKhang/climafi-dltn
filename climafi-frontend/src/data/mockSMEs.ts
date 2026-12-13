export interface SME {
  id: string;
  businessName: string;
  industry: string;
  location: {
    address: string;
    district: string;
    city: string;
    country: string;
  };
  establishedYear: number;
  employeeCount: number;
  annualRevenue: number;
  annualOperatingCost: number;
  existingDebt: number;
  existingAnnualDebtService: number;
  assets: {
    name: string;
    value: number;
    vulnerability: "Low" | "Medium" | "High";
  }[];
  previousFloodDamage: number;
  status: "Assessment Ready" | "Pending" | "Under Review";
}

export const mockSMEs: SME[] = [
  {
    id: "SME-001",
    businessName: "Mekong Fresh Food Co., Ltd.",
    industry: "Food Processing",
    location: {
      address: "45 Nguyen Trai",
      district: "Ninh Kieu",
      city: "Can Tho",
      country: "Vietnam",
    },
    establishedYear: 2018,
    employeeCount: 42,
    annualRevenue: 3200000000,
    annualOperatingCost: 2700000000,
    existingDebt: 400000000,
    existingAnnualDebtService: 100000000,
    assets: [
      {
        name: "Processing Facility",
        value: 1800000000,
        vulnerability: "High",
      },
      {
        name: "Production Machinery",
        value: 950000000,
        vulnerability: "High",
      },
      {
        name: "Inventory",
        value: 350000000,
        vulnerability: "Medium",
      },
    ],
    previousFloodDamage: 180000000,
    status: "Assessment Ready",
  },
  {
    id: "SME-002",
    businessName: "Can Tho Agri Supply",
    industry: "Agriculture & Distribution",
    location: {
      address: "120 Tran Hung Dao",
      district: "Cai Rang",
      city: "Can Tho",
      country: "Vietnam",
    },
    establishedYear: 2020,
    employeeCount: 25,
    annualRevenue: 2100000000,
    annualOperatingCost: 1800000000,
    existingDebt: 250000000,
    existingAnnualDebtService: 65000000,
    assets: [
      {
        name: "Storage Warehouse",
        value: 1200000000,
        vulnerability: "High",
      },
      {
        name: "Delivery Vehicles",
        value: 600000000,
        vulnerability: "Medium",
      },
    ],
    previousFloodDamage: 95000000,
    status: "Pending",
  },
  {
    id: "SME-003",
    businessName: "Delta Packaging Solutions",
    industry: "Manufacturing",
    location: {
      address: "88 Vo Van Kiet",
      district: "Binh Thuy",
      city: "Can Tho",
      country: "Vietnam",
    },
    establishedYear: 2016,
    employeeCount: 58,
    annualRevenue: 4800000000,
    annualOperatingCost: 4100000000,
    existingDebt: 600000000,
    existingAnnualDebtService: 140000000,
    assets: [
      {
        name: "Factory",
        value: 2400000000,
        vulnerability: "Medium",
      },
      {
        name: "Production Equipment",
        value: 1500000000,
        vulnerability: "Medium",
      },
    ],
    previousFloodDamage: 60000000,
    status: "Under Review",
  },
];

export const selectedSME = mockSMEs[0];