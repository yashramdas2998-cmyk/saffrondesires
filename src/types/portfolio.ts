export type VisualType = "mobius" | "runrun" | "socialx" | "acuity" | "canvas" | "ai-copilot" | "devops" | "paisapop" | "fintech" | "lucio" | "dita" | "ved" | "finova";

export interface ProjectMetric {
  label: string;
  value: string;
  context?: string;
  subtext?: string;
  formulaNote?: string;
  trend?: "up" | "down" | "neutral";
}

export interface OwnershipStatement {
  role: string;
  scope: string[];
  peerPairing: string;
  technicalConstraints: string;
}

export interface MessyMiddleItem {
  title: string;
  type: "pivot" | "trade-off" | "failure" | "rejection";
  whatHappened: string;
  strategicResolution: string;
  impactResult: string;
}

export interface UserJourneyStep {
  step: string;
  legacyFriction: string;
  redesignedExperience: string;
  timeSaved: string;
}

export interface DesignToken {
  name: string;
  value: string;
  type: "color" | "typography" | "spacing" | "radius" | "surface" | "state" | "alert" | "marker" | "topic";
  description?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  client?: string;
  businessHeadline: string;
  subtitle: string;
  problem?: string;
  problemSummary?: string;
  howISolved?: string;
  impactSummary?: string;
  impact?: string;
  category: string;
  year: string;
  role: string;
  timeline?: string;
  team?: string;
  accentColor: string;
  bgPattern?: string;
  visualType: VisualType;
  ownership?: OwnershipStatement;
  businessContext?: {
    revenueProblem: string;
    targetMetric: string;
    affectedUsers: string;
    researchMethod: string;
  };
  metrics: ProjectMetric[];
  userJourney?: UserJourneyStep[];
  messyMiddle?: MessyMiddleItem[];
  solution: string;
  keyFeatures?: {
    title: string;
    description: string;
    impact: string;
    stateMachine?: string;
  }[];
  tags: string[];
  tokens?: DesignToken[];
  accessibilityStandards?: string[];
  figmaLink?: string;
  liveUrl?: string;
  story?: {
    messyMiddle: string;
    pivots: { from: string; to: string; reason: string }[];
    tokens: DesignToken[];
  };
}

export interface ExperienceMetricChip {
  label: string;
  value: string;
  badgeType?: "emerald" | "blue" | "amber" | "purple";
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  yearRange?: string;
  location: string;
  type: string;
  description: string;
  highlights: string[];
  skills: string[];
  current?: boolean;
  metricChips?: ExperienceMetricChip[];
}

export interface CraftDiscipline {
  id: string;
  name: string;
  shortTag: string;
  color: "yellow" | "green" | "pink" | "blue";
  iconType: "dots" | "palette" | "puzzle" | "eyes";
  statement: string;
  description: string;
  principles: string[];
  tools: string[];
}

export interface DesignPrinciple {
  id: string;
  number: string;
  title: string;
  statement?: string;
  elaboration?: string;
  description?: string;
  example?: string;
  category?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  relationship: string;
}
