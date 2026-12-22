import dictionaryCsv from "../../research/analysis/rhff-data-dictionary.csv?raw";

import { parseCsvLine } from "@/lib/rhff-measurement";

export const RHFF_INPUT_COLUMNS = [
  "record_id", "study_id", "protocol_id", "instrument_id", "instrument_version",
  "indicator_id", "component_code", "value_unit", "site_code", "unit_type", "unit_code",
  "observation_date", "reference_period", "response_status", "consent_status",
  "authorization_status", "source_type", "value_numeric", "value_category",
] as const;

export type RhffInputColumn = (typeof RHFF_INPUT_COLUMNS)[number];
export type RhffResponseStatus =
  | "observed" | "dont_know" | "not_applicable" | "prefer_not" | "refused"
  | "not_asked" | "not_measured" | "technical_failure" | "stopped";
export type RhffConsentStatus = "confirmed" | "not_applicable_authorized";
export type RhffAuthorizationStatus = "approved" | "not_required_confirmed";
export type RhffSourceType =
  | "self_report" | "observation" | "administrative" | "technical" | "laboratory" | "derived";

export interface RhffDictionaryEntry {
  variableName: string;
  indicatorId: string;
  role: string;
  measurementDomainId: string;
  measurementDomain: string;
  researchDomainId: string;
  researchDomainName: string;
  instrumentId: string;
  itemRef: string;
  indicatorName: string;
  construct: string;
  primaryUnit: string;
  valueFormat: "numeric" | "categorical" | "mixed_components";
  analysisType: string;
  unitOfMeasure: string;
  referencePeriod: string;
  preferredMethod: string;
  responseStatusCodes: RhffResponseStatus[];
  privacyRisk: string;
  validationStatus: string;
  aggregationStatus: string;
  interpretationNotes: string;
  componentHandling: "single" | "split_components";
}

export type RhffDataEntry = Record<RhffInputColumn, string>;

export interface RhffValidationIssue {
  row: number;
  field: RhffInputColumn | "record";
  code: string;
  message: string;
}

const dictionaryHeaders = [
  "variable_name", "indicator_id", "indicator_role", "measurement_domain_id",
  "measurement_domain", "research_domain_id", "research_domain_name", "instrument_id",
  "item_ref", "indicator_name", "construct", "primary_unit", "value_format",
  "analysis_type", "unit_of_measure", "reference_period", "preferred_method",
  "response_status_codes", "privacy_risk", "validation_status", "aggregation_status",
  "interpretation_notes", "component_handling",
] as const;

export const RHFF_RESPONSE_STATUSES: RhffResponseStatus[] = [
  "observed", "dont_know", "not_applicable", "prefer_not", "refused",
  "not_asked", "not_measured", "technical_failure", "stopped",
];

export const RHFF_SOURCE_TYPES: RhffSourceType[] = [
  "self_report", "observation", "administrative", "technical", "laboratory", "derived",
];

export const RHFF_CONSENT_STATUSES: RhffConsentStatus[] = [
  "confirmed", "not_applicable_authorized",
];

export const RHFF_AUTHORIZATION_STATUSES: RhffAuthorizationStatus[] = [
  "approved", "not_required_confirmed",
];

export function parseRhffDataDictionary(source: string): RhffDictionaryEntry[] {
  const lines = source.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (lines.length < 2) throw new Error("The RHFF analysis data dictionary is empty.");

  const headers = parseCsvLine(lines[0] ?? "");
  const positions = new Map(headers.map((name, index) => [name, index]));
  const absent = dictionaryHeaders.filter((name) => !positions.has(name));
  if (absent.length) {
    throw new Error("The RHFF data dictionary is missing columns: " + absent.join(", "));
  }

  const entries = lines.slice(1).filter((line) => line.trim()).map((line, index) => {
    const cells = parseCsvLine(line);
    const get = (name: string) => cells[positions.get(name) ?? -1] ?? "";
    const valueFormat = get("value_format");
    const componentHandling = get("component_handling");
    if (!["numeric", "categorical", "mixed_components"].includes(valueFormat)) {
      throw new Error("Dictionary row " + String(index + 2) + " has an invalid value_format.");
    }
    if (!["single", "split_components"].includes(componentHandling)) {
      throw new Error("Dictionary row " + String(index + 2) + " has an invalid component_handling.");
    }
    if (!get("indicator_id") || !get("instrument_id")) {
      throw new Error("Dictionary row " + String(index + 2) + " has a missing indicator or instrument ID.");
    }

    return {
      variableName: get("variable_name"),
      indicatorId: get("indicator_id"),
      role: get("indicator_role"),
      measurementDomainId: get("measurement_domain_id"),
      measurementDomain: get("measurement_domain"),
      researchDomainId: get("research_domain_id"),
      researchDomainName: get("research_domain_name"),
      instrumentId: get("instrument_id"),
      itemRef: get("item_ref"),
      indicatorName: get("indicator_name"),
      construct: get("construct"),
      primaryUnit: get("primary_unit"),
      valueFormat: valueFormat as RhffDictionaryEntry["valueFormat"],
      analysisType: get("analysis_type"),
      unitOfMeasure: get("unit_of_measure"),
      referencePeriod: get("reference_period"),
      preferredMethod: get("preferred_method"),
      responseStatusCodes: get("response_status_codes").split("|") as RhffResponseStatus[],
      privacyRisk: get("privacy_risk"),
      validationStatus: get("validation_status"),
      aggregationStatus: get("aggregation_status"),
      interpretationNotes: get("interpretation_notes"),
      componentHandling: componentHandling as RhffDictionaryEntry["componentHandling"],
    } satisfies RhffDictionaryEntry;
  });

  if (new Set(entries.map((entry) => entry.indicatorId)).size !== entries.length) {
    throw new Error("The RHFF data dictionary contains duplicate indicator IDs.");
  }
  return entries;
}

export const rhffDataDictionary = parseRhffDataDictionary(dictionaryCsv);
const dictionaryById = new Map(rhffDataDictionary.map((entry) => [entry.indicatorId, entry]));

export function getRhffDictionaryEntry(indicatorId: string) {
  return dictionaryById.get(indicatorId);
}

export function createEmptyRhffDataEntry(): RhffDataEntry {
  return Object.fromEntries(RHFF_INPUT_COLUMNS.map((field) => [field, ""])) as RhffDataEntry;
}

function isIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00.000Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function hasSpreadsheetFormulaPrefix(value: string) {
  return /^[\s]*[=+\-@]/.test(value);
}

export function validateRhffDataEntries(entries: RhffDataEntry[]): RhffValidationIssue[] {
  const issues: RhffValidationIssue[] = [];
  const seenRecordIds = new Set<string>();
  const seenObservationKeys = new Set<string>();
  const valueTypesByCell = new Map<string, Set<"numeric" | "categorical">>();

  entries.forEach((entry, index) => {
    const row = index + 1;
    const add = (field: RhffValidationIssue["field"], code: string, message: string) => {
      issues.push({ row, field, code, message });
    };

    for (const field of RHFF_INPUT_COLUMNS) {
      if (field === "value_numeric" || field === "value_category") continue;
      if (!entry[field]?.trim()) add(field, "required", field + " is required.");
    }

    for (const field of RHFF_INPUT_COLUMNS) {
      if (field === "value_numeric") continue;
      const value = entry[field] ?? "";
      if (value && hasSpreadsheetFormulaPrefix(value)) {
        add(field, "formula_prefix", "Text values beginning with spreadsheet formula characters are not allowed.");
      }
      if (value.length > 500) add(field, "too_long", "This value exceeds the 500-character limit.");
    }

    if (seenRecordIds.has(entry.record_id)) {
      add("record_id", "duplicate_record_id", "record_id must be unique within this export.");
    }
    seenRecordIds.add(entry.record_id);

    if (!isIsoDate(entry.observation_date)) {
      add("observation_date", "invalid_date", "observation_date must be a real calendar date in YYYY-MM-DD format.");
    }

    if (!RHFF_RESPONSE_STATUSES.includes(entry.response_status as RhffResponseStatus)) {
      add("response_status", "invalid_status", "response_status is not supported by the pipeline.");
    }
    if (!RHFF_CONSENT_STATUSES.includes(entry.consent_status as RhffConsentStatus)) {
      add("consent_status", "invalid_consent", "consent_status is not supported by the pipeline.");
    }
    if (!RHFF_AUTHORIZATION_STATUSES.includes(entry.authorization_status as RhffAuthorizationStatus)) {
      add("authorization_status", "invalid_authorization", "authorization_status is not supported by the pipeline.");
    }
    if (!RHFF_SOURCE_TYPES.includes(entry.source_type as RhffSourceType)) {
      add("source_type", "invalid_source", "source_type is not supported by the pipeline.");
    }

    const spec = dictionaryById.get(entry.indicator_id);
    if (!spec) {
      add("indicator_id", "unknown_indicator", "indicator_id is not present in the RHFF analysis dictionary.");
    } else {
      if (entry.instrument_id !== spec.instrumentId) {
        add("instrument_id", "instrument_mismatch", "instrument_id must match " + spec.instrumentId + " for this indicator.");
      }
      if (spec.componentHandling === "single" && entry.component_code !== "primary") {
        add("component_code", "single_component", "This indicator requires component_code=primary.");
      }
      if (spec.componentHandling === "split_components" && (!entry.component_code || entry.component_code === "primary")) {
        add("component_code", "split_component", "This indicator requires a named, pre-specified component code; primary is not allowed.");
      }
    }

    const observed = entry.response_status === "observed";
    const hasNumeric = Boolean(entry.value_numeric.trim());
    const hasCategory = Boolean(entry.value_category.trim());

    if (observed) {
      if (hasNumeric === hasCategory) {
        add("record", "observed_value_count", "An observed record must contain exactly one of value_numeric or value_category.");
      }
      if (hasNumeric) {
        const numeric = Number(entry.value_numeric);
        if (!Number.isFinite(numeric)) {
          add("value_numeric", "invalid_numeric", "value_numeric must be a finite number.");
        }
        if (spec && !["numeric", "mixed_components"].includes(spec.valueFormat)) {
          add("value_numeric", "numeric_not_allowed", "The selected indicator does not accept numeric values.");
        }
      }
      if (hasCategory && spec && !["categorical", "mixed_components"].includes(spec.valueFormat)) {
        add("value_category", "category_not_allowed", "The selected indicator does not accept categorical values.");
      }
      if (hasCategory && entry.value_category.trim().length > 120) {
        add("value_category", "category_too_long", "Use a concise category code of 120 characters or fewer, not a free-text narrative.");
      }
    } else if (hasNumeric || hasCategory) {
      add("record", "missing_value_present", "A non-observed response must not contain a numeric or categorical value.");
    }

    const observationKey = JSON.stringify([
      entry.study_id, entry.site_code, entry.unit_type, entry.indicator_id,
      entry.component_code, entry.unit_code, entry.observation_date, entry.reference_period,
    ]);
    if (entry.study_id && entry.site_code && entry.unit_type && entry.indicator_id &&
      entry.component_code && entry.unit_code && entry.observation_date && entry.reference_period) {
      if (seenObservationKeys.has(observationKey)) {
        add("record", "duplicate_unit_observation", "The same unit, indicator, component and reference period appears more than once.");
      }
      seenObservationKeys.add(observationKey);
    }

    if (observed && spec && (hasNumeric !== hasCategory)) {
      const cellKey = JSON.stringify([
        entry.study_id, entry.indicator_id, entry.site_code, entry.unit_type,
        entry.reference_period, entry.observation_date, entry.component_code, entry.value_unit,
      ]);
      const current = valueTypesByCell.get(cellKey) ?? new Set<"numeric" | "categorical">();
      current.add(hasNumeric ? "numeric" : "categorical");
      valueTypesByCell.set(cellKey, current);
    }
  });

  for (const types of valueTypesByCell.values()) {
    if (types.size > 1) {
      issues.push({
        row: 0,
        field: "record",
        code: "mixed_value_types",
        message: "Numeric and categorical records cannot share the same indicator/component/unit summary cell.",
      });
    }
  }

  return issues;
}

function csvCell(value: string) {
  const safe = value.replace(/"/g, '""');
  return /[",\r\n]/.test(value) ? '"' + safe + '"' : safe;
}

export function serializeRhffInputCsv(entries: RhffDataEntry[]) {
  const issues = validateRhffDataEntries(entries);
  if (issues.length) {
    throw new Error("Cannot export invalid RHFF observations: " + issues.slice(0, 3).map((issue) => issue.message).join(" "));
  }
  return [
    RHFF_INPUT_COLUMNS.join(","),
    ...entries.map((entry) => RHFF_INPUT_COLUMNS.map((field) => csvCell(entry[field] ?? "")).join(",")),
  ].join("\r\n") + "\r\n";
}

export function createRhffCsvTemplate() {
  return RHFF_INPUT_COLUMNS.join(",") + "\r\n";
}
