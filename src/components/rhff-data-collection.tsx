import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowDownToLine,
  Check,
  ClipboardCheck,
  FileSpreadsheet,
  Info,
  LockKeyhole,
  Plus,
  ShieldAlert,
  Trash2,
  X,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
  RHFF_AUTHORIZATION_STATUSES,
  RHFF_CONSENT_STATUSES,
  RHFF_RESPONSE_STATUSES,
  RHFF_SOURCE_TYPES,
  createEmptyRhffDataEntry,
  createRhffCsvTemplate,
  getRhffDictionaryEntry,
  rhffDataDictionary,
  serializeRhffInputCsv,
  validateRhffDataEntries,
  type RhffDataEntry,
  type RhffResponseStatus,
  type RhffSourceType,
} from "@/lib/rhff-data-entry";

import "./rhff-data-collection.css";

const responseLabels: Record<string, string> = {
  observed: "Observed value",
  dont_know: "Don't know",
  not_applicable: "Not applicable",
  prefer_not: "Prefer not to answer",
  refused: "Refused",
  not_asked: "Not asked",
  not_measured: "Not measured",
  technical_failure: "Technical failure",
  stopped: "Stopped",
};

const sourceLabels: Record<RhffSourceType, string> = {
  self_report: "Self-report",
  observation: "Direct observation",
  administrative: "Administrative record",
  technical: "Technical assessment",
  laboratory: "Laboratory result",
  derived: "Derived measure",
};

function csvDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="dc-field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

const firstDictionaryEntry = rhffDataDictionary[0];

export function RhffDataCollection() {
  const [studyId, setStudyId] = useState("");
  const [protocolId, setProtocolId] = useState("");
  const [instrumentVersion, setInstrumentVersion] = useState("0.1");
  const [siteCode, setSiteCode] = useState("");
  const [unitType, setUnitType] = useState(firstDictionaryEntry?.primaryUnit ?? "");
  const [unitCode, setUnitCode] = useState("");
  const [observationDate, setObservationDate] = useState("");
  const [referencePeriod, setReferencePeriod] = useState(firstDictionaryEntry?.referencePeriod ?? "");
  const [indicatorId, setIndicatorId] = useState(firstDictionaryEntry?.indicatorId ?? "");
  const [componentCode, setComponentCode] = useState(firstDictionaryEntry?.componentHandling === "single" ? "primary" : "");
  const [valueUnit, setValueUnit] = useState(firstDictionaryEntry?.unitOfMeasure ?? "");
  const [responseStatus, setResponseStatus] = useState<RhffResponseStatus>("observed");
  const [sourceType, setSourceType] = useState<RhffSourceType>("self_report");
  const [valueKind, setValueKind] = useState<"numeric" | "categorical">(firstDictionaryEntry?.valueFormat === "categorical" ? "categorical" : "numeric");
  const [valueNumeric, setValueNumeric] = useState("");
  const [valueCategory, setValueCategory] = useState("");
  const [consentStatus, setConsentStatus] = useState<string>("confirmed");
  const [authorizationStatus, setAuthorizationStatus] = useState<string>("approved");
  const [consentVerified, setConsentVerified] = useState(false);
  const [authorizationVerified, setAuthorizationVerified] = useState(false);
  const [entries, setEntries] = useState<RhffDataEntry[]>([]);
  const [notice, setNotice] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  const indicator = getRhffDictionaryEntry(indicatorId);
  const validationIssues = useMemo(() => validateRhffDataEntries(entries), [entries]);
  const allIndicatorsValid = entries.length > 0 && validationIssues.length === 0;

  const changeIndicator = (nextId: string) => {
    const next = getRhffDictionaryEntry(nextId);
    setIndicatorId(nextId);
    setUnitType(next?.primaryUnit ?? "");
    setReferencePeriod(next?.referencePeriod ?? "");
    setValueUnit(next?.unitOfMeasure ?? "");
    setComponentCode(next?.componentHandling === "single" ? "primary" : "");
    setValueKind(next?.valueFormat === "categorical" ? "categorical" : "numeric");
    setValueNumeric("");
    setValueCategory("");
    setNotice("");
  };

  const clearValue = () => {
    setValueNumeric("");
    setValueCategory("");
  };

  const addEntry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowErrors(true);
    setNotice("");

    if (!indicator) {
      setNotice("Select an indicator from the RHFF dictionary.");
      return;
    }
    if (!consentVerified || !authorizationVerified) {
      setNotice("Confirm that consent and study authorization have actually been verified under the approved study process.");
      return;
    }

    const record: RhffDataEntry = {
      ...createEmptyRhffDataEntry(),
      record_id: "REC-" + crypto.randomUUID(),
      study_id: studyId.trim(),
      protocol_id: protocolId.trim(),
      instrument_id: indicator.instrumentId,
      instrument_version: instrumentVersion.trim(),
      indicator_id: indicator.indicatorId,
      component_code: componentCode.trim(),
      value_unit: valueUnit.trim(),
      site_code: siteCode.trim(),
      unit_type: unitType.trim(),
      unit_code: unitCode.trim(),
      observation_date: observationDate,
      reference_period: referencePeriod.trim(),
      response_status: responseStatus,
      consent_status: consentStatus,
      authorization_status: authorizationStatus,
      source_type: sourceType,
      value_numeric: responseStatus === "observed" && valueKind === "numeric" ? valueNumeric.trim() : "",
      value_category: responseStatus === "observed" && valueKind === "categorical" ? valueCategory.trim() : "",
    };

    const candidate = [...entries, record];
    const issues = validateRhffDataEntries(candidate);
    if (issues.length) {
      setNotice(issues.filter((issue) => issue.row === candidate.length || issue.row === 0).map((issue) => issue.message).join(" "));
      return;
    }

    setEntries(candidate);
    setUnitCode("");
    clearValue();
    setConsentVerified(false);
    setAuthorizationVerified(false);
    setShowErrors(false);
    setNotice("Observation added to this browser session. It has not been uploaded or persisted.");
  };

  const removeEntry = (recordId: string) => {
    setEntries((current) => current.filter((entry) => entry.record_id !== recordId));
    setNotice("Observation removed from this browser session.");
  };

  const exportEntries = () => {
    try {
      const csv = serializeRhffInputCsv(entries);
      csvDownload("rhff-observations-" + new Date().toISOString().slice(0, 10) + ".csv", csv);
      setNotice("Pipeline-compatible CSV exported to this device. No upload occurred.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "The records could not be exported.");
    }
  };

  const exportTemplate = () => {
    csvDownload("rhff-observation-template.csv", createRhffCsvTemplate());
  };

  const hasFormErrors = showErrors && (
    !studyId.trim() || !protocolId.trim() || !instrumentVersion.trim() ||
    !siteCode.trim() || !unitType.trim() || !unitCode.trim() ||
    !observationDate || !referencePeriod.trim() || !componentCode.trim() ||
    !valueUnit.trim() ||
    (responseStatus === "observed" && valueKind === "numeric" && !valueNumeric.trim()) ||
    (responseStatus === "observed" && valueKind === "categorical" && !valueCategory.trim())
  );

  return (
    <main className="data-collection">
      <header className="dc-header">
        <div className="dc-shell dc-header__inner">
          <Link to="/measurement" className="dc-brand">
            <span className="dc-brand__mark"><ClipboardCheck size={18} /></span>
            <span><strong>Regenerative Home</strong><small>DATA COLLECTION PROTOTYPE</small></span>
          </Link>
          <nav aria-label="Data collection navigation">
            <Link to="/measurement"><ArrowLeft size={14} /> Measurement studio</Link>
            <Link to="/">Platform home</Link>
          </nav>
        </div>
      </header>

      <section className="dc-hero">
        <div className="dc-shell">
          <span className="dc-eyebrow"><span /> RHFF · DATA ENTRY & VALIDATION</span>
          <h1>Collect with <em>integrity.</em></h1>
          <p>Structured observation entry, dictionary checks and a direct export to the RHFF scoring-free analysis pipeline.</p>
          <div className="dc-hero__meta">
            <span><Check size={14} /> 18-field pipeline contract</span>
            <span><Check size={14} /> Indicator-aware validation</span>
            <span><Check size={14} /> Local CSV export</span>
          </div>
        </div>
      </section>

      <section className="dc-shell dc-body">
        <div className="dc-safety" role="alert">
          <ShieldAlert size={21} />
          <div>
            <strong>Prototype only — do not enter real participant data.</strong>
            <p>This page has no authentication, encryption, secure storage, audit service or multi-user permissions. Entries exist only in browser memory and are lost on refresh. Use fabricated test records only. Real field deployment requires an approved study environment and institutional security controls.</p>
          </div>
        </div>

        <div className="dc-section-heading">
          <div>
            <span className="dc-kicker">01 / STUDY CONTEXT</span>
            <h2>Define the observation.</h2>
            <p>Use study identifiers and broad disclosure-reviewed site codes only. Never enter names, contacts, exact addresses, national IDs or coordinates.</p>
          </div>
          <button type="button" className="dc-template" onClick={exportTemplate}>
            <FileSpreadsheet size={15} /> Download CSV template
          </button>
        </div>

        <form className="dc-form" onSubmit={addEntry} noValidate>
          <section className="dc-form-section">
            <div className="dc-form-section__heading">
              <span>STUDY & UNIT</span>
              <small>Required for every observation</small>
            </div>
            <div className="dc-grid dc-grid--three">
              <Field label="Study ID">
                <input value={studyId} onChange={(event) => setStudyId(event.target.value)} placeholder="e.g. RHFF-PILOT-001" required />
              </Field>
              <Field label="Protocol ID">
                <input value={protocolId} onChange={(event) => setProtocolId(event.target.value)} placeholder="Approved protocol reference" required />
              </Field>
              <Field label="Instrument version">
                <input value={instrumentVersion} onChange={(event) => setInstrumentVersion(event.target.value)} placeholder="e.g. 0.1" required />
              </Field>
              <Field label="Broad site code" hint="Do not use a village household address or precise location.">
                <input value={siteCode} onChange={(event) => setSiteCode(event.target.value)} placeholder="Disclosure-reviewed site code" required />
              </Field>
              <Field label="Unit type">
                <input value={unitType} onChange={(event) => setUnitType(event.target.value)} placeholder="From indicator dictionary" required />
              </Field>
              <Field label="Pseudonymous unit code" hint="A study-generated code only; no names or identity numbers.">
                <input value={unitCode} onChange={(event) => setUnitCode(event.target.value)} placeholder="e.g. UNIT-0001" required />
              </Field>
              <Field label="Observation date">
                <input type="date" value={observationDate} onChange={(event) => setObservationDate(event.target.value)} required />
              </Field>
              <Field label="Reference period">
                <input value={referencePeriod} onChange={(event) => setReferencePeriod(event.target.value)} placeholder="Use the exact period measured" required />
              </Field>
            </div>
          </section>

          <section className="dc-form-section">
            <div className="dc-form-section__heading">
              <span>INDICATOR & COMPONENT</span>
              <small>Loaded from rhff-data-dictionary.csv</small>
            </div>
            <div className="dc-grid dc-grid--two">
              <Field label="RHFF indicator">
                <select value={indicatorId} onChange={(event) => changeIndicator(event.target.value)}>
                  {rhffDataDictionary.map((entry) => (
                    <option value={entry.indicatorId} key={entry.indicatorId}>
                      {entry.indicatorId} · {entry.indicatorName} ({entry.measurementDomainId})
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Value unit" hint="Keep units consistent within comparable summary cells.">
                <input value={valueUnit} onChange={(event) => setValueUnit(event.target.value)} required />
              </Field>
              <Field label="Component code" hint={indicator?.componentHandling === "split_components" ? "Required: use a named component from the approved protocol; primary is not allowed." : "Single-component indicators must use primary."}>
                <input value={componentCode} onChange={(event) => setComponentCode(event.target.value)} readOnly={indicator?.componentHandling === "single"} required />
              </Field>
              <div className="dc-indicator-card">
                <span>{indicator?.measurementDomainId} · {indicator?.researchDomainId}</span>
                <strong>{indicator?.construct}</strong>
                <p>{indicator?.indicatorName} · {indicator?.itemRef} · {indicator?.instrumentId}</p>
                <small>{indicator?.validationStatus.replaceAll("_", " ")} · Privacy risk: {indicator?.privacyRisk}</small>
                <small>{indicator?.interpretationNotes}</small>
              </div>
            </div>
            {indicator?.componentHandling === "split_components" && (
              <div className="dc-component-note"><Info size={15} /> Split-component indicators must use pre-specified component names from the approved protocol. This prototype does not invent a component taxonomy.</div>
            )}
          </section>

          <section className="dc-form-section">
            <div className="dc-form-section__heading">
              <span>OBSERVATION</span>
              <small>One record per indicator component and study unit</small>
            </div>
            <div className="dc-grid dc-grid--three">
              <Field label="Response status">
                <select value={responseStatus} onChange={(event) => {
                  setResponseStatus(event.target.value as RhffResponseStatus);
                  clearValue();
                }}>
                  {RHFF_RESPONSE_STATUSES.map((status) => <option value={status} key={status}>{responseLabels[status]}</option>)}
                </select>
              </Field>
              <Field label="Evidence source">
                <select value={sourceType} onChange={(event) => setSourceType(event.target.value as RhffSourceType)}>
                  {RHFF_SOURCE_TYPES.map((source) => <option value={source} key={source}>{sourceLabels[source]}</option>)}
                </select>
              </Field>
              {responseStatus === "observed" && indicator?.valueFormat === "mixed_components" && (
                <Field label="Value type">
                  <select value={valueKind} onChange={(event) => { setValueKind(event.target.value as "numeric" | "categorical"); clearValue(); }}>
                    <option value="numeric">Numeric</option>
                    <option value="categorical">Categorical</option>
                  </select>
                </Field>
              )}
            </div>

            {responseStatus === "observed" && (
              <div className="dc-value-entry">
                {valueKind === "numeric" ? (
                  <Field label="Numeric value" hint="Enter a finite number in the unit specified above.">
                    <input type="number" step="any" value={valueNumeric} onChange={(event) => setValueNumeric(event.target.value)} placeholder="e.g. 0.8" required />
                  </Field>
                ) : (
                  <Field label="Category code" hint="Use an approved, concise code from the study codebook; do not enter a narrative.">
                    <input value={valueCategory} onChange={(event) => setValueCategory(event.target.value)} placeholder="e.g. reliable_access" required maxLength={120} />
                  </Field>
                )}
              </div>
            )}
            {responseStatus !== "observed" && (
              <p className="dc-missing-note"><Info size={15} /> No numeric or category value will be exported for this response state. Missingness is never converted to zero.</p>
            )}
          </section>

          <section className="dc-form-section">
            <div className="dc-form-section__heading">
              <span>CONSENT & AUTHORIZATION DECLARATIONS</span>
              <small>Declarations are not independently verified by this application</small>
            </div>
            <div className="dc-grid dc-grid--two">
              <Field label="Consent state">
                <select value={consentStatus} onChange={(event) => setConsentStatus(event.target.value)}>
                  {RHFF_CONSENT_STATUSES.map((status) => (
                    <option value={status} key={status}>
                      {status === "confirmed" ? "Consent confirmed" : "Not applicable — authorized exception"}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Study authorization state">
                <select value={authorizationStatus} onChange={(event) => setAuthorizationStatus(event.target.value)}>
                  {RHFF_AUTHORIZATION_STATUSES.map((status) => (
                    <option value={status} key={status}>
                      {status === "approved" ? "Approved for this study and site" : "Not required — confirmed by responsible authority"}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="dc-attestations">
              <label><input type="checkbox" checked={consentVerified} onChange={(event) => setConsentVerified(event.target.checked)} /><span>I have verified the applicable consent process or an authorized exception under the current study protocol.</span></label>
              <label><input type="checkbox" checked={authorizationVerified} onChange={(event) => setAuthorizationVerified(event.target.checked)} /><span>I have verified the actual ethics, licensing and site authorization requirements with the responsible institution.</span></label>
            </div>
          </section>

          {hasFormErrors && (
            <div className="dc-form-error" role="alert">Complete all required fields and correct the response value before adding this observation.</div>
          )}
          <div className="dc-form-actions">
            <p>Adding an entry records it in this browser session only. The export is the pipeline input; it does not certify legal or ethical readiness.</p>
            <button type="submit" className="dc-add-button"><Plus size={16} /> Add observation</button>
          </div>
        </form>

        {notice && <div className="dc-notice" role="status"><Info size={15} /><span>{notice}</span><button type="button" aria-label="Dismiss message" onClick={() => setNotice("")}><X size={14} /></button></div>}

        <section className="dc-records">
          <div className="dc-records__heading">
            <div>
              <span className="dc-kicker">02 / SESSION REGISTER</span>
              <h2>Observation records.</h2>
              <p>{entries.length} record(s) held in memory · {validationIssues.length} validation issue(s).</p>
            </div>
            <button type="button" className="dc-export-button" onClick={exportEntries} disabled={!allIndicatorsValid}>
              <ArrowDownToLine size={15} /> Export pipeline CSV
            </button>
          </div>
          {entries.length === 0 ? (
            <div className="dc-empty"><FileSpreadsheet size={24} /><strong>No observation records yet.</strong><p>Use a fabricated test record to exercise the entry and validation workflow. Real participant records are not permitted in this prototype.</p></div>
          ) : (
            <div className="dc-record-table-wrap">
              <table className="dc-record-table">
                <thead><tr><th>Record</th><th>Indicator</th><th>Unit code</th><th>Response</th><th>Value</th><th>Validation</th><th /></tr></thead>
                <tbody>
                  {entries.map((entry, index) => {
                    const spec = getRhffDictionaryEntry(entry.indicator_id);
                    const invalid = validationIssues.some((issue) => issue.row === index + 1 || issue.row === 0);
                    return (
                      <tr key={entry.record_id}>
                        <td><code>{entry.record_id.slice(0, 13)}</code></td>
                        <td><strong>{entry.indicator_id}</strong><small>{spec?.indicatorName}</small></td>
                        <td>{entry.unit_code}</td>
                        <td>{responseLabels[entry.response_status] ?? entry.response_status}</td>
                        <td>{entry.value_numeric || entry.value_category || "—"} <small>{entry.value_unit}</small></td>
                        <td><span className={invalid ? "dc-row-status is-invalid" : "dc-row-status"}>{invalid ? "Review" : "Valid"}</span></td>
                        <td><button type="button" aria-label={"Remove " + entry.record_id} onClick={() => removeEntry(entry.record_id)}><Trash2 size={14} /></button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {validationIssues.length > 0 && (
            <div className="dc-issues">
              <strong>Validation findings</strong>
              {validationIssues.map((issue, index) => <p key={issue.row + issue.code + index}>Row {issue.row || "set"} · {issue.message}</p>)}
            </div>
          )}
        </section>

        <div className="dc-pipeline-note">
          <LockKeyhole size={18} />
          <div>
            <strong>Direct fit with the existing analysis pipeline</strong>
            <p>The CSV export uses the exact 18-column input contract documented in <code>research/analysis/README.md</code>. It preserves response states, indicator IDs, instrument references, units and component handling. Run the Python pipeline in the approved secure study environment—not inside this public website.</p>
          </div>
        </div>
      </section>

      <footer className="dc-footer">
        <div className="dc-shell dc-footer__inner">
          <span><strong>RHP · RHFF v0.2</strong><small>DATA ENTRY · VALIDATION · REPRODUCIBILITY</small></span>
          <Link to="/measurement">Return to Measurement Studio <ArrowLeft size={14} /></Link>
        </div>
      </footer>
    </main>
  );
}
