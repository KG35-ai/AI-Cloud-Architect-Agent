export interface ServiceRecommendation {
  name: string;
  category: "Compute" | "Database" | "Storage" | "Networking" | "Security" | "AI/Analytics" | "Operations";
  reasoning: string;
  tier?: string;
}

export interface CostBreakdownItem {
  service: string;
  costUsd: number;
  unit?: string;
  details?: string;
}

export interface CostEstimate {
  totalMonthlyUsd: number;
  breakdown: CostBreakdownItem[];
  optimizationTips: string[];
}

export interface TerraformHcl {
  mainTf: string;
  variablesTf: string;
  outputsTf: string;
}

export interface GcloudCommand {
  description: string;
  command: string;
}

export interface RiskAndTradeoff {
  risk: string;
  impact: string;
  mitigation: string;
}

export interface WellArchitectedScores {
  operationalExcellence: number; // 0 - 100
  security: number;
  reliability: number;
  performanceEfficiency: number;
  costOptimization: number;
}

export interface DiagramNode {
  id: string;
  label: string;
  category: "Edge" | "Compute" | "Database" | "Storage" | "Networking" | "Security" | "AI/Analytics" | "Operations";
  iconName?: string;
  tier: "Client/Edge" | "Ingress/Security" | "Compute/App" | "Data/Persistence" | "Analytics/AI" | "Management/Ops";
  details?: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label: string;
  protocol?: string;
}

export interface ArchitectureProposal {
  title: string;
  summary: string;
  requirements: string[];
  recommendedServices: ServiceRecommendation[];
  architectureOverview: string;
  securityConsiderations: string[];
  networkingDesign: string;
  storageStrategy: string;
  databaseRecommendation: string;
  deploymentStrategy: string;
  monitoringLogging: string;
  disasterRecovery: string;
  costEstimate: CostEstimate;
  terraformHcl: TerraformHcl;
  gcloudCommands: GcloudCommand[];
  kubernetesYaml?: string;
  cicdPipeline: string;
  risksAndTradeoffs: RiskAndTradeoff[];
  futureImprovements: string[];
  wellArchitectedScores: WellArchitectedScores;
  diagramNodes: DiagramNode[];
  diagramEdges: DiagramEdge[];
}

export interface ArchitectureRequest {
  prompt: string;
  industry?: string;
  trafficScale?: string;
  availability?: string;
  budget?: string;
  compliance?: string;
  preferredServices?: string;
  environment?: "development" | "staging" | "production";
}
