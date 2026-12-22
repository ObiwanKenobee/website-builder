import { parseCsvLine, rhffIndicators, rhffMeasurementDomains } from "@/lib/rhff-measurement";

export type DashboardGroupId = "M1" | "M2" | "M3" | "M4" | "M5" | "M6" | "X" | "Q";

export interface DashboardNumericRow {
  study_id: string;
  indicator_id: string;
  indicator_name: string;
  measurement_domain_id: DashboardGroupId;
  indicator_role: string;
  site_code: string;
  unit_type: string;
  reference_period: string;
  observation_date: string;
  component_code: string;
  value_unit: string;
  n_observed_band: string;
  release_status: string;
  mean: string;
  median: string;
  minimum: string;
  maximum: string;
}

export interface DashboardCategoryRow {
  study_id: string;
  indicator_id: string;
  indicator_name: string;
  measurement_domain_id: DashboardGroupId;
  indicator_role: string;
  site_code: string;
  unit_type: string;
  reference_period: string;
  observation_date: string;
  component_code: string;
  value_unit: string;
  category: string;
  count: string;
  release_status: string;
}

export interface DashboardStatusRow {
  study_id: string;
  indicator_id: string;
  indicator_name: string;
  measurement_domain_id: DashboardGroupId;
  indicator_role: string;
  site_code: string;
  unit_type: string;
  reference_period: string;
  observation_date: string;
  component_code: string;
  value_unit: string;
  release_status: string;
  record_count_band: string;
  status_distribution: string;
}

export interface PipelineManifest {
  pipeline?: string;
  script_version?: string;
  run_timestamp_utc?: string;
  input_sha256?: string;
  dictionary_sha256?: string;
  input_rows?: number;
  validated_rows?: number;
  minimum_cell_size?: number;
  outputs?: Record<string, number>;
  composite_or_household_score_calculated?: boolean;
  [key: string]: unknown;
}

export interface RhffDashboardDataset {
  numericSummary: DashboardNumericRow[];
  categoryDistribution: DashboardCategoryRow[];
  responseStatusSummary: DashboardStatusRow[];
  manifest: PipelineManifest | null;
  origin: "synthetic-demo" | "pipeline-import";
  loadedAt: string;
}

export interface DashboardEvidenceRecord {
  id: string;
  name: string;
  groupId: DashboardGroupId;
  role: string;
  numericRows: DashboardNumericRow[];
  categoryRows: DashboardCategoryRow[];
  statusRows: DashboardStatusRow[];
  latestDate: string;
}

const GROUP_IDS = new Set<DashboardGroupId>(["M1", "M2", "M3", "M4", "M5", "M6", "X", "Q"]);
const RELEASE_STATES = new Set(["released", "suppressed_small_cells"]);

const NUMERIC_REQUIRED = [
  "study_id", "indicator_id", "indicator_name", "measurement_domain_id", "indicator_role",
  "site_code", "unit_type", "reference_period", "observation_date", "component_code",
  "value_unit", "n_observed_band", "release_status", "mean", "median", "minimum", "maximum",
];
const CATEGORY_REQUIRED = [
  "study_id", "indicator_id", "indicator_name", "measurement_domain_id", "indicator_role",
  "site_code", "unit_type", "reference_period", "observation_date", "component_code",
  "value_unit", "category", "count", "release_status",
];
const STATUS_REQUIRED = [
  "study_id", "indicator_id", "indicator_name", "measurement_domain_id", "indicator_role",
  "site_code", "unit_type", "reference_period", "observation_date", "component_code",
  "value_unit", "release_status", "record_count_band", "status_distribution",
];

export function parseDashboardCsv(source: string): Record<string, string>[] {
  const lines = source.replace(/^\uFEFF/, "").split(/\r?\n/).filter((line, index, all) => {
    return index === 0 || line.length > 0 || index < all.length - 1;
  });
  if (lines.length === 0 || !lines[0]?.trim()) throw new Error("The selected CSV file is empty.");

  const headers = parseCsvLine(lines[0] ?? "").map((header) => header.trim());
  if (headers.some((header) => !header)) throw new Error("The CSV header contains an empty column name.");
  if (new Set(headers).size !== headers.length) throw new Error("The CSV header contains duplicate column names.");

  return lines.slice(1).filter((line) => line.trim().length > 0).map((line, index) => {
    const cells = parseCsvLine(line);
    if (cells.length !== headers.length) {
      throw new Error("CSV row " + String(index + 2) + " has " + String(cells.length) +
        " fields; expected " + String(headers.length) + ".");
    }
    return Object.fromEntries(headers.map((header, column) => [header, cells[column] ?? ""]));
  });
}

function assertRequiredColumns(rows: Record<string, string>[], required: string[], label: string) {
  const firstRow = rows[0];
  if (!firstRow) {
    // Empty output files are valid only when the supplied file has a recognised header.
    return;
  }
  const missing = required.filter((column) => !(column in firstRow));
  if (missing.length) throw new Error(label + " is missing required columns: " + missing.join(", "));
}

function validateRowIdentity(row: Record<string, string>, label: string) {
  const groupId = row.measurement_domain_id as DashboardGroupId;
  if (!GROUP_IDS.has(groupId)) {
    throw new Error(label + " contains an unknown measurement group: " + String(row.measurement_domain_id));
  }

  const indicator = rhffIndicators.find((item) => item.id === row.indicator_id);
  if (!indicator) throw new Error(label + " contains an unknown indicator ID: " + row.indicator_id);
  if (indicator.measurementDomainId !== groupId) {
    throw new Error(label + " has a domain that does not match " + row.indicator_id + ".");
  }
  if (row.indicator_name && row.indicator_name !== indicator.name) {
    throw new Error(label + " has an indicator label that does not match the RHFF catalogue for " + row.indicator_id + ".");
  }
  if (!RELEASE_STATES.has(row.release_status)) {
    throw new Error(label + " contains an unsupported release_status for " + row.indicator_id + ".");
  }
}

function validateNumericRow(row: Record<string, string>): DashboardNumericRow {
  validateRowIdentity(row, "numeric_summary.csv");
  if (row.release_status === "released") {
    for (const key of ["mean", "median", "minimum", "maximum"]) {
      if (row[key] === "" || !Number.isFinite(Number(row[key]))) {
        throw new Error("numeric_summary.csv contains a missing or invalid " + key + " for " + row.indicator_id + ".");
      }
    }
  }
  return row as DashboardNumericRow;
}

function validateCategoryRow(row: Record<string, string>): DashboardCategoryRow {
  validateRowIdentity(row, "category_distribution.csv");
  if (row.release_status === "released" && row.count !== "" && !Number.isFinite(Number(row.count))) {
    throw new Error("category_distribution.csv contains a non-numeric count for " + row.indicator_id + ".");
  }
  return row as DashboardCategoryRow;
}

function validateStatusRow(row: Record<string, string>): DashboardStatusRow {
  validateRowIdentity(row, "response_status_summary.csv");
  if (row.release_status === "released" && row.status_distribution === "SUPPRESSED") {
    throw new Error("response_status_summary.csv marks a distribution as released while suppressing its values.");
  }
  return row as DashboardStatusRow;
}

export function parsePipelineDashboardBundle(input: {
  numericSummary?: string;
  categoryDistribution?: string;
  responseStatusSummary?: string;
  manifest?: string;
}): RhffDashboardDataset {
  if (!input.numericSummary && !input.categoryDistribution && !input.responseStatusSummary) {
    throw new Error("Select at least one RHFF pipeline summary CSV: numeric_summary.csv, category_distribution.csv or response_status_summary.csv.");
  }

  const numericRows = input.numericSummary ? parseDashboardCsv(input.numericSummary) : [];
  const categoryRows = input.categoryDistribution ? parseDashboardCsv(input.categoryDistribution) : [];
  const statusRows = input.responseStatusSummary ? parseDashboardCsv(input.responseStatusSummary) : [];

  assertRequiredColumns(numericRows, NUMERIC_REQUIRED, "numeric_summary.csv");
  assertRequiredColumns(categoryRows, CATEGORY_REQUIRED, "category_distribution.csv");
  assertRequiredColumns(statusRows, STATUS_REQUIRED, "response_status_summary.csv");

  if (input.numericSummary && numericRows.length === 0 && input.categoryDistribution && categoryRows.length === 0 &&
    input.responseStatusSummary && statusRows.length === 0) {
    throw new Error("The selected pipeline exports contain no summary rows.");
  }

  const numericSummary = numericRows.map(validateNumericRow);
  const categoryDistribution = categoryRows.map(validateCategoryRow);
  const responseStatusSummary = statusRows.map(validateStatusRow);

  let manifest: PipelineManifest | null = null;
  if (input.manifest) {
    try {
      const parsed: unknown = JSON.parse(input.manifest);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Manifest must be a JSON object.");
      }
      manifest = parsed as PipelineManifest;
    } catch (error) {
      throw new Error(error instanceof Error ? "Invalid run_manifest.json: " + error.message : "Invalid run_manifest.json.");
    }
  }

  return {
    numericSummary,
    categoryDistribution,
    responseStatusSummary,
    manifest,
    origin: "pipeline-import",
    loadedAt: new Date().toISOString(),
  };
}

export function createSyntheticDashboardDataset(): RhffDashboardDataset {
  const meta = (indicatorId: string) => {
    const indicator = rhffIndicators.find((item) => item.id === indicatorId);
    if (!indicator) throw new Error("Missing synthetic indicator " + indicatorId);
    return {
      study_id: "SYNTHETIC-DEMO",
      indicator_id: indicator.id,
      indicator_name: indicator.name,
      measurement_domain_id: indicator.measurementDomainId,
      indicator_role: indicator.role,
      site_code: "DEMO-ONLY",
      unit_type: indicator.primaryUnit,
      reference_period: indicator.referencePeriod,
      observation_date: "2026-12-18",
      component_code: "primary",
      value_unit: indicator.unit,
    };
  };

  const numeric = (indicatorId: string, unit: string, mean: string, median: string, minimum: string, maximum: string): DashboardNumericRow => ({
    ...meta(indicatorId), value_unit: unit, n_observed_band: ">=30", release_status: "released",
    mean, median, minimum, maximum,
  });

  const category = (indicatorId: string, valueUnit: string, name: string, count: string): DashboardCategoryRow => ({
    ...meta(indicatorId), value_unit: valueUnit, category: name, count, release_status: "released",
  });

  const suppressedCategory: DashboardCategoryRow = {
    ...meta("RHFF-IND-052"), value_unit: "category", category: "ALL_CATEGORIES_SUPPRESSED",
    count: "SUPPRESSED", release_status: "suppressed_small_cells",
  };

  const status = (indicatorId: string, distribution: string, releaseStatus = "released"): DashboardStatusRow => ({
    ...meta(indicatorId), release_status: releaseStatus, record_count_band: ">=30",
    status_distribution: releaseStatus === "released" ? distribution : "SUPPRESSED",
  });

  const numericSummary = [
    numeric("RHFF-IND-001", "proportion of days", "0.78", "0.80", "0.35", "1.00"),
    numeric("RHFF-IND-017", "minutes per day", "226", "210", "85", "390"),
    numeric("RHFF-IND-041", "days with reliable livelihood access", "18.4", "19", "6", "28"),
  ];

  const categoryDistribution = [
    category("RHFF-IND-023", "response category", "support_available", "22"),
    category("RHFF-IND-023", "response category", "varies", "11"),
    category("RHFF-IND-023", "response category", "not_available", "8"),
    category("RHFF-IND-050", "participation category", "participated", "16"),
    category("RHFF-IND-050", "participation category", "did_not_participate", "14"),
    category("RHFF-IND-050", "participation category", "not_applicable", "7"),
    category("RHFF-IND-033", "access category", "reliable_access", "18"),
    category("RHFF-IND-033", "access category", "intermittent_access", "12"),
    category("RHFF-IND-033", "access category", "not_available", "7"),
    category("RHFF-IND-009", "need category", "water", "11"),
    category("RHFF-IND-009", "need category", "energy", "9"),
    category("RHFF-IND-009", "need category", "care", "8"),
    category("RHFF-IND-009", "need category", "other", "7"),
    category("RHFF-QA-003", "quality state", "complete", "26"),
    category("RHFF-QA-003", "quality state", "partial", "8"),
    suppressedCategory,
  ];

  const responseStatusSummary = [
    status("RHFF-IND-001", "observed:36;dont_know:6;prefer_not:5"),
    status("RHFF-IND-017", "observed:36;dont_know:6;not_applicable:5"),
    status("RHFF-IND-041", "observed:35;dont_know:7;refused:5"),
    status("RHFF-IND-023", "observed:41;dont_know:6"),
    status("RHFF-IND-050", "observed:37;not_applicable:8;prefer_not:5"),
    status("RHFF-IND-033", "observed:37;dont_know:8;not_asked:5"),
    status("RHFF-IND-009", "observed:35;not_applicable:8;dont_know:7"),
    status("RHFF-QA-003", "observed:34;not_measured:6;technical_failure:5"),
    status("RHFF-IND-052", "", "suppressed_small_cells"),
  ];

  return {
    numericSummary,
    categoryDistribution,
    responseStatusSummary,
    manifest: {
      pipeline: "RHFF scoring-free descriptive pipeline — synthetic demonstration",
      script_version: "synthetic-demo",
      run_timestamp_utc: "2026-12-18T12:00:00.000Z",
      input_rows: 360,
      validated_rows: 360,
      minimum_cell_size: 5,
      composite_or_household_score_calculated: false,
    },
    origin: "synthetic-demo",
    loadedAt: new Date().toISOString(),
  };
}

export function buildDashboardEvidenceRecords(dataset: RhffDashboardDataset): DashboardEvidenceRecord[] {
  const records = new Map<string, DashboardEvidenceRecord>();

  const ensure = (row: { indicator_id: string; indicator_name: string; measurement_domain_id: DashboardGroupId; indicator_role: string; observation_date: string }) => {
    const existing = records.get(row.indicator_id);
    if (existing) return existing;
    const created: DashboardEvidenceRecord = {
      id: row.indicator_id,
      name: row.indicator_name,
      groupId: row.measurement_domain_id,
      role: row.indicator_role,
      numericRows: [],
      categoryRows: [],
      statusRows: [],
      latestDate: row.observation_date,
    };
    records.set(row.indicator_id, created);
    return created;
  };

  for (const row of dataset.numericSummary) {
    const record = ensure(row);
    record.numericRows.push(row);
    if (row.observation_date > record.latestDate) record.latestDate = row.observation_date;
  }
  for (const row of dataset.categoryDistribution) {
    const record = ensure(row);
    record.categoryRows.push(row);
    if (row.observation_date > record.latestDate) record.latestDate = row.observation_date;
  }
  for (const row of dataset.responseStatusSummary) {
    const record = ensure(row);
    record.statusRows.push(row);
    if (row.observation_date > record.latestDate) record.latestDate = row.observation_date;
  }

  return Array.from(records.values()).sort((a, b) => {
    const domainOrder = rhffMeasurementDomains.findIndex((domain) => domain.id === a.groupId) -
      rhffMeasurementDomains.findIndex((domain) => domain.id === b.groupId);
    return domainOrder || a.id.localeCompare(b.id);
  });
}

export function parseResponseDistribution(value: string): Array<{ status: string; count: number }> {
  if (!value || value === "SUPPRESSED") return [];
  return value.split(";").filter(Boolean).map((entry) => {
    const separator = entry.lastIndexOf(":");
    if (separator < 1) return null;
    const status = entry.slice(0, separator);
    const count = Number(entry.slice(separator + 1));
    if (!Number.isFinite(count) || count < 0) return null;
    return { status, count };
  }).filter((item): item is { status: string; count: number } => item !== null);
}
