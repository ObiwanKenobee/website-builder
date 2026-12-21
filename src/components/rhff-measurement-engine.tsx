import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Activity,
  ArrowDownToLine,
  ArrowUpFromLine,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  FilePlus2,
  Info,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";

import "./rhff-measurement-engine.css";
import {
  createEmptyAdaptationProfile,
  createEmptyReadiness,
  createRhffExport,
  getIndicatorRoleLabel,
  rhffIndicatorGroups,
  rhffIndicators,
  rhffMeasurementDomains,
  summarizeDomainEvidence,
  validateRhffExport,
  type MeasurementWave,
  type RhffAdaptationProfile,
  type RhffEvidenceSource,
  type RhffIndicatorGroupId,
  type RhffObservation,
  type RhffReadiness,
  type RhffSignal,
} from "@/lib/rhff-measurement";

type EngineTab = "overview" | "catalogue" | "observations" | "waves" | "adaptation";

const researchDomainOptions = [
  ["D1", "Household Infrastructure & Resource Sovereignty"],
  ["D2", "Poverty as Systems Failure"],
  ["D3", "Care, Time Justice & Emotional Infrastructure"],
  ["D4", "Food, Water & Energy Sovereignty"],
  ["D5", "AI & Digital Coordination"],
  ["D6", "Intergenerational Family Economies"],
  ["D7", "Faith, Community & Social Trust"],
  ["D8", "Measurement & Learning"],
] as const;

const tabs: { id: EngineTab; label: string }[] = [
  { id: "overview", label: "Domain dashboard" },
  { id: "catalogue", label: "Select indicators" },
  { id: "observations", label: "Record evidence" },
  { id: "waves", label: "Compare over time" },
  { id: "adaptation", label: "Context & safeguards" },
];

const signalOptions: { value: RhffSignal; label: string }[] = [
  { value: "supportive", label: "Supports current needs" },
  { value: "mixed", label: "Mixed / varies" },
  { value: "constraint", label: "Constraint / unmet need" },
  { value: "unknown", label: "Not yet known" },
];

const sourceOptions: { value: RhffEvidenceSource; label: string }[] = [
  { value: "lived-experience", label: "Lived experience / self-report" },
  { value: "community-deliberation", label: "Community deliberation" },
  { value: "service-record", label: "Service / administrative record" },
  { value: "technical-observation", label: "Technical observation or test" },
  { value: "public-research", label: "Public research / statistics" },
  { value: "other", label: "Other documented source" },
];

const readinessItems: {
  key: keyof RhffReadiness;
  label: string;
  detail: string;
}[] = [
  {
    key: "conceptReview",
    label: "Local concept and priority review",
    detail: "People in the intended context helped interpret concepts and choose what matters.",
  },
  {
    key: "translationReview",
    label: "Language and translation review",
    detail: "Fluent speakers reviewed meaning; literal translation alone is not treated as equivalence.",
  },
  {
    key: "cognitiveTesting",
    label: "Cognitive testing",
    detail: "People tested how questions are understood and how answers are selected.",
  },
  {
    key: "accessibilityReview",
    label: "Accessibility and safeguarding review",
    detail: "Participation modes, privacy, burden, risks and response pathways were reviewed.",
  },
  {
    key: "approvalsConfirmed",
    label: "All required ethics, licensing and site approvals confirmed",
    detail: "Mark only after checking requirements for the actual study and responsible institution.",
  },
];

const createId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const signalLabel = (signal: RhffSignal | undefined) =>
  signalOptions.find((item) => item.value === signal)?.label ?? "No record";

const sourceLabel = (source: RhffEvidenceSource) =>
  sourceOptions.find((item) => item.value === source)?.label ?? "Other source";

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="rhff-field" htmlFor={htmlFor}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function RhffMeasurementEngine() {
  const [activeTab, setActiveTab] = useState<EngineTab>("overview");
  const [groupFilter, setGroupFilter] = useState<RhffIndicatorGroupId | "all">("all");
  const [researchDomainFilter, setResearchDomainFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndicatorIds, setSelectedIndicatorIds] = useState<string[]>([]);
  const [activeIndicatorId, setActiveIndicatorId] = useState("");
  const [waves, setWaves] = useState<MeasurementWave[]>([
    { id: "wave-baseline", label: "Baseline", date: "" },
  ]);
  const [activeWaveId, setActiveWaveId] = useState("wave-baseline");
  const [comparisonWaveId, setComparisonWaveId] = useState("");
  const [waveDraft, setWaveDraft] = useState("");
  const [observations, setObservations] = useState<RhffObservation[]>([]);
  const [adaptation, setAdaptation] =
    useState<RhffAdaptationProfile>(createEmptyAdaptationProfile);
  const [readiness, setReadiness] =
    useState<RhffReadiness>(createEmptyReadiness);
  const [draft, setDraft] = useState({
    signal: "unknown" as RhffSignal,
    value: "",
    source: "lived-experience" as RhffEvidenceSource,
    sourceReference: "",
    interpretation: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeWave = waves.find((wave) => wave.id === activeWaveId) ?? waves[0];
  const activeIndicator = rhffIndicators.find(
    (indicator) => indicator.id === activeIndicatorId,
  );

  const selectedIndicators = useMemo(
    () =>
      rhffIndicators.filter((indicator) =>
        selectedIndicatorIds.includes(indicator.id),
      ),
    [selectedIndicatorIds],
  );

  const activeWaveObservations = useMemo(
    () => observations.filter((item) => item.waveId === activeWaveId),
    [observations, activeWaveId],
  );

  const filteredIndicators = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return rhffIndicators.filter((indicator) => {
      const groupMatches =
        groupFilter === "all" || indicator.measurementDomainId === groupFilter;
      const researchMatches =
        researchDomainFilter === "all" ||
        indicator.researchDomainId === researchDomainFilter;
      const searchMatches =
        query.length === 0 ||
        [
          indicator.id,
          indicator.legacyId,
          indicator.name,
          indicator.construct,
          indicator.definition,
          indicator.measurementDomainName,
          indicator.researchDomainName,
        ].some((value) => value.toLowerCase().includes(query));

      return groupMatches && researchMatches && searchMatches;
    });
  }, [groupFilter, researchDomainFilter, searchTerm]);

  const comparisonWave = waves.find((wave) => wave.id === comparisonWaveId);
  const comparisonObservations = observations.filter(
    (item) => item.waveId === comparisonWaveId,
  );

  const dashboardGroups = rhffIndicatorGroups.map((group) => ({
    group,
    summary: summarizeDomainEvidence(group.id, observations, activeWaveId),
    selected: selectedIndicators.filter(
      (indicator) => indicator.measurementDomainId === group.id,
    ).length,
  }));

  const comparisonIds = Array.from(
    new Set([
      ...activeWaveObservations.map((item) => item.indicatorId),
      ...comparisonObservations.map((item) => item.indicatorId),
    ]),
  ).filter((id) => selectedIndicatorIds.includes(id));

  const updateAdaptation = <K extends keyof RhffAdaptationProfile>(
    key: K,
    value: RhffAdaptationProfile[K],
  ) => {
    setAdaptation((current) => ({ ...current, [key]: value }));
  };

  const toggleIndicator = (indicatorId: string) => {
    if (selectedIndicatorIds.includes(indicatorId)) {
      const hasEvidence = observations.some((item) => item.indicatorId === indicatorId);
      if (hasEvidence) {
        setStatusMessage(
          "This indicator has evidence in one or more waves. Remove its observations first to preserve the integrity of the exported working file.",
        );
        return;
      }

      setSelectedIndicatorIds((current) =>
        current.filter((id) => id !== indicatorId),
      );
      if (activeIndicatorId === indicatorId) {
        const nextActive = selectedIndicatorIds.find((id) => id !== indicatorId) ?? "";
        setActiveIndicatorId(nextActive);
      }
      return;
    }

    setSelectedIndicatorIds((current) => [...current, indicatorId]);
    if (!activeIndicatorId) setActiveIndicatorId(indicatorId);
  };

  const selectForObservation = (indicatorId: string) => {
    if (!selectedIndicatorIds.includes(indicatorId)) {
      setSelectedIndicatorIds((current) => [...current, indicatorId]);
    }
    setActiveIndicatorId(indicatorId);
    setActiveTab("observations");
    setStatusMessage("");
  };

  const addWave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const previousWaveId = activeWaveId;
    const wave: MeasurementWave = {
      id: createId("wave"),
      label: waveDraft.trim() || `Wave ${waves.length + 1}`,
      date: new Date().toISOString().slice(0, 10),
    };

    setWaves((current) => [...current, wave]);
    setComparisonWaveId(previousWaveId);
    setActiveWaveId(wave.id);
    setWaveDraft("");
    setStatusMessage(
      `Created “${wave.label}”. New observations will be recorded in this wave.`,
    );
  };

  const saveObservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activeIndicator || !activeWave || !draft.value.trim()) return;

    const observation: RhffObservation = {
      id: createId("observation"),
      indicatorId: activeIndicator.id,
      waveId: activeWave.id,
      signal: draft.signal,
      value: draft.value.trim(),
      source: draft.source,
      sourceReference: draft.sourceReference.trim(),
      interpretation: draft.interpretation.trim(),
      recordedOn: new Date().toISOString().slice(0, 10),
    };

    setObservations((current) => [
      ...current.filter(
        (item) =>
          !(
            item.indicatorId === activeIndicator.id &&
            item.waveId === activeWave.id
          ),
      ),
      observation,
    ]);
    setDraft({
      signal: "unknown",
      value: "",
      source: "lived-experience",
      sourceReference: "",
      interpretation: "",
    });
    setStatusMessage(
      "Evidence note recorded for this indicator and measurement wave.",
    );
  };

  const editObservation = (observation: RhffObservation) => {
    if (!selectedIndicatorIds.includes(observation.indicatorId)) {
      setSelectedIndicatorIds((current) => [...current, observation.indicatorId]);
    }
    setActiveIndicatorId(observation.indicatorId);
    setDraft({
      signal: observation.signal,
      value: observation.value,
      source: observation.source,
      sourceReference: observation.sourceReference,
      interpretation: observation.interpretation,
    });
    setActiveTab("observations");
  };

  const removeObservation = (observationId: string) => {
    setObservations((current) =>
      current.filter((item) => item.id !== observationId),
    );
    setStatusMessage("Evidence note removed from this working session.");
  };

  const exportWorkingFile = () => {
    const file = createRhffExport({
      adaptation,
      readiness,
      selectedIndicatorIds,
      waves,
      observations,
    });
    const blob = new Blob([JSON.stringify(file, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rhff-v0.2-working-file-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage("A versioned RHFF v0.2 JSON working file was prepared on this device.");
  };

  const importWorkingFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!validateRhffExport(parsed)) {
        throw new Error("This is not a compatible RHFF v0.2 measurement export.");
      }

      setAdaptation(parsed.adaptation);
      setReadiness(parsed.readiness);
      setSelectedIndicatorIds(parsed.selectedIndicatorIds);
      setWaves(parsed.waves);
      setObservations(parsed.observations);
      setActiveWaveId(parsed.waves[0]?.id ?? "");
      setComparisonWaveId(parsed.waves[0]?.id ?? "");
      setActiveIndicatorId(parsed.selectedIndicatorIds[0] ?? "");
      setStatusMessage("The RHFF v0.2 working file was imported into this browser session.");
    } catch (error) {
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "The selected file could not be imported.",
      );
    } finally {
      input.value = "";
    }
  };

  const evidenceCount = activeWaveObservations.length;

  return (
    <div className="rhff-engine">
      <div className="rhff-engine__top">
        <div className="rhff-engine__identity">
          <span className="rhff-engine__mark"><Activity size={19} /></span>
          <div>
            <span className="rhff-kicker">RHFF · MEASUREMENT WORKSPACE</span>
            <strong>Version 0.2 · Research prototype</strong>
          </div>
        </div>

        <div className="rhff-engine__actions">
          <button
            type="button"
            className="rhff-button rhff-button--quiet"
            onClick={() => fileInputRef.current?.click()}
          >
            <ArrowUpFromLine size={15} /> Import
          </button>
          <input
            ref={fileInputRef}
            className="rhff-visually-hidden"
            type="file"
            accept="application/json,.json"
            aria-label="Import RHFF v0.2 working file"
            onChange={importWorkingFile}
          />
          <button
            type="button"
            className="rhff-button rhff-button--primary"
            onClick={exportWorkingFile}
          >
            <ArrowDownToLine size={15} /> Export working file
          </button>
        </div>
      </div>

      <div className="rhff-engine__notice" role="note">
        <ShieldCheck size={18} />
        <p>
          <strong>A learning tool, not a household score.</strong> The catalogue has
          six measurement domains (M1–M6), a cross-domain context layer (X) and a
          measurement-process layer (Q). Research domains D1–D8 are a separate
          crosswalk. This prototype holds information only in the current browser
          session until you export it. Do not enter names, identity numbers, exact
          addresses, precise coordinates or sensitive personal disclosures.
        </p>
      </div>

      <div className="rhff-engine__workspace">
        <nav className="rhff-tabs" aria-label="Measurement workspace sections">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              className={activeTab === tab.id ? "is-active" : ""}
              aria-current={activeTab === tab.id ? "page" : undefined}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {statusMessage && (
          <div className="rhff-status-message" role="status">
            <Check size={15} /> {statusMessage}
            <button
              type="button"
              aria-label="Dismiss message"
              onClick={() => setStatusMessage("")}
            >
              <X size={14} />
            </button>
          </div>
        )}

        {activeTab === "overview" && (
          <div className="rhff-panel">
            <div className="rhff-panel__heading">
              <div>
                <span className="rhff-kicker">01 / SIX MEASUREMENT DOMAINS + CONTEXT + QUALITY</span>
                <h3>What does the current evidence say?</h3>
                <p>
                  Counts describe records in the selected wave, not the quality or
                  worth of a household. The X and Q layers are not household outcome
                  domains.
                </p>
              </div>
              <label className="rhff-inline-field" htmlFor="dashboard-wave">
                <span>Measurement wave</span>
                <select
                  id="dashboard-wave"
                  value={activeWaveId}
                  onChange={(event) => setActiveWaveId(event.target.value)}
                >
                  {waves.map((wave) => (
                    <option value={wave.id} key={wave.id}>{wave.label}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rhff-metric-strip">
              <div><strong>{selectedIndicatorIds.length}</strong><span>Indicators in this module</span></div>
              <div><strong>{evidenceCount}</strong><span>Records in this wave</span></div>
              <div><strong>{waves.length}</strong><span>Measurement waves</span></div>
              <div><strong>{rhffMeasurementDomains.length}</strong><span>Measurement domains</span></div>
            </div>

            <div className="rhff-domain-grid">
              {dashboardGroups.map(({ group, summary, selected }) => (
                <article
                  className={group.kind === "cross-cutting" ? "rhff-domain-card is-crosscutting" : "rhff-domain-card"}
                  key={group.id}
                >
                  <div className="rhff-domain-card__top">
                    <span>{group.id}</span>
                    <span className="rhff-domain-tag">
                      {group.id === "X"
                        ? "Cross-domain context"
                        : group.id === "Q"
                          ? "Measurement process"
                          : "Measurement domain"}
                    </span>
                  </div>
                  <h4>{group.shortTitle}</h4>
                  <p>{group.description}</p>
                  <div className="rhff-domain-card__numbers">
                    <strong>{summary.recorded}</strong>
                    <span>of {selected} selected indicators observed</span>
                  </div>
                  <div className="rhff-domain-card__signals" aria-label="Evidence reading counts">
                    <span className="is-supportive">{summary.supportive} supportive</span>
                    <span className="is-mixed">{summary.mixed} mixed</span>
                    <span className="is-constraint">{summary.constraints} constraints</span>
                    <span className="is-unknown">{summary.unknown} unknown</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setGroupFilter(group.id);
                      setActiveTab("catalogue");
                    }}
                  >
                    Explore indicators <ChevronRight size={14} />
                  </button>
                </article>
              ))}
            </div>

            <div className="rhff-observation-list">
              <div className="rhff-subheading">
                <div>
                  <span className="rhff-kicker">RECENT RECORDS</span>
                  <h4>Evidence in this wave</h4>
                </div>
                <button type="button" onClick={() => setActiveTab("observations")}>
                  Open evidence register <ChevronRight size={14} />
                </button>
              </div>
              {activeWaveObservations.length === 0 ? (
                <p className="rhff-empty-note">
                  No observations in this wave yet. Select a focused set of indicators
                  before recording evidence.
                </p>
              ) : (
                activeWaveObservations.slice(-4).reverse().map((observation) => {
                  const indicator = rhffIndicators.find(
                    (item) => item.id === observation.indicatorId,
                  );
                  return (
                    <article className="rhff-observation-row" key={observation.id}>
                      <div>
                        <strong>{indicator?.name ?? observation.indicatorId}</strong>
                        <span>
                          {indicator?.measurementDomainId} · Research link {indicator?.researchDomainId}
                        </span>
                      </div>
                      <span className={`rhff-signal-pill is-${observation.signal}`}>
                        {signalLabel(observation.signal)}
                      </span>
                    </article>
                  );
                })
              )}
            </div>

            {selectedIndicatorIds.length === 0 && (
              <div className="rhff-empty-state">
                <span><ClipboardList size={22} /></span>
                <h4>Begin with a question, not a score.</h4>
                <p>
                  Select a small set of indicators relevant to a real learning question,
                  then record what is known and what remains uncertain.
                </p>
                <button
                  type="button"
                  className="rhff-button rhff-button--primary"
                  onClick={() => setActiveTab("catalogue")}
                >
                  Browse candidate indicators <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "catalogue" && (
          <div className="rhff-panel">
            <div className="rhff-panel__heading">
              <div>
                <span className="rhff-kicker">02 / BUILD A CONTEXTUAL MODULE</span>
                <h3>Select only what answers the question.</h3>
                <p>
                  The live catalogue contains 64 unvalidated candidates: 51 household-condition
                  measures, 5 cross-domain context indicators and 8 measurement-process indicators.
                </p>
              </div>
              <div className="rhff-catalogue-count">
                <strong>{selectedIndicatorIds.length}</strong>
                <span>selected for this module</span>
              </div>
            </div>

            <div className="rhff-catalogue-controls">
              <label className="rhff-search" htmlFor="rhff-indicator-search">
                <Search size={16} />
                <input
                  id="rhff-indicator-search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search indicators, constructs or domains"
                />
              </label>
              <label className="rhff-inline-field" htmlFor="rhff-group-filter">
                <span>Measurement group</span>
                <select
                  id="rhff-group-filter"
                  value={groupFilter}
                  onChange={(event) => setGroupFilter(event.target.value as RhffIndicatorGroupId | "all")}
                >
                  <option value="all">All groups</option>
                  {rhffIndicatorGroups.map((group) => (
                    <option value={group.id} key={group.id}>
                      {group.id} · {group.shortTitle}
                    </option>
                  ))}
                </select>
              </label>
              <label className="rhff-inline-field" htmlFor="rhff-research-filter">
                <span>Research-domain crosswalk</span>
                <select
                  id="rhff-research-filter"
                  value={researchDomainFilter}
                  onChange={(event) => setResearchDomainFilter(event.target.value)}
                >
                  <option value="all">All research domains</option>
                  {researchDomainOptions.map(([id, title]) => (
                    <option value={id} key={id}>{id} · {title}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rhff-indicator-list" aria-live="polite">
              {filteredIndicators.length === 0 ? (
                <div className="rhff-empty-note">
                  No indicators match those filters. Try another term or domain.
                </div>
              ) : (
                filteredIndicators.map((indicator) => {
                  const selected = selectedIndicatorIds.includes(indicator.id);
                  return (
                    <article
                      className={selected ? "rhff-indicator is-selected" : "rhff-indicator"}
                      key={indicator.id}
                    >
                      <div className="rhff-indicator__main">
                        <div className="rhff-indicator__meta">
                          <span>{indicator.id}</span>
                          <span>{indicator.measurementDomainId} · {indicator.measurementDomainName}</span>
                          <span className="rhff-candidate-tag">
                            {getIndicatorRoleLabel(indicator.role)}
                          </span>
                          <span className="rhff-candidate-tag">
                            Research link {indicator.researchDomainId}
                          </span>
                        </div>
                        <h4>{indicator.name}</h4>
                        <p>{indicator.definition}</p>
                        <details>
                          <summary>Measurement notes</summary>
                          <dl>
                            <div><dt>Construct</dt><dd>{indicator.construct}</dd></div>
                            <div><dt>Unit of analysis</dt><dd>{indicator.primaryUnit}</dd></div>
                            <div><dt>Unit of measure</dt><dd>{indicator.unit}</dd></div>
                            <div><dt>Reference period</dt><dd>{indicator.referencePeriod}</dd></div>
                            <div><dt>Suggested method</dt><dd>{indicator.method}</dd></div>
                            <div><dt>Privacy risk</dt><dd>{indicator.privacyRisk}</dd></div>
                            <div><dt>Disaggregation</dt><dd>{indicator.disaggregationPriority}</dd></div>
                            <div><dt>Aggregation status</dt><dd>{indicator.aggregationStatus.replaceAll("_", " ")}</dd></div>
                            <div><dt>Interpretation</dt><dd>{indicator.interpretationNotes}</dd></div>
                          </dl>
                        </details>
                      </div>
                      <div className="rhff-indicator__actions">
                        <button
                          type="button"
                          className="rhff-button rhff-button--quiet"
                          onClick={() => selectForObservation(indicator.id)}
                        >
                          Record evidence
                        </button>
                        <button
                          type="button"
                          className={selected ? "rhff-icon-button is-selected" : "rhff-icon-button"}
                          onClick={() => toggleIndicator(indicator.id)}
                          aria-label={
                            selected
                              ? `Remove ${indicator.name} from module`
                              : `Add ${indicator.name} to module`
                          }
                        >
                          {selected ? <Check size={16} /> : <Plus size={16} />}
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
            <p className="rhff-footnote">
              <Info size={14} />
              Indicator inclusion does not establish validity, comparability, a threshold or a right to collect data.
            </p>
          </div>
        )}

        {activeTab === "observations" && (
          <div className="rhff-panel">
            <div className="rhff-panel__heading">
              <div>
                <span className="rhff-kicker">03 / EVIDENCE REGISTER</span>
                <h3>Record what is known—and how.</h3>
                <p>
                  This is a working evidence register, not a respondent-level survey.
                  It holds one current note per selected indicator and measurement wave.
                  Retain participant meaning, uncertainty and disagreement.
                </p>
              </div>
              <label className="rhff-inline-field" htmlFor="observation-wave">
                <span>Record into wave</span>
                <select
                  id="observation-wave"
                  value={activeWaveId}
                  onChange={(event) => setActiveWaveId(event.target.value)}
                >
                  {waves.map((wave) => (
                    <option key={wave.id} value={wave.id}>{wave.label}</option>
                  ))}
                </select>
              </label>
            </div>

            {selectedIndicators.length === 0 ? (
              <div className="rhff-empty-state">
                <span><BookOpen size={22} /></span>
                <h4>No indicators selected yet.</h4>
                <p>Choose a small, relevant module from the catalogue before recording evidence.</p>
                <button
                  type="button"
                  className="rhff-button rhff-button--primary"
                  onClick={() => setActiveTab("catalogue")}
                >
                  Select indicators <ChevronRight size={15} />
                </button>
              </div>
            ) : (
              <div className="rhff-evidence-layout">
                <form
                  className="rhff-form"
                  onSubmit={saveObservation}
                >
                  <h4><FilePlus2 size={17} /> Add or update an observation</h4>
                  <Field label="Indicator" htmlFor="observation-indicator">
                    <select
                      id="observation-indicator"
                      value={activeIndicatorId}
                      onChange={(event) => setActiveIndicatorId(event.target.value)}
                      required
                    >
                      {selectedIndicators.map((indicator) => (
                        <option value={indicator.id} key={indicator.id}>
                          {indicator.id} · {indicator.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  {activeIndicator && (
                    <div className="rhff-selected-indicator">
                      <strong>{activeIndicator.name}</strong>
                      <p>
                        {activeIndicator.measurementDomainId} · {activeIndicator.primaryUnit} · {activeIndicator.referencePeriod}
                      </p>
                      <small>{activeIndicator.validationStatus.replaceAll("_", " ")}</small>
                    </div>
                  )}
                  <Field
                    label="Observed value or participant account"
                    htmlFor="observation-value"
                    hint="Use a figure, range or short description. Do not enter names or exact locations."
                  >
                    <textarea
                      id="observation-value"
                      rows={3}
                      value={draft.value}
                      onChange={(event) => setDraft((current) => ({ ...current, value: event.target.value }))}
                      placeholder="e.g. Main source available on 5 of the last 7 days; access varied by season."
                      required
                    />
                  </Field>
                  <Field label="Current evidence reading" htmlFor="observation-signal">
                    <select
                      id="observation-signal"
                      value={draft.signal}
                      onChange={(event) => setDraft((current) => ({ ...current, signal: event.target.value as RhffSignal }))}
                    >
                      {signalOptions.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Evidence source" htmlFor="observation-source">
                    <select
                      id="observation-source"
                      value={draft.source}
                      onChange={(event) => setDraft((current) => ({ ...current, source: event.target.value as RhffEvidenceSource }))}
                    >
                      {sourceOptions.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </Field>
                  <Field
                    label="Source reference (optional)"
                    htmlFor="observation-reference"
                    hint="Use a public report title, non-identifying record code or source description."
                  >
                    <input
                      id="observation-reference"
                      value={draft.sourceReference}
                      onChange={(event) => setDraft((current) => ({ ...current, sourceReference: event.target.value }))}
                      placeholder="e.g. County service report, Q3 2026"
                    />
                  </Field>
                  <Field
                    label="Participant interpretation, limitations or dissent (optional)"
                    htmlFor="observation-interpretation"
                  >
                    <textarea
                      id="observation-interpretation"
                      rows={3}
                      value={draft.interpretation}
                      onChange={(event) => setDraft((current) => ({ ...current, interpretation: event.target.value }))}
                      placeholder="What does this mean in context? What is not captured? Where do perspectives differ?"
                    />
                  </Field>
                  <button
                    className="rhff-button rhff-button--primary rhff-button--wide"
                    type="submit"
                    disabled={!activeIndicator || !draft.value.trim()}
                  >
                    <Check size={15} /> Record observation in {activeWave?.label ?? "selected wave"}
                  </button>
                </form>

                <div className="rhff-observation-list rhff-observation-list--register">
                  <div className="rhff-subheading">
                    <div>
                      <span className="rhff-kicker">CURRENT WAVE</span>
                      <h4>{activeWave?.label ?? "No wave selected"}</h4>
                    </div>
                    <span className="rhff-record-count">{activeWaveObservations.length} records</span>
                  </div>
                  {activeWaveObservations.length === 0 ? (
                    <p className="rhff-empty-note">No evidence has been recorded in this wave.</p>
                  ) : (
                    activeWaveObservations.map((observation) => {
                      const indicator = rhffIndicators.find(
                        (item) => item.id === observation.indicatorId,
                      );
                      return (
                        <article className="rhff-observation-record" key={observation.id}>
                          <div className="rhff-observation-record__top">
                            <span>{indicator?.id}</span>
                            <span className={`rhff-signal-pill is-${observation.signal}`}>
                              {signalLabel(observation.signal)}
                            </span>
                          </div>
                          <h5>{indicator?.name}</h5>
                          <p>{observation.value}</p>
                          <small>{sourceLabel(observation.source)} · {observation.recordedOn}</small>
                          {observation.sourceReference && <small>Source: {observation.sourceReference}</small>}
                          {observation.interpretation && <blockquote>{observation.interpretation}</blockquote>}
                          <div className="rhff-observation-record__actions">
                            <button type="button" onClick={() => editObservation(observation)}>Edit record</button>
                            <button
                              type="button"
                              onClick={() => removeObservation(observation.id)}
                              aria-label={`Remove observation for ${indicator?.name ?? "indicator"}`}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "waves" && (
          <div className="rhff-panel">
            <div className="rhff-panel__heading">
              <div>
                <span className="rhff-kicker">04 / LONGITUDINAL LEARNING</span>
                <h3>Compare the same questions over time.</h3>
                <p>
                  Comparisons are descriptive. Consider season, sample composition,
                  instrument version and context changes before interpreting differences.
                </p>
              </div>
              <span className="rhff-wave-count"><CalendarDays size={17} /> {waves.length} waves</span>
            </div>

            <form className="rhff-wave-form" onSubmit={addWave}>
              <Field
                label="New wave name"
                htmlFor="new-wave-name"
                hint="Examples: Dry season follow-up, six-month review, post-intervention learning."
              >
                <input
                  id="new-wave-name"
                  value={waveDraft}
                  onChange={(event) => setWaveDraft(event.target.value)}
                  placeholder="e.g. Three-month follow-up"
                />
              </Field>
              <button type="submit" className="rhff-button rhff-button--primary">
                <Plus size={15} /> Create wave
              </button>
            </form>

            <div className="rhff-wave-list">
              {waves.map((wave, index) => (
                <button
                  type="button"
                  className={activeWaveId === wave.id ? "rhff-wave is-active" : "rhff-wave"}
                  key={wave.id}
                  onClick={() => setActiveWaveId(wave.id)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{wave.label}</strong>
                  <small>{wave.date || "Date not set"}</small>
                  <em>{observations.filter((item) => item.waveId === wave.id).length} records</em>
                  {activeWaveId === wave.id && <Check size={16} />}
                </button>
              ))}
            </div>

            <div className="rhff-comparison">
              <div className="rhff-subheading">
                <div>
                  <span className="rhff-kicker">SIDE-BY-SIDE VIEW</span>
                  <h4>What changed in the records?</h4>
                </div>
                <label className="rhff-inline-field" htmlFor="comparison-wave">
                  <span>Compare against</span>
                  <select
                    id="comparison-wave"
                    value={comparisonWaveId}
                    onChange={(event) => setComparisonWaveId(event.target.value)}
                    disabled={waves.length < 2}
                  >
                    <option value="">Select a wave</option>
                    {waves
                      .filter((wave) => wave.id !== activeWaveId)
                      .map((wave) => (
                        <option key={wave.id} value={wave.id}>{wave.label}</option>
                      ))}
                  </select>
                </label>
              </div>

              {!comparisonWave ? (
                <p className="rhff-empty-note">
                  Create at least two waves and choose a comparison to see indicator-level records side by side.
                </p>
              ) : comparisonIds.length === 0 ? (
                <p className="rhff-empty-note">
                  No selected indicators have records in either of these waves yet.
                </p>
              ) : (
                <div className="rhff-comparison-table-wrap">
                  <table className="rhff-comparison-table">
                    <thead>
                      <tr>
                        <th>Indicator</th>
                        <th>{comparisonWave.label}</th>
                        <th>{activeWave?.label ?? "Current wave"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonIds.map((indicatorId) => {
                        const indicator = rhffIndicators.find((item) => item.id === indicatorId);
                        const older = comparisonObservations.find((item) => item.indicatorId === indicatorId);
                        const newer = activeWaveObservations.find((item) => item.indicatorId === indicatorId);
                        return (
                          <tr key={indicatorId}>
                            <th scope="row">
                              {indicator?.name ?? indicatorId}
                              <small>{indicatorId}</small>
                            </th>
                            <td>
                              {older ? (
                                <>
                                  <span className={`rhff-signal-pill is-${older.signal}`}>{signalLabel(older.signal)}</span>
                                  <p>{older.value}</p>
                                </>
                              ) : "No record"}
                            </td>
                            <td>
                              {newer ? (
                                <>
                                  <span className={`rhff-signal-pill is-${newer.signal}`}>{signalLabel(newer.signal)}</span>
                                  <p>{newer.value}</p>
                                </>
                              ) : "No record"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "adaptation" && (
          <div className="rhff-panel">
            <div className="rhff-panel__heading">
              <div>
                <span className="rhff-kicker">05 / LOCAL CONTEXT & RESEARCH READINESS</span>
                <h3>Adapt the framework before measuring.</h3>
                <p>
                  Context shapes what an indicator means, who can answer and which
                  comparisons are defensible. Use broad, non-identifying place descriptions only.
                </p>
              </div>
              <span className="rhff-adaptation-mark"><ShieldCheck size={19} /> Context record</span>
            </div>

            <div className="rhff-adaptation-grid">
              <div className="rhff-form">
                <h4><BookOpen size={17} /> Adaptation profile</h4>
                <div className="rhff-two-column">
                  <Field label="Country" htmlFor="adapt-country">
                    <input
                      id="adapt-country"
                      value={adaptation.country}
                      onChange={(event) => updateAdaptation("country", event.target.value)}
                      placeholder="e.g. Kenya"
                    />
                  </Field>
                  <Field
                    label="Region / county (broad)"
                    htmlFor="adapt-region"
                    hint="Do not enter a household address or precise location."
                  >
                    <input
                      id="adapt-region"
                      value={adaptation.region}
                      onChange={(event) => updateAdaptation("region", event.target.value)}
                      placeholder="e.g. Nakuru County"
                    />
                  </Field>
                </div>
                <div className="rhff-two-column">
                  <Field label="Settlement context" htmlFor="adapt-settlement">
                    <select
                      id="adapt-settlement"
                      value={adaptation.settlement}
                      onChange={(event) =>
                        updateAdaptation("settlement", event.target.value as RhffAdaptationProfile["settlement"])
                      }
                    >
                      <option value="rural">Rural</option>
                      <option value="peri-urban">Peri-urban</option>
                      <option value="urban">Urban</option>
                      <option value="mobile">Mobile / pastoral / displaced</option>
                      <option value="mixed">Mixed settings</option>
                      <option value="other">Other agreed setting</option>
                    </select>
                  </Field>
                  <Field label="Working language(s)" htmlFor="adapt-language">
                    <input
                      id="adapt-language"
                      value={adaptation.language}
                      onChange={(event) => updateAdaptation("language", event.target.value)}
                      placeholder="e.g. Kiswahili, English"
                    />
                  </Field>
                </div>
                <Field label="Research or learning purpose" htmlFor="adapt-purpose">
                  <textarea
                    id="adapt-purpose"
                    rows={3}
                    value={adaptation.purpose}
                    onChange={(event) => updateAdaptation("purpose", event.target.value)}
                    placeholder="What question or decision is this module intended to inform?"
                  />
                </Field>
                <Field label="Reference period / seasonal context" htmlFor="adapt-period">
                  <input
                    id="adapt-period"
                    value={adaptation.referencePeriod}
                    onChange={(event) => updateAdaptation("referencePeriod", event.target.value)}
                  />
                </Field>
              </div>

              <div className="rhff-readiness">
                <h4><ShieldCheck size={17} /> Adaptation and approval checks</h4>
                <p>
                  These are self-recorded project checks, not verified approvals or a substitute for independent review.
                </p>
                {readinessItems.map((item) => (
                  <label className="rhff-readiness-item" key={item.key}>
                    <input
                      type="checkbox"
                      checked={readiness[item.key]}
                      onChange={(event) =>
                        setReadiness((current) => ({
                          ...current,
                          [item.key]: event.target.checked,
                        }))
                      }
                    />
                    <span>
                      <strong>{item.label}</strong>
                      <small>{item.detail}</small>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rhff-adaptation-footer">
              <Info size={16} />
              <p>
                A checked box is the project team's own record. It does not certify
                that an instrument is validated, that an ethics committee has approved
                a study or that legal requirements have been met. Confirm actual
                approvals and their scope before any recruitment or data collection.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="rhff-engine__footer">
        <span>
          RHP / RHFF · {rhffIndicators.length} candidate indicators · Framework v0.2
        </span>
        <span>Local browser session only · No account or server submission</span>
      </div>
    </div>
  );
}
