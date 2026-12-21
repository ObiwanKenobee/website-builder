import indicatorCsv from "../../framework/rhff-indicators.csv?raw";

export type RhffDomainId = "D1" | "D2" | "D3" | "D4" | "D5" | "D6" | "D7" | "D8";
export type RhffSignal = "supportive" | "mixed" | "constraint" | "unknown";
export type RhffEvidenceSource =
  | "lived-experience"
  | "community-deliberation"
  | "service-record"
  | "technical-observation"
  | "public-research"
  | "other";

export interface RhffDomain {
  id: RhffDomainId;
  title: string;
  shortTitle: string;
  description: string;
  kind: "flourishing-domain" | "learning-domain";
}

export interface RhffIndicator {
  id: string;
  domainId: RhffDomainId;
  domainName: string;
  name: string;
  construct: string;
  type: string;
  unit: string;
  referencePeriod: string;
  method: string;
  direction: string;
  privacyRisk: string;
  validationStatus: string;
  definition: string;
  interpretationNotes: string;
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
  schemaVersion: "rhff-measurement-export/1";
  frameworkVersion: "0.1";
  exportedAt: string;
  adaptation: RhffAdaptationProfile;
  readiness: RhffReadiness;
  selectedIndicatorIds: string[];
  waves: MeasurementWave[];
  observations: RhffObservation[];
}

export const rhffDomains: RhffDomain[] = [
  {
    id: "D1",
    title: "Household Infrastructure & Resource Sovereignty",
    shortTitle: "Infrastructure",
    description: "Safe, reliable and affordable material foundations and essential services.",
    kind: "flourishing-domain",
  },
  {
    id: "D2",
    title: "Poverty as Systems Failure",
    shortTitle: "Systems constraints",
    description: "Interacting constraints, service barriers, shocks and recovery pathways.",
    kind: "flourishing-domain",
  },
  {
    id: "D3",
    title: "Care, Time Justice & Emotional Infrastructure",
    shortTitle: "Care & time",
    description: "Care work, time autonomy, rest, support and relational safety.",
    kind: "flourishing-domain",
  },
  {
    id: "D4",
    title: "Food, Water & Energy Sovereignty",
    shortTitle: "Food–water–energy",
    description: "Food security, resource interdependence and ecological conditions.",
    kind: "flourishing-domain",
  },
  {
    id: "D5",
    title: "AI & Digital Coordination",
    shortTitle: "Digital agency",
    description: "Meaningful access, digital rights, privacy and contestability.",
    kind: "flourishing-domain",
  },
  {
    id: "D6",
    title: "Intergenerational Family Economies",
    shortTitle: "Intergenerational economy",
    description: "Livelihoods, assets, learning and opportunity across generations.",
    kind: "flourishing-domain",
  },
  {
    id: "D7",
    title: "Faith, Community & Social Trust",
    shortTitle: "Collective capacity",
    description: "Voluntary mutual aid, participation, inclusion and accountability.",
    kind: "flourishing-domain",
  },
  {
    id: "D8",
    title: "Measurement & Learning",
    shortTitle: "Learning integrity",
    description: "The quality, safety, provenance and accountability of the evidence process.",
    kind: "learning-domain",
  },
];

const domainIds = new Set<RhffDomainId>(rhffDomains.map((domain) => domain.id));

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

  if (quoted) {
    throw new Error("Invalid RHFF indicator catalogue: unclosed quoted field.");
  }

  values.push(value);
  return values;
}

export function parseRhffIndicatorsCsv(source: string): RhffIndicator[] {
  const lines = source.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0] ?? "");
  const index = new Map(headers.map((header, position) => [header, position]));
  const required = [
    "indicator_id",
    "domain_id",
    "domain_name",
    "indicator_name",
    "construct",
    "indicator_type",
    "operational_definition",
    "unit_of_measure",
    "reference_period",
    "preferred_method",
    "direction_of_improvement",
    "privacy_risk",
    "validation_status",
    "interpretation_notes",
  ];

  const missing = required.filter((key) => !index.has(key));
  if (missing.length > 0) {
    throw new Error(`Invalid RHFF indicator catalogue. Missing columns: ${missing.join(", ")}`);
  }

  return lines.slice(1).filter((line) => line.trim().length > 0).map((line) => {
    const cells = parseCsvLine(line);
    const field = (key: string) => {
      const position = index.get(key);
      return position === undefined ? "" : (cells[position] ?? "");
    };
    const domainId = field("domain_id") as RhffDomainId;

    if (!domainIds.has(domainId)) {
      throw new Error(`Unknown RHFF domain code: ${domainId}`);
    }

    return {
      id: field("indicator_id"),
      domainId,
      domainName: field("domain_name"),
      name: field("indicator_name"),
      construct: field("construct"),
      type: field("indicator_type"),
      definition: field("operational_definition"),
      unit: field("unit_of_measure"),
      referencePeriod: field("reference_period"),
      method: field("preferred_method"),
      direction: field("direction_of_improvement"),
      privacyRisk: field("privacy_risk"),
      validationStatus: field("validation_status"),
      interpretationNotes: field("interpretation_notes"),
    };
  });
}

export const rhffIndicators = parseRhffIndicatorsCsv(indicatorCsv);

export function summarizeDomainEvidence(
  domainId: RhffDomainId,
  observations: RhffObservation[],
  waveId: string,
) {
  const inDomain = observations.filter(
    (observation) =>
      observation.waveId === waveId &&
      rhffIndicators.some(
        (indicator) => indicator.id === observation.indicatorId && indicator.domainId === domainId,
      ),
  );

  return {
    recorded: inDomain.length,
    supportive: inDomain.filter((item) => item.signal === "supportive").length,
    mixed: inDomain.filter((item) => item.signal === "mixed").length,
    constraints: inDomain.filter((item) => item.signal === "constraint").length,
    unknown: inDomain.filter((item) => item.signal === "unknown").length,
  };
}

export function createEmptyAdaptationProfile(): RhffAdaptationProfile {
  return {
    country: "",
    region: "",
    settlement: "rural",
    language: "",
    purpose: "",
    referencePeriod: "Previous 30 days unless indicator specifies otherwise",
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
    schemaVersion: "rhff-measurement-export/1",
    frameworkVersion: "0.1",
    exportedAt,
    ...data,
  };
}

export function validateRhffExport(value: unknown): value is RhffMeasurementExport {
  if (!value || typeof value !== "object") return false;

  const record = value as Partial<RhffMeasurementExport>;
  if (
    record.schemaVersion !== "rhff-measurement-export/1" ||
    record.frameworkVersion !== "0.1" ||
    !record.adaptation ||
    !record.readiness ||
    !Array.isArray(record.selectedIndicatorIds) ||
    !Array.isArray(record.waves) ||
    !Array.isArray(record.observations)
  ) {
    return false;
  }

  const indicatorIds = new Set(rhffIndicators.map((indicator) => indicator.id));
  const waveIds = new Set<string>();

  if (!record.waves.every((wave) => {
    if (
      !wave ||
      typeof wave.id !== "string" ||
      typeof wave.label !== "string" ||
      typeof wave.date !== "string" ||
      wave.id.length === 0
    ) return false;
    if (waveIds.has(wave.id)) return false;
    waveIds.add(wave.id);
    return true;
  })) return false;

  if (!record.selectedIndicatorIds.every(
    (id) => typeof id === "string" && indicatorIds.has(id),
  )) return false;

  return record.observations.every((observation) => {
    if (!observation || typeof observation !== "object") return false;
    return (
      typeof observation.id === "string" &&
      typeof observation.indicatorId === "string" &&
      indicatorIds.has(observation.indicatorId) &&
      typeof observation.waveId === "string" &&
      waveIds.has(observation.waveId) &&
      ["supportive", "mixed", "constraint", "unknown"].includes(observation.signal) &&
      typeof observation.value === "string" &&
      typeof observation.source === "string" &&
      typeof observation.sourceReference === "string" &&
      typeof observation.interpretation === "string" &&
      typeof observation.recordedOn === "string"
    );
  });
}
