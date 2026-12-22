import { useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CircleAlert,
  Database,
  Download,
  FileCheck2,
  FileInput,
  Filter,
  Info,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  Table2,
  Upload,
  X,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
  buildDashboardEvidenceRecords,
  createSyntheticDashboardDataset,
  parsePipelineDashboardBundle,
  parseResponseDistribution,
  type DashboardEvidenceRecord,
  type DashboardGroupId,
  type RhffDashboardDataset,
} from "@/lib/rhff-dashboard";
import {
  rhffIndicatorGroups,
  rhffIndicators,
  rhffMeasurementDomains,
} from "@/lib/rhff-measurement";

import "./rhff-measurement-studio.css";

type StudioTab = "overview" | "evidence" | "quality";
type DomainFilter = DashboardGroupId | "all";

const tabs: Array<{ id: StudioTab; label: string; icon: typeof Activity }> = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "evidence", label: "Evidence explorer", icon: Search },
  { id: "quality", label: "Data quality", icon: ShieldCheck },
];

const responseLabels: Record<string, string> = {
  observed: "Observed",
  dont_know: "Don't know",
  not_applicable: "Not applicable",
  prefer_not: "Prefer not to answer",
  refused: "Refused",
  not_asked: "Not asked",
  not_measured: "Not measured",
  technical_failure: "Technical failure",
  stopped: "Stopped",
};

function dateLabel(value: string) {
  if (!value) return "Date not supplied";
  const date = new Date(value + (value.length === 10 ? "T00:00:00" : ""));
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

function numberLabel(value: number) {
  return new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(value);
}

function getDomainName(id: DomainFilter) {
  if (id === "all") return "All evidence";
  return rhffIndicatorGroups.find((group) => group.id === id)?.title ?? id;
}

function getRecordValue(record: DashboardEvidenceRecord) {
  const numeric = record.numericRows[0];
  if (numeric) {
    if (numeric.release_status !== "released" || numeric.mean === "") return "Numeric summary suppressed";
    return "Mean " + numberLabel(Number(numeric.mean)) + " " + numeric.value_unit;
  }

  const categories = record.categoryRows;
  if (categories.length) {
    if (categories.some((row) => row.release_status !== "released" || row.count === "SUPPRESSED")) {
      return "Category distribution suppressed";
    }
    const total = categories.reduce((sum, row) => sum + Number(row.count || 0), 0);
    return categories.length + " categories · " + numberLabel(total) + " observations";
  }

  if (record.statusRows.length) return "Response-quality record only";
  return "No released summary";
}

function indicatorStatus(record: DashboardEvidenceRecord) {
  const allRows = [...record.numericRows, ...record.categoryRows, ...record.statusRows];
  return allRows.some((row) => row.release_status === "suppressed_small_cells")
    ? "suppressed"
    : "available";
}

function RecordLink({
  record,
  selected,
  onSelect,
}: {
  record: DashboardEvidenceRecord;
  selected: boolean;
  onSelect: () => void;
}) {
  const indicator = rhffIndicators.find((item) => item.id === record.id);
  const status = indicatorStatus(record);

  return (
    <button
      type="button"
      className={"ms-record" + (selected ? " is-selected" : "")}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className="ms-record__id">{record.id}</span>
      <span className="ms-record__main">
        <strong>{record.name}</strong>
        <small>{record.groupId} · {indicator?.primaryUnit ?? "Unit not declared"}</small>
      </span>
      <span className="ms-record__value">{getRecordValue(record)}</span>
      <span className={"ms-record__status " + (status === "suppressed" ? "is-suppressed" : "")}>
        {status === "suppressed" ? "Disclosure control" : "Summary available"}
      </span>
      <ArrowRight size={15} aria-hidden="true" />
    </button>
  );
}

export function RhffMeasurementStudio() {
  const [dataset, setDataset] = useState<RhffDashboardDataset>(createSyntheticDashboardDataset);
  const [activeTab, setActiveTab] = useState<StudioTab>("overview");
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedIndicatorId, setSelectedIndicatorId] = useState("RHFF-IND-001");
  const [confirmAggregate, setConfirmAggregate] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const records = useMemo(() => buildDashboardEvidenceRecords(dataset), [dataset]);
  const selectedRecord = records.find((record) => record.id === selectedIndicatorId) ?? records[0];

  const filteredRecords = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return records.filter((record) => {
      const domainMatches = domainFilter === "all" || record.groupId === domainFilter;
      const indicator = rhffIndicators.find((item) => item.id === record.id);
      const text = [
        record.id,
        record.name,
        record.groupId,
        indicator?.construct ?? "",
        indicator?.definition ?? "",
        indicator?.researchDomainName ?? "",
      ].join(" ").toLowerCase();
      return domainMatches && (!normalized || text.includes(normalized));
    });
  }, [records, domainFilter, query]);

  const representedIndicators = records.length;
  const summaryGroups = dataset.numericSummary.length + dataset.categoryDistribution.length;
  const releasedGroups = [...dataset.numericSummary, ...dataset.categoryDistribution]
    .filter((row) => row.release_status === "released").length;
  const suppressedIds = new Set([
    ...dataset.numericSummary.filter((row) => row.release_status !== "released").map((row) => row.indicator_id),
    ...dataset.categoryDistribution.filter((row) => row.release_status !== "released").map((row) => row.indicator_id),
    ...dataset.responseStatusSummary.filter((row) => row.release_status !== "released").map((row) => row.indicator_id),
  ]);
  const statusRowsReleased = dataset.responseStatusSummary.filter((row) => row.release_status === "released");
  const statusRowsSuppressed = dataset.responseStatusSummary.length - statusRowsReleased.length;

  const responseTotals = useMemo(() => {
    const totals = new Map<string, number>();
    for (const row of statusRowsReleased) {
      for (const entry of parseResponseDistribution(row.status_distribution)) {
        totals.set(entry.status, (totals.get(entry.status) ?? 0) + entry.count);
      }
    }
    return Array.from(totals.entries())
      .map(([status, count]) => ({ status, count, label: responseLabels[status] ?? status }))
      .sort((a, b) => b.count - a.count);
  }, [statusRowsReleased]);

  const maxStatusCount = Math.max(1, ...responseTotals.map((item) => item.count));
  const totalResponseEntries = responseTotals.reduce((sum, item) => sum + item.count, 0);
  const hasManifest = Boolean(dataset.manifest);
  const importKind = dataset.origin === "synthetic-demo" ? "Synthetic demonstration" : "Imported pipeline outputs";

  const loadDemo = () => {
    const next = createSyntheticDashboardDataset();
    setDataset(next);
    setActiveTab("overview");
    setDomainFilter("all");
    setQuery("");
    setSelectedIndicatorId("RHFF-IND-001");
    setNotice("Synthetic demonstration data restored. No empirical or participant data are included.");
  };

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const selectedFiles = Array.from(input.files ?? []);
    if (!selectedFiles.length) return;

    setBusy(true);
    setNotice("");
    try {
      const byName = new Map(selectedFiles.map((file) => [file.name.toLowerCase(), file]));
      const read = async (name: string) => {
        const file = byName.get(name);
        return file ? file.text() : undefined;
      };

      const [numericSummary, categoryDistribution, responseStatusSummary, manifest] = await Promise.all([
        read("numeric_summary.csv"),
        read("category_distribution.csv"),
        read("response_status_summary.csv"),
        read("run_manifest.json"),
      ]);

      const imported = parsePipelineDashboardBundle({
        numericSummary,
        categoryDistribution,
        responseStatusSummary,
        manifest,
      });

      if (imported.numericSummary.length + imported.categoryDistribution.length + imported.responseStatusSummary.length === 0) {
        throw new Error("The recognised exports contain no summary records.");
      }

      setDataset(imported);
      setActiveTab("overview");
      setDomainFilter("all");
      setQuery("");
      const firstRecord = buildDashboardEvidenceRecords(imported)[0];
      setSelectedIndicatorId(firstRecord?.id ?? "");
      setNotice("Aggregate pipeline outputs imported into this browser session. No files were sent to a server.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "The selected files could not be imported.");
    } finally {
      setBusy(false);
      setConfirmAggregate(false);
      input.value = "";
    }
  };

  const detailIndicator = selectedRecord
    ? rhffIndicators.find((indicator) => indicator.id === selectedRecord.id)
    : undefined;

  const domainSummary = (domainId: DashboardGroupId) => {
    const groupRecords = records.filter((record) => record.groupId === domainId);
    const suppressed = groupRecords.filter((record) => indicatorStatus(record) === "suppressed").length;
    return { count: groupRecords.length, suppressed };
  };

  return (
    <main className="measurement-studio">
      <header className="ms-header">
        <div className="ms-shell ms-header__inner">
          <Link to="/" className="ms-brand">
            <span className="ms-brand__mark"><Activity size={19} /></span>
            <span><strong>Regenerative Home</strong><small>MEASUREMENT STUDIO</small></span>
          </Link>
          <nav aria-label="Measurement studio navigation">
            <Link to="/">Platform home</Link>
            <Link to="/research/">Research library</Link>
            <Link to="/collection">Data entry prototype</Link>
            <a href="https://github.com/ObiwanKenobee/website-builder/tree/main/tools" target="_blank" rel="noreferrer">
              Tools repository <ArrowUpRight size={13} />
            </a>
          </nav>
        </div>
      </header>

      <section className="ms-hero">
        <div className="ms-shell">
          <Link to="/" className="ms-back"><ArrowLeft size={14} /> Back to platform</Link>
          <div className="ms-hero__grid">
            <div>
              <span className="ms-eyebrow"><span /> RHFF · MEASUREMENT & LEARNING · V0.2</span>
              <h1>Evidence, made <em>legible.</em></h1>
              <p>
                A transparent workspace for exploring household-flourishing indicators,
                evidence provenance and data quality—without reducing people to a score.
              </p>
              <div className="ms-hero__actions">
                <button type="button" className="ms-button ms-button--gold" onClick={() => fileInputRef.current?.click()} disabled={!confirmAggregate || busy}>
                  <Upload size={15} /> {busy ? "Importing…" : "Import aggregate outputs"}
                </button>
                <button type="button" className="ms-button ms-button--ghost" onClick={loadDemo}>
                  <Sparkles size={15} /> Restore demo
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".csv,.json,text/csv,application/json"
                  className="ms-hidden-input"
                  aria-label="Select RHFF aggregate pipeline export files"
                  onChange={handleImport}
                />
              </div>
              <label className="ms-import-confirm">
                <input
                  type="checkbox"
                  checked={confirmAggregate}
                  onChange={(event) => setConfirmAggregate(event.target.checked)}
                />
                <span>I confirm these are release-reviewed aggregate pipeline outputs—not raw participant-level records.</span>
              </label>
            </div>

            <aside className="ms-hero-card" aria-label="Measurement principles">
              <div className="ms-hero-card__top"><span>THE MEASUREMENT PRINCIPLE</span><ShieldCheck size={17} /></div>
              <strong>Six domains.<br /><em>No composite score.</em></strong>
              <p>Evidence stays connected to its source, unit, time period, limitations and release status.</p>
              <div className="ms-hero-card__foot">
                <span>M1–M6</span><span>X · CONTEXT</span><span>Q · QUALITY</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="ms-workspace ms-shell">
        <div className={"ms-dataset-banner " + (dataset.origin === "synthetic-demo" ? "is-demo" : "is-imported")}>
          <div className="ms-dataset-banner__icon">
            {dataset.origin === "synthetic-demo" ? <Sparkles size={17} /> : <FileCheck2 size={17} />}
          </div>
          <div>
            <strong>{importKind}</strong>
            <p>
              {dataset.origin === "synthetic-demo"
                ? "Illustrative values only. These records are fabricated for interface demonstration and are not empirical findings."
                : "Aggregate output files loaded in this browser session. Confirm source authorization and disclosure review before interpreting or sharing."}
            </p>
          </div>
          <span className="ms-dataset-banner__date">Loaded {dateLabel(dataset.loadedAt.slice(0, 10))}</span>
        </div>

        {notice && (
          <div className="ms-notice" role="status">
            <Info size={16} /><span>{notice}</span>
            <button type="button" onClick={() => setNotice("")} aria-label="Dismiss message"><X size={14} /></button>
          </div>
        )}

        <div className="ms-workspace__top">
          <div>
            <span className="ms-section-kicker">THE EVIDENCE WORKSPACE</span>
            <h2>Measurement overview</h2>
            <p>Inspect the pattern, then open the underlying indicator definition and evidence notes.</p>
          </div>
          <div className="ms-workspace__meta">
            <span><i /> BROWSER-SESSION WORKSPACE</span>
            <small>Not connected to a live participant database</small>
          </div>
        </div>

        <div className="ms-tabs" role="tablist" aria-label="Measurement studio views">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={activeTab === tab.id ? "is-active" : ""}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={15} /> {tab.label}
              </button>
            );
          })}
        </div>

        <div className="ms-kpi-grid">
          <article className="ms-kpi">
            <span>INDICATORS REPRESENTED</span>
            <strong>{representedIndicators}</strong>
            <small>Distinct indicator IDs in loaded outputs</small>
          </article>
          <article className="ms-kpi">
            <span>RELEASED SUMMARY ROWS</span>
            <strong>{releasedGroups}</strong>
            <small>Numeric and category groups available</small>
          </article>
          <article className="ms-kpi">
            <span>DISCLOSURE CONTROLS</span>
            <strong>{suppressedIds.size}</strong>
            <small>Indicator groups with withheld values</small>
          </article>
          <article className="ms-kpi">
            <span>RESPONSE-QUALITY GROUPS</span>
            <strong>{dataset.responseStatusSummary.length}</strong>
            <small>{statusRowsSuppressed} suppressed status groups</small>
          </article>
        </div>

        {activeTab === "overview" && (
          <div className="ms-view">
            <div className="ms-view-heading">
              <div><span className="ms-section-kicker">01 / THE SIX MEASUREMENT DOMAINS</span><h3>Distinct evidence, connected context.</h3></div>
              <p>Counts show represented indicator groups, not a score or rating of household flourishing.</p>
            </div>
            <div className="ms-domain-grid">
              {rhffMeasurementDomains.map((domain, index) => {
                const summary = domainSummary(domain.id);
                return (
                  <button
                    key={domain.id}
                    type="button"
                    className="ms-domain-card"
                    onClick={() => { setDomainFilter(domain.id); setActiveTab("evidence"); }}
                  >
                    <span className="ms-domain-card__top"><b>{String(index + 1).padStart(2, "0")} / {domain.id}</b><ArrowUpRight size={15} /></span>
                    <h4>{domain.title}</h4>
                    <p>{domain.description}</p>
                    <span className="ms-domain-card__metric"><strong>{summary.count}</strong> indicator groups represented</span>
                    {summary.suppressed > 0 && <span className="ms-domain-card__suppressed">{summary.suppressed} group(s) withheld under disclosure controls</span>}
                    <span className="ms-domain-card__link">Explore evidence <ArrowRight size={14} /></span>
                  </button>
                );
              })}
            </div>

            <div className="ms-crosscutting">
              <div className="ms-crosscutting__intro">
                <span className="ms-section-kicker">SEPARATE FROM OUTCOME DOMAINS</span>
                <h3>Context & measurement quality</h3>
                <p>These layers help explain the conditions around evidence and the reliability of the measurement process. They are not extra household outcome domains.</p>
              </div>
              {(["X", "Q"] as DashboardGroupId[]).map((id) => {
                const group = rhffIndicatorGroups.find((item) => item.id === id);
                const summary = domainSummary(id);
                return (
                  <button key={id} type="button" className="ms-cross-card" onClick={() => { setDomainFilter(id); setActiveTab("evidence"); }}>
                    <span>{id}</span>
                    <div><strong>{group?.title}</strong><p>{group?.description}</p><small>{summary.count} indicator groups represented</small></div>
                    <ArrowUpRight size={15} />
                  </button>
                );
              })}
            </div>

            <div className="ms-latest">
              <div className="ms-view-heading">
                <div><span className="ms-section-kicker">02 / EVIDENCE INDEX</span><h3>Recently represented indicators</h3></div>
                <button type="button" className="ms-text-button" onClick={() => { setDomainFilter("all"); setActiveTab("evidence"); }}>
                  Open evidence explorer <ArrowRight size={14} />
                </button>
              </div>
              <div className="ms-record-list">
                {records.slice(0, 6).map((record) => (
                  <RecordLink
                    key={record.id}
                    record={record}
                    selected={selectedIndicatorId === record.id}
                    onSelect={() => { setSelectedIndicatorId(record.id); setActiveTab("evidence"); }}
                  />
                ))}
                {records.length === 0 && <div className="ms-empty">No indicator summaries are available in this dataset.</div>}
              </div>
            </div>
          </div>
        )}

        {activeTab === "evidence" && (
          <div className="ms-view">
            <div className="ms-view-heading">
              <div><span className="ms-section-kicker">02 / INDICATOR-LEVEL DETAIL</span><h3>Evidence explorer</h3></div>
              <p>Search and filter indicator summaries. Open a record to inspect its definition, unit, reference period and release controls.</p>
            </div>
            <div className="ms-explorer-toolbar">
              <label className="ms-search">
                <Search size={16} />
                <span className="sr-only">Search indicators</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by indicator, construct or definition" />
                {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>}
              </label>
              <label className="ms-filter">
                <Filter size={15} />
                <span className="sr-only">Filter by measurement domain</span>
                <select value={domainFilter} onChange={(event) => setDomainFilter(event.target.value as DomainFilter)}>
                  <option value="all">All groups</option>
                  {rhffMeasurementDomains.map((domain) => <option value={domain.id} key={domain.id}>{domain.id} · {domain.shortTitle}</option>)}
                  <option value="X">X · Cross-domain context</option>
                  <option value="Q">Q · Measurement process</option>
                </select>
              </label>
            </div>

            <div className="ms-explorer-layout">
              <div className="ms-record-list ms-record-list--explorer">
                <div className="ms-list-heading"><span>{filteredRecords.length} indicator groups</span><small>{getDomainName(domainFilter)}</small></div>
                {filteredRecords.map((record) => (
                  <RecordLink
                    key={record.id}
                    record={record}
                    selected={selectedIndicatorId === record.id}
                    onSelect={() => setSelectedIndicatorId(record.id)}
                  />
                ))}
                {filteredRecords.length === 0 && <div className="ms-empty">No indicator records match the current filters.</div>}
              </div>
              <aside className="ms-detail">
                {selectedRecord && detailIndicator ? (
                  <>
                    <div className="ms-detail__top">
                      <span>{selectedRecord.id}</span>
                      <span className={"ms-status-pill " + (indicatorStatus(selectedRecord) === "suppressed" ? "is-suppressed" : "")}>
                        {indicatorStatus(selectedRecord) === "suppressed" ? "Disclosure control" : "Summary available"}
                      </span>
                    </div>
                    <h3>{detailIndicator.name}</h3>
                    <p className="ms-detail__construct">{detailIndicator.construct}</p>
                    <p className="ms-detail__definition">{detailIndicator.definition}</p>
                    <div className="ms-detail__facts">
                      <div><span>MEASUREMENT GROUP</span><strong>{detailIndicator.measurementDomainId} · {detailIndicator.measurementDomainName}</strong></div>
                      <div><span>UNIT OF ANALYSIS</span><strong>{detailIndicator.primaryUnit}</strong></div>
                      <div><span>VALUE UNIT</span><strong>{detailIndicator.unit}</strong></div>
                      <div><span>REFERENCE PERIOD</span><strong>{detailIndicator.referencePeriod}</strong></div>
                      <div><span>VALIDATION STATUS</span><strong>{detailIndicator.validationStatus.replaceAll("_", " ")}</strong></div>
                      <div><span>PRIVACY RISK</span><strong>{detailIndicator.privacyRisk}</strong></div>
                    </div>
                    <div className="ms-detail__block">
                      <span className="ms-section-kicker">RELEASED NUMERIC SUMMARIES</span>
                      {selectedRecord.numericRows.length ? selectedRecord.numericRows.map((row, index) => (
                        <div className="ms-numeric-summary" key={row.site_code + row.component_code + String(index)}>
                          {row.release_status === "released" ? (
                            <>
                              <div><span>MEAN</span><strong>{numberLabel(Number(row.mean))}</strong></div>
                              <div><span>MEDIAN</span><strong>{numberLabel(Number(row.median))}</strong></div>
                              <div><span>RANGE</span><strong>{numberLabel(Number(row.minimum))}–{numberLabel(Number(row.maximum))}</strong></div>
                              <small>{row.value_unit} · {row.n_observed_band} observed · {row.site_code} · {row.reference_period}</small>
                            </>
                          ) : <p className="ms-suppressed-note"><LockKeyhole size={15} /> Numeric values withheld under disclosure controls.</p>}
                        </div>
                      )) : <p className="ms-muted">No numeric summary is present in this export.</p>}
                    </div>
                    <div className="ms-detail__block">
                      <span className="ms-section-kicker">CATEGORY DISTRIBUTION</span>
                      {selectedRecord.categoryRows.length ? (
                        selectedRecord.categoryRows.some((row) => row.release_status !== "released" || row.count === "SUPPRESSED") ? (
                          <p className="ms-suppressed-note"><LockKeyhole size={15} /> Category values are withheld. Suppression is preserved from the analysis pipeline.</p>
                        ) : (
                          <div className="ms-category-list">
                            {selectedRecord.categoryRows.map((row, index) => (
                              <div key={row.category + String(index)}>
                                <span>{row.category.replaceAll("_", " ")}</span><strong>{numberLabel(Number(row.count))}</strong>
                              </div>
                            ))}
                          </div>
                        )
                      ) : <p className="ms-muted">No category distribution is present in this export.</p>}
                    </div>
                    <div className="ms-detail__block">
                      <span className="ms-section-kicker">INTERPRETATION & PROVENANCE</span>
                      <p className="ms-detail__interpretation">{detailIndicator.interpretationNotes}</p>
                      <div className="ms-provenance">
                        <span>Preferred method</span><strong>{detailIndicator.method}</strong>
                        <span>Research crosswalk</span><strong>{detailIndicator.researchDomainId} · {detailIndicator.researchDomainName}</strong>
                        <span>Improvement direction</span><strong>{detailIndicator.direction}</strong>
                        <span>Aggregation rule</span><strong>{detailIndicator.aggregationStatus}</strong>
                        <span>Latest summary date</span><strong>{dateLabel(selectedRecord.latestDate)}</strong>
                      </div>
                    </div>
                    <div className="ms-detail__block">
                      <span className="ms-section-kicker">RESPONSE STATUS</span>
                      {selectedRecord.statusRows.length ? selectedRecord.statusRows.map((row, index) => (
                        <div className="ms-status-detail" key={row.site_code + String(index)}>
                          {row.release_status === "released" ? (
                            parseResponseDistribution(row.status_distribution).map((item) => (
                              <span key={item.status}>{responseLabels[item.status] ?? item.status}: <strong>{item.count}</strong></span>
                            ))
                          ) : <p className="ms-suppressed-note"><LockKeyhole size={14} /> Response-state distribution suppressed.</p>}
                        </div>
                      )) : <p className="ms-muted">No response-quality summary is present for this indicator.</p>}
                    </div>
                  </>
                ) : (
                  <div className="ms-empty ms-empty--detail">Choose an indicator from the list to inspect its evidence.</div>
                )}
              </aside>
            </div>
          </div>
        )}

        {activeTab === "quality" && (
          <div className="ms-view">
            <div className="ms-view-heading">
              <div><span className="ms-section-kicker">03 / DATA QUALITY & DISCLOSURE</span><h3>What can the dataset support?</h3></div>
              <p>Response states and suppression are shown as evidence about the measurement process, not as a judgment about participants.</p>
            </div>
            <div className="ms-quality-grid">
              <article className="ms-quality-card">
                <span className="ms-section-kicker">RESPONSE STATUS ENTRIES</span>
                <strong>{numberLabel(totalResponseEntries)}</strong>
                <p>Counts across released response-status groups. This is a sum of indicator-level entries, not a unique participant count.</p>
              </article>
              <article className="ms-quality-card">
                <span className="ms-section-kicker">RELEASED STATUS GROUPS</span>
                <strong>{statusRowsReleased.length}</strong>
                <p>Groups with a released response-state distribution.</p>
              </article>
              <article className="ms-quality-card">
                <span className="ms-section-kicker">SUPPRESSED STATUS GROUPS</span>
                <strong>{statusRowsSuppressed}</strong>
                <p>Groups withheld by the analysis pipeline or the supplied release dataset.</p>
              </article>
            </div>

            <div className="ms-quality-layout">
              <section className="ms-quality-panel">
                <div className="ms-panel-title"><div><span className="ms-section-kicker">RESPONSE STATES</span><h4>Recorded response patterns</h4></div><Table2 size={18} /></div>
                {responseTotals.length ? responseTotals.map((item) => (
                  <div className="ms-response-row" key={item.status}>
                    <div><span>{item.label}</span><strong>{numberLabel(item.count)}</strong></div>
                    <div className="ms-response-track"><span style={{ width: (item.count / maxStatusCount * 100) + "%" }} /></div>
                  </div>
                )) : <div className="ms-empty">No released response-status distributions are available.</div>}
                <p className="ms-quality-footnote">Denominators depend on the study, indicator and reference period. Do not interpret these counts as a common participant base.</p>
              </section>
              <section className="ms-quality-panel">
                <div className="ms-panel-title"><div><span className="ms-section-kicker">DISCLOSURE CONTROL</span><h4>Values withheld from release</h4></div><LockKeyhole size={18} /></div>
                {suppressedIds.size ? (
                  <div className="ms-suppressed-list">
                    {records.filter((record) => indicatorStatus(record) === "suppressed").map((record) => (
                      <button type="button" key={record.id} onClick={() => { setSelectedIndicatorId(record.id); setActiveTab("evidence"); }}>
                        <span><strong>{record.id}</strong><small>{record.name}</small></span>
                        <span>Suppressed <ArrowUpRight size={13} /></span>
                      </button>
                    ))}
                  </div>
                ) : <p className="ms-muted">No suppressed indicator groups are present in the loaded outputs.</p>}
                <p className="ms-quality-footnote">Suppression is not a guarantee of anonymity. Review overlapping tables, filters, geography and previous releases before publication.</p>
              </section>
            </div>

            <section className="ms-manifest">
              <div className="ms-manifest__icon"><Database size={18} /></div>
              <div className="ms-manifest__body">
                <span className="ms-section-kicker">PIPELINE PROVENANCE</span>
                <h4>{hasManifest ? dataset.manifest?.pipeline ?? "Run manifest supplied" : "No run manifest imported"}</h4>
                <p>
                  {hasManifest
                    ? "Run metadata is displayed from the supplied manifest. It does not independently verify approvals, consent, source authenticity or disclosure decisions."
                    : "Import run_manifest.json alongside the summary CSVs to display script version, run time and file hashes."}
                </p>
                <div className="ms-manifest__facts">
                  <span>Script version <strong>{dataset.manifest?.script_version ?? "Not supplied"}</strong></span>
                  <span>Validated rows <strong>{dataset.manifest?.validated_rows ?? "Not supplied"}</strong></span>
                  <span>Minimum cell size <strong>{dataset.manifest?.minimum_cell_size ?? "Not supplied"}</strong></span>
                  <span>Run timestamp <strong>{dataset.manifest?.run_timestamp_utc ? dateLabel(String(dataset.manifest.run_timestamp_utc).slice(0, 10)) : "Not supplied"}</strong></span>
                </div>
              </div>
            </section>
          </div>
        )}
      </section>

      <footer className="ms-footer">
        <div className="ms-shell ms-footer__inner">
          <div><span className="ms-footer__mark"><Activity size={17} /></span><span><strong>Regenerative Home Platform</strong><small>MEASUREMENT · LEARNING · ACCOUNTABILITY</small></span></div>
          <p>RHFF v0.2 · Six domains · No unvalidated composite score</p>
          <Link to="/">Return to platform <ArrowUpRight size={14} /></Link>
        </div>
      </footer>
    </main>
  );
}
