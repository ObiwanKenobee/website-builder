import indicatorCsv from "../../framework/rhff-indicators.csv?raw";

export type RhffMeasurementDomainId = "M1" | "M2" | "M3" | "M4" | "M5" | "M6";
export type RhffIndicatorGroupId = RhffMeasurementDomainId | "X" | "Q";
export type RhffSignal = "supportive" | "mixed" | "constraint" | "unknown";
export type RhffEvidenceSource =
  | "lived-experience"
  | "community-deliberation"
  | "service-record"
  | "technical-observation"
  | "public-research"
  | "other";
export type RhffIndicatorRole =
  | "household_condition_candidate"
  | "cross_domain_context"
  | "measurement_process";

export interface RhffDomain {
  id: RhffMeasurementDomainId;
  title: string;
  shortTitle: string;
  description: string;
  kind: "measurement-domain";
}

export interface RhffIndicatorGroup {
  id: RhffIndicatorGroupId;
  title: string;
  shortTitle: string;
  description: string;
  kind: "measurement-domain" | "cross-cutting";
}

export interface RhffIndicator {
  id: string;
  legacyId: string;
  role: RhffIndicatorRole;
  measurementDomainId: RhffIndicatorGroupId;
  measurementDomainName: string;
  researchDomainId: string;
  researchDomainName: string;
  name: string;
  construct: string;
  type: string;
  primaryUnit: string;
  definition: string;
  unit: string;
  referencePeriod: string;
  method: string;
  direction: string;
  disaggregationPriority: string;
  privacyRisk: string;
  validationStatus: string;
  interpretationNotes: string;
  aggregationStatus: string;
}

export interface RhffObservation {
  id: string;
  indicatorId: string;
  waveId: string;
  signal: RhffSignal;
  value: string;
  source: RhffEvidenceSource;
  sourceReference: string;
  interpretation: string;
  recordedOn: string;
}

export interface MeasurementWave {
  id: string;
  label: string;
  date: string;
}

export interface RhffAdaptationProfile {
  country: string;
  region: string;
  settlement: "rural" | "peri-urban" | "urban" | "mobile" | "mixed" | "other";
  language: string;
  purpose: string;
  referencePeriod: string;
}

export interface RhffReadiness {
  conceptReview: boolean;
  translationReview: boolean;
  cognitiveTesting: boolean;
  accessibilityReview: boolean;
  approvalsConfirmed: boolean;
}

export interface RhffMeasurementExport {
  schemaVersion: "rhff-measurement-export/2";
  frameworkVersion: "0.2";
  exportedAt: string;
  adaptation: RhffAdaptationProfile;
  readiness: RhffReadiness;
  selectedIndicatorIds: string[];
  waves: MeasurementWave[];
  observations: RhffObservation[];
}

const measurementDomainIds = new Set<RhffMeasurementDomainId>(["M1", "M2", "M3", "M4", "M5", "M6"]);
const groupIds = new Set<RhffIndicatorGroupId>(["M1", "M2", "M3", "M4", "M5", "M6", "X", "Q"]);

export const rhffMeasurementDomains: RhffDomain[] = [
  {
    id: "M1",
    title: "Material Infrastructure & Resource Sovereignty",
    shortTitle: "Material foundations",
    description: "Water, sanitation, housing, energy, food access, essential services, ecological dependencies and resource agency.",
    kind: "measurement-domain",
  },
  {
    id: "M2",
    title: "Care & Time Justice",
    shortTitle: "Care & time",
    description: "Care availability, unpaid care, time distribution, rest, autonomy and support for care providers.",
    kind: "measurement-domain",
  },
  {
    id: "M3",
    title: "Emotional & Relational Wellbeing",
    shortTitle: "Relationships",
    description: "Safety, belonging, supportive relationships, dignity and access to appropriate help.",
    kind: "measurement-domain",
  },
  {
    id: "M4",
    title: "Economic Resilience & Intergenerational Mobility",
    shortTitle: "Economic resilience",
    description: "Livelihoods, assets, financial resilience, education, skills, tenure and opportunity over time.",
    kind: "measurement-domain",
  },
  {
    id: "M5",
    title: "Collective & Spiritual Capital",
    shortTitle: "Collective capacity",
    description: "Voluntary mutual aid, collective voice, institutional trust, inclusion, shared meaning and accountable community action.",
    kind: "measurement-domain",
  },
  {
    id: "M6",
    title: "Digital & AI Agency",
    shortTitle: "Digital agency",
    description: "Meaningful digital access, capability, data rights, privacy, human oversight and contestability.",
    kind: "measurement-domain",
  },
];

export const rhffIndicatorGroups: RhffIndicatorGroup[] = [
  ...rhffMeasurementDomains,
  {
    id: "X",
    title: "Cross-domain Context",
    shortTitle: "Context & systems",
    description: "Contextual and systems conditions that shape more than one measurement domain; interpret alongside, not inside, household-condition measures.",
    kind: "cross-cutting",
  },
  {
    id: "Q",
    title: "Measurement Process",
    shortTitle: "Evidence quality",
    description: "Instrument quality, data completeness, provenance, safe interpretation and accountability of the learning process.",
    kind: "cross-cutting",
  },
];

export function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      values.push(value);
      value = "";
    } else {
      value += character;
    }
  }

  if (quoted) throw new Error("Invalid RHFF indicator catalogue: unclosed quoted field.");
  values.push(value);
  return values;
}

export function parseRhffIndicatorsCsv(source: string): RhffIndicator[] {
  const lines = source.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0] ?? "");
  const index = new Map(headers.map((header, position) => [header, position]));
  const required = [
    "indicator_id", "legacy_id", "indicator_role", "measurement_domain_id",
    "measurement_domain", "research_domain_id", "research_domain_name",
    "indicator_name", "construct", "indicator_type", "primary_unit",
    "operational_definition", "unit_of_measure", "reference_period",
    "preferred_method", "direction_of_improvement", "disaggregation_priority",
    "privacy_risk", "validation_status", "interpretation_notes", "aggregation_status",
  ];
  const missing = required.filter((key) => !index.has(key));
  if (missing.length > 0) {
    throw new Error(`Invalid RHFF v0.2 catalogue. Missing columns: ${missing.join(", ")}`);
  }

  return lines.slice(1).filter((line) => line.trim().length > 0).map((line) => {
    const cells = parseCsvLine(line);
    const field = (key: string) => {
      const position = index.get(key);
      return position === undefined ? "" : (cells[position] ?? "");
    };
    const measurementDomainId = field("measurement_domain_id") as RhffIndicatorGroupId;
    const role = field("indicator_role") as RhffIndicatorRole;

    if (!groupIds.has(measurementDomainId)) {
      throw new Error(`Unknown RHFF measurement group: ${measurementDomainId}`);
    }
    if (!["household_condition_candidate", "cross_domain_context", "measurement_process"].includes(role)) {
      throw new Error(`Unknown RHFF indicator role: ${role}`);
    }

    return {
      id: field("indicator_id"),
      legacyId: field("legacy_id"),
      role,
      measurementDomainId,
      measurementDomainName: field("measurement_domain"),
      researchDomainId: field("research_domain_id"),
      researchDomainName: field("research_domain_name"),
      name: field("indicator_name"),
      construct: field("construct"),
      type: field("indicator_type"),
      primaryUnit: field("primary_unit"),
      definition: field("operational_definition"),
      unit: field("unit_of_measure"),
      referencePeriod: field("reference_period"),
      method: field("preferred_method"),
      direction: field("direction_of_improvement"),
      disaggregationPriority: field("disaggregation_priority"),
      privacyRisk: field("privacy_risk"),
      validationStatus: field("validation_status"),
      interpretationNotes: field("interpretation_notes"),
      aggregationStatus: field("aggregation_status"),
    };
  });
}

export const rhffIndicators = parseRhffIndicatorsCsv(indicatorCsv);

export function summarizeDomainEvidence(
  groupId: RhffIndicatorGroupId,
  observations: RhffObservation[],
  waveId: string,
) {
  const groupIndicators = new Set(
    rhffIndicators.filter((indicator) => indicator.measurementDomainId === groupId).map((indicator) => indicator.id),
  );
  const inGroup = observations.filter(
    (observation) => observation.waveId === waveId && groupIndicators.has(observation.indicatorId),
  );

  return {
    recorded: inGroup.length,
    supportive: inGroup.filter((item) => item.signal === "supportive").length,
    mixed: inGroup.filter((item) => item.signal === "mixed").length,
    constraints: inGroup.filter((item) => item.signal === "constraint").length,
    unknown: inGroup.filter((item) => item.signal === "unknown").length,
  };
}

export function getIndicatorRoleLabel(role: RhffIndicatorRole): string {
  switch (role) {
    case "household_condition_candidate": return "Household-condition candidate";
    case "cross_domain_context": return "Cross-domain context";
    case "measurement_process": return "Measurement-process indicator";
  }
}

export function createEmptyAdaptationProfile(): RhffAdaptationProfile {
  return {
    country: "",
    region: "",
    settlement: "rural",
    language: "",
    purpose: "",
    referencePeriod: "Use the period specified by each indicator; document local seasonality.",
  };
}

export function createEmptyReadiness(): RhffReadiness {
  return {
    conceptReview: false,
    translationReview: false,
    cognitiveTesting: false,
    accessibilityReview: false,
    approvalsConfirmed: false,
  };
}

export function createRhffExport(
  data: Omit<RhffMeasurementExport, "schemaVersion" | "frameworkVersion" | "exportedAt">,
  exportedAt = new Date().toISOString(),
): RhffMeasurementExport {
  return {
    schemaVersion: "rhff-measurement-export/2",
    frameworkVersion: "0.2",
    exportedAt,
    ...data,
  };
}

export function validateRhffExport(value: unknown): value is RhffMeasurementExport {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<RhffMeasurementExport>;

  if (
    record.schemaVersion !== "rhff-measurement-export/2" ||
    record.frameworkVersion !== "0.2" ||
    typeof record.exportedAt !== "string" ||
    !record.adaptation ||
    typeof record.adaptation !== "object" ||
    !record.readiness ||
    typeof record.readiness !== "object" ||
    !Array.isArray(record.selectedIndicatorIds) ||
    !Array.isArray(record.waves) ||
    record.waves.length === 0 ||
    !Array.isArray(record.observations)
  ) return false;

  const adaptation = record.adaptation as RhffAdaptationProfile;
  const readiness = record.readiness as RhffReadiness;
  const validSettlements: RhffAdaptationProfile["settlement"][] = [
    "rural", "peri-urban", "urban", "mobile", "mixed", "other",
  ];
  const adaptationTextFields: (keyof Omit<RhffAdaptationProfile, "settlement">)[] = [
    "country", "region", "language", "purpose", "referencePeriod",
  ];
  if (
    !validSettlements.includes(adaptation.settlement) ||
    !adaptationTextFields.every((field) => typeof adaptation[field] === "string")
  ) return false;

  const readinessFields: (keyof RhffReadiness)[] = [
    "conceptReview", "translationReview", "cognitiveTesting",
    "accessibilityReview", "approvalsConfirmed",
  ];
  if (!readinessFields.every((field) => typeof readiness[field] === "boolean")) return false;

  const indicatorIds = new Set(rhffIndicators.map((indicator) => indicator.id));
  const selectedIds = new Set<string>();
  for (const id of record.selectedIndicatorIds) {
    if (typeof id !== "string" || !indicatorIds.has(id) || selectedIds.has(id)) return false;
    selectedIds.add(id);
  }

  const waveIds = new Set<string>();
  for (const wave of record.waves) {
    if (
      !wave ||
      typeof wave.id !== "string" ||
      typeof wave.label !== "string" ||
      typeof wave.date !== "string" ||
      wave.id.length === 0 ||
      waveIds.has(wave.id)
    ) return false;
    waveIds.add(wave.id);
  }

  const validSignals: RhffSignal[] = ["supportive", "mixed", "constraint", "unknown"];
  const validSources: RhffEvidenceSource[] = [
    "lived-experience", "community-deliberation", "service-record",
    "technical-observation", "public-research", "other",
  ];
  const observationIds = new Set<string>();
  const observationKeys = new Set<string>();

  for (const observation of record.observations) {
    if (
      !observation ||
      typeof observation.id !== "string" ||
      observation.id.length === 0 ||
      observationIds.has(observation.id) ||
      typeof observation.indicatorId !== "string" ||
      !indicatorIds.has(observation.indicatorId) ||
      !selectedIds.has(observation.indicatorId) ||
      typeof observation.waveId !== "string" ||
      !waveIds.has(observation.waveId) ||
      !validSignals.includes(observation.signal) ||
      typeof observation.value !== "string" ||
      !validSources.includes(observation.source) ||
      typeof observation.sourceReference !== "string" ||
      typeof observation.interpretation !== "string" ||
      typeof observation.recordedOn !== "string"
    ) return false;

    const observationKey = `${observation.indicatorId}::${observation.waveId}`;
    if (observationKeys.has(observationKey)) return false;
    observationIds.add(observation.id);
    observationKeys.add(observationKey);
  }

  return true;
}
