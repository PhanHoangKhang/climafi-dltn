export type ClimateHazard = "Flood" | "Heat" | "Drought" | "Storm";

export interface AdaptationSolution {
  id: string;
  name: string;
  category: string;
  description: string;
  estimatedCost: number;
  annualMaintenanceCost: number;
  expectedLossReduction: number;
  implementationDuration: string;
  effectiveness: "High" | "Medium";
  suitableFor: string[];
  hazards: ClimateHazard[];
  suitableAssets: string[];
  imageUrl: string;
  maintenanceNotes: string[];
  implementationSteps: string[];
  assumptions: string[];
}

// Illustrative project mock values only. They are not supplier quotes or verified outcome claims.
export const mockSolutions: AdaptationSolution[] = [
  {
    id: "SOL-001",
    name: "Flood Barrier System",
    category: "Physical Protection",
    description: "Install removable flood barriers around vulnerable entrances and facility areas.",
    estimatedCost: 500000000,
    annualMaintenanceCost: 20000000,
    expectedLossReduction: 180000000,
    implementationDuration: "2-3 months",
    effectiveness: "High",
    suitableFor: ["Food Processing", "Manufacturing"],
    hazards: ["Flood"],
    suitableAssets: ["Facility entrances", "Loading bays", "Ground-level equipment"],
    imageUrl: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1000&q=80",
    maintenanceNotes: ["Inspect seals and removable panels before the wet season.", "Clear debris from drainage points around protected entrances."],
    implementationSteps: ["Survey entry points and confirm the intended protection line.", "Measure openings and check access, egress and drainage requirements.", "Install barriers and verify fit with the site team."],
    assumptions: ["Cost, maintenance and avoided-loss values are from the project mock fixture.", "Site-specific engineering, permitting, taxes and downtime are not separately itemized.", "The High effectiveness label is illustrative and is not a verified performance rating."],
  },
  {
    id: "SOL-002",
    name: "Elevated Equipment Platform",
    category: "Asset Protection",
    description: "Raise critical machinery and electrical equipment above expected flood levels.",
    estimatedCost: 320000000,
    annualMaintenanceCost: 12000000,
    expectedLossReduction: 110000000,
    implementationDuration: "1-2 months",
    effectiveness: "High",
    suitableFor: ["Food Processing", "Manufacturing"],
    hazards: ["Flood"],
    suitableAssets: ["Production machinery", "Electrical panels", "Control systems"],
    imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=80",
    maintenanceNotes: ["Inspect supports, fixings and access routes during routine facility checks.", "Keep electrical connections and service clearances accessible."],
    implementationSteps: ["Identify critical equipment and measure current floor elevations.", "Confirm loading, vibration, utility and access requirements with a qualified engineer.", "Install the platform, relocate equipment and test connections."],
    assumptions: ["Cost, maintenance and avoided-loss values are from the project mock fixture.", "Structural design, equipment relocation and production downtime may change actual costs.", "The High effectiveness label is illustrative and is not a verified performance rating."],
  },
  {
    id: "SOL-003",
    name: "Improved Drainage System",
    category: "Water Management",
    description: "Upgrade drainage channels and install water pumps to reduce water accumulation.",
    estimatedCost: 220000000,
    annualMaintenanceCost: 18000000,
    expectedLossReduction: 75000000,
    implementationDuration: "1-2 months",
    effectiveness: "Medium",
    suitableFor: ["Food Processing", "Agriculture"],
    hazards: ["Flood"],
    suitableAssets: ["Site drainage", "Yards and access roads", "Low-lying work areas"],
    imageUrl: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=80",
    maintenanceNotes: ["Remove silt and waste from channels and inlet screens.", "Test pumps and inspect power connections on a routine schedule."],
    implementationSteps: ["Review site drainage paths and identify ponding locations.", "Size channels and pumping needs through a site assessment.", "Install drainage improvements and test water flow under operating conditions."],
    assumptions: ["Cost, maintenance and avoided-loss values are from the project mock fixture.", "The fixture does not include a site survey, pump sizing or energy-use estimate.", "The Medium effectiveness label is illustrative and is not a verified performance rating."],
  },
  {
    id: "SOL-004",
    name: "Waterproof Storage Area",
    category: "Inventory Protection",
    description: "Improve storage areas to protect raw materials and finished goods from floodwater.",
    estimatedCost: 150000000,
    annualMaintenanceCost: 8000000,
    expectedLossReduction: 55000000,
    implementationDuration: "1 month",
    effectiveness: "Medium",
    suitableFor: ["Food Processing", "Agriculture"],
    hazards: ["Flood"],
    suitableAssets: ["Raw materials", "Finished goods", "Packaging and supplies"],
    imageUrl: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=80",
    maintenanceNotes: ["Inspect seals, raised shelving and moisture barriers.", "Keep stored goods within marked protected areas."],
    implementationSteps: ["Review storage layout and identify flood-sensitive inventory.", "Select suitable barriers, raised storage and moisture protection for the site.", "Install the improvements and update inventory handling procedures."],
    assumptions: ["Cost, maintenance and avoided-loss values are from the project mock fixture.", "Inventory quantity, material choice and site-specific works are not itemized.", "The Medium effectiveness label is illustrative and is not a verified performance rating."],
  },
];
