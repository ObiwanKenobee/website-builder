import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  Boxes,
  Check,
  FileText,
  HandHeart,
  HeartHandshake,
  House,
  Laptop,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sprout,
  Target,
  Trash2,
  UsersRound,
  Droplets,
  type LucideIcon,
} from "lucide-react";

import {
  reflectionDomains,
  type ReflectionDomainId,
} from "@/lib/household-reflection";
import {
  createEmptyWorkspace,
  createPriorityFromSource,
  isAlreadyPrioritized,
  summarizeWorkspace,
  type AspirationEntry,
  type AspirationHorizon,
  type EvidenceEntry,
  type EvidenceKind,
  type NeedEntry,
  type NeedUrgency,
  type PriorityEntry,
  type PriorityStage,
  type PrioritySteward,
  type ResourceCondition,
  type ResourceEntry,
} from "@/lib/household-workspace";

type WorkspaceTab = "overview" | "resources" | "needs" | "aspirations" | "evidence" | "priorities";

const areaIcons: Record<ReflectionDomainId, LucideIcon> = {
  material: Droplets,
  care: HandHeart,
  relationships: HeartHandshake,
  resilience: Sprout,
  collective: UsersRound,
  digital: Laptop,
};

const tabs: { id: WorkspaceTab; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: House },
  { id: "resources", label: "Resources", icon: Boxes },
  { id: "needs", label: "Needs", icon: HandHeart },
  { id: "aspirations", label: "Aspirations", icon: Sprout },
  { id: "evidence", label: "Evidence", icon: FileText },
  { id: "priorities", label: "Priorities", icon: Target },
];

const resourceConditions: { value: ResourceCondition; label: string }[] = [
  { value: "reliable", label: "Reliable" },
  { value: "variable", label: "Variable" },
  { value: "constrained", label: "Constrained" },
];

const needUrgencies: { value: NeedUrgency; label: string }[] = [
  { value: "immediate", label: "Immediate" },
  { value: "near-term", label: "Near-term" },
  { value: "long-term", label: "Longer-term" },
];

const aspirationHorizons: { value: AspirationHorizon; label: string }[] = [
  { value: "near-term", label: "Next 3 months" },
  { value: "within-year", label: "Within a year" },
  { value: "longer-term", label: "Longer-term" },
];

const evidenceKinds: { value: EvidenceKind; label: string }[] = [
  { value: "lived-experience", label: "Lived experience" },
  { value: "community-record", label: "Community record" },
  { value: "service-data", label: "Service or administrative data" },
  { value: "public-research", label: "Public research or statistics" },
  { value: "other", label: "Other source" },
];

const stewardOptions: { value: PrioritySteward; label: string }[] = [
  { value: "household", label: "Household-led" },
  { value: "community", label: "Community-led" },
  { value: "institution", label: "Institution-led" },
  { value: "shared", label: "Shared responsibility" },
];

const stageOptions: { value: PriorityStage; label: string }[] = [
  { value: "proposed", label: "Proposed" },
  { value: "underway", label: "Underway" },
  { value: "learning", label: "Learning / review" },
  { value: "completed", label: "Completed" },
];

const makeId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function AreaSelect({
  value,
  onChange,
  id,
}: {
  value: ReflectionDomainId;
  onChange: (value: ReflectionDomainId) => void;
  id: string;
}) {
  return (
    <select id={id} value={value} onChange={(event) => onChange(event.target.value as ReflectionDomainId)}>
      {reflectionDomains.map((domain) => (
        <option key={domain.id} value={domain.id}>{domain.title}</option>
      ))}
    </select>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="workspace-empty">
      <span className="workspace-empty__icon"><Sprout size={20} /></span>
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label className="workspace-field" htmlFor={htmlFor}>
      <span>{label}</span>
      {children}
    </label>
  );
}

export function HouseholdWorkspace() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [workspace, setWorkspace] = useState(createEmptyWorkspace);

  const [resourceDraft, setResourceDraft] = useState({
    title: "",
    area: "material" as ReflectionDomainId,
    condition: "reliable" as ResourceCondition,
    details: "",
  });
  const [needDraft, setNeedDraft] = useState({
    title: "",
    area: "material" as ReflectionDomainId,
    urgency: "near-term" as NeedUrgency,
    details: "",
  });
  const [aspirationDraft, setAspirationDraft] = useState({
    title: "",
    area: "resilience" as ReflectionDomainId,
    horizon: "within-year" as AspirationHorizon,
    details: "",
  });
  const [evidenceDraft, setEvidenceDraft] = useState({
    source: "",
    kind: "lived-experience" as EvidenceKind,
    area: "material" as ReflectionDomainId,
    finding: "",
    limitation: "",
  });
  const [confirmClear, setConfirmClear] = useState(false);

  const summary = useMemo(() => summarizeWorkspace(workspace), [workspace]);

  const addResource = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = resourceDraft.title.trim();
    if (!title) return;
    const entry: ResourceEntry = { id: makeId("resource"), ...resourceDraft, title };
    setWorkspace((current) => ({ ...current, resources: [entry, ...current.resources] }));
    setResourceDraft((current) => ({ ...current, title: "", details: "" }));
  };

  const addNeed = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = needDraft.title.trim();
    if (!title) return;
    const entry: NeedEntry = { id: makeId("need"), ...needDraft, title };
    setWorkspace((current) => ({ ...current, needs: [entry, ...current.needs] }));
    setNeedDraft((current) => ({ ...current, title: "", details: "" }));
  };

  const addAspiration = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = aspirationDraft.title.trim();
    if (!title) return;
    const entry: AspirationEntry = { id: makeId("aspiration"), ...aspirationDraft, title };
    setWorkspace((current) => ({ ...current, aspirations: [entry, ...current.aspirations] }));
    setAspirationDraft((current) => ({ ...current, title: "", details: "" }));
  };

  const addEvidence = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const source = evidenceDraft.source.trim();
    if (!source) return;
    const entry: EvidenceEntry = {
      id: makeId("evidence"),
      ...evidenceDraft,
      source,
      finding: evidenceDraft.finding.trim(),
      limitation: evidenceDraft.limitation.trim(),
    };
    setWorkspace((current) => ({ ...current, evidence: [entry, ...current.evidence] }));
    setEvidenceDraft((current) => ({ ...current, source: "", finding: "", limitation: "" }));
  };

  const addPriority = (source: NeedEntry | AspirationEntry, sourceType: "need" | "aspiration") => {
    if (isAlreadyPrioritized(workspace.priorities, source.id)) {
      setActiveTab("priorities");
      return;
    }
    const priority = createPriorityFromSource(source, sourceType);
    setWorkspace((current) => ({ ...current, priorities: [priority, ...current.priorities] }));
    setActiveTab("priorities");
  };

  const updatePriority = (id: string, changes: Partial<PriorityEntry>) => {
    setWorkspace((current) => ({
      ...current,
      priorities: current.priorities.map((priority) =>
        priority.id === id ? { ...priority, ...changes } : priority,
      ),
    }));
  };

  const togglePriorityEvidence = (priorityId: string, evidenceId: string, checked: boolean) => {
    setWorkspace((current) => ({
      ...current,
      priorities: current.priorities.map((priority) => {
        if (priority.id !== priorityId) return priority;
        const evidenceIds = checked
          ? [...new Set([...priority.evidenceIds, evidenceId])]
          : priority.evidenceIds.filter((id) => id !== evidenceId);
        return { ...priority, evidenceIds };
      }),
    }));
  };

  const removeEntry = (collection: "resources" | "needs" | "aspirations" | "evidence", id: string) => {
    setWorkspace((current) => {
      if (collection === "resources") {
        return { ...current, resources: current.resources.filter((entry) => entry.id !== id) };
      }
      if (collection === "needs") {
        return {
          ...current,
          needs: current.needs.filter((entry) => entry.id !== id),
          priorities: current.priorities.filter((priority) => priority.sourceId !== id),
        };
      }
      if (collection === "aspirations") {
        return {
          ...current,
          aspirations: current.aspirations.filter((entry) => entry.id !== id),
          priorities: current.priorities.filter((priority) => priority.sourceId !== id),
        };
      }
      return {
        ...current,
        evidence: current.evidence.filter((entry) => entry.id !== id),
        priorities: current.priorities.map((priority) => ({
          ...priority,
          evidenceIds: priority.evidenceIds.filter((evidenceId) => evidenceId !== id),
        })),
      };
    });
  };

  const clearWorkspace = () => {
    setWorkspace(createEmptyWorkspace());
    setConfirmClear(false);
    setActiveTab("overview");
  };

  return (
    <section className="workspace-shell" aria-label="Household workspace prototype">
      <div className="workspace-topbar">
        <div className="workspace-topbar__identity">
          <span className="workspace-topbar__mark"><House size={18} /></span>
          <div>
            <span className="workspace-kicker">REGENERATIVE HOME PLATFORM / FIELD WORKSPACE</span>
            <strong>Household working session</strong>
          </div>
        </div>
        <div className="workspace-topbar__status">
          <span className="workspace-local-dot" />
          LOCAL SESSION
        </div>
      </div>

      <div className="workspace-header">
        <div>
          <span className="eyebrow eyebrow--dark">A SHARED MAP, NOT A SCORECARD</span>
          <h3>Household <em>workspace.</em></h3>
          <p>
            Bring resources, needs, aspirations and evidence into one working picture.
            Let the household define what matters and what should happen next.
          </p>
        </div>
        <div className="workspace-header__actions">
          <span><ShieldCheck size={14} /> No account or server connection</span>
          <button
            className="workspace-clear"
            type="button"
            onClick={() => setConfirmClear(true)}
            disabled={summary.total === 0}
          >
            <RotateCcw size={13} /> Clear session
          </button>
        </div>
      </div>

      {confirmClear && (
        <div className="workspace-confirm" role="alert">
          <span>Clear all information from this working session?</span>
          <div>
            <button type="button" onClick={() => setConfirmClear(false)}>Keep session</button>
            <button type="button" className="workspace-confirm__danger" onClick={clearWorkspace}>Clear all</button>
          </div>
        </div>
      )}

      <div className="workspace-metrics">
        <div><span>Resources & capabilities</span><strong>{summary.counts.resources}</strong></div>
        <div><span>Needs identified</span><strong>{summary.counts.needs}</strong></div>
        <div><span>Aspirations described</span><strong>{summary.counts.aspirations}</strong></div>
        <div><span>Evidence notes</span><strong>{summary.counts.evidence}</strong></div>
        <div><span>Working priorities</span><strong>{summary.counts.priorities}</strong></div>
      </div>

      <div className="workspace-tabs" role="group" aria-label="Workspace sections">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              type="button"
              key={tab.id}
              className={activeTab === tab.id ? "is-active" : ""}
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={15} />
              {tab.label}
              {tab.id !== "overview" && (
                <span>{summary.counts[tab.id]}</span>
              )}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && (
        <div className="workspace-overview">
          <div className="workspace-overview__main">
            <div className="workspace-overview__heading">
              <div>
                <span className="workspace-kicker">THE WORKING PICTURE</span>
                <h4>Start with what is already here.</h4>
              </div>
              <span className="workspace-overview__fraction">{summary.total} entries</span>
            </div>
            <p className="workspace-guidance">
              Begin with existing strengths as well as constraints. A resource may be a
              relationship, skill, community institution, piece of infrastructure or natural asset.
            </p>
            <div className="workspace-starter-grid">
              {[
                { id: "resources" as const, title: "Map resources", description: "What supports this household today?", icon: Boxes },
                { id: "needs" as const, title: "Describe needs", description: "What is missing, unreliable or difficult?", icon: HandHeart },
                { id: "aspirations" as const, title: "Name aspirations", description: "What future would people like to shape?", icon: Sprout },
                { id: "evidence" as const, title: "Attach evidence", description: "What do we know, and what remains uncertain?", icon: FileText },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button type="button" className="workspace-starter" key={item.id} onClick={() => setActiveTab(item.id)}>
                    <span><Icon size={18} /></span>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                    <ArrowUpRight size={14} className="workspace-starter__arrow" />
                  </button>
                );
              })}
            </div>
          </div>
          <aside className="workspace-overview__aside">
            <span className="workspace-aside-icon"><Target size={18} /></span>
            <span className="workspace-kicker">FROM UNDERSTANDING TO ACTION</span>
            <h4>Let priorities emerge from the evidence and the people affected.</h4>
            <ol>
              <li><span>01</span> Notice assets and constraints together.</li>
              <li><span>02</span> Describe the future people value.</li>
              <li><span>03</span> Record what supports each claim.</li>
              <li><span>04</span> Agree on a first step and who should steward it.</li>
            </ol>
          </aside>
        </div>
      )}

      {activeTab === "resources" && (
        <div className="workspace-panel">
          <div className="workspace-panel__intro">
            <div><span className="workspace-kicker">01 / EXISTING STRENGTHS</span><h4>Resources & capabilities</h4></div>
            <p>Record the assets and relationships that enable household life. Include community and ecological resources.</p>
          </div>
          <div className="workspace-panel__grid">
            <form className="workspace-form" onSubmit={addResource}>
              <h5><Plus size={16} /> Add a resource</h5>
              <Field label="Resource or capability" htmlFor="resource-title">
                <input id="resource-title" value={resourceDraft.title} onChange={(event) => setResourceDraft({ ...resourceDraft, title: event.target.value })} placeholder="e.g. Rainwater storage, repair skills" required />
              </Field>
              <div className="workspace-form__row">
                <Field label="Framework dimension" htmlFor="resource-area">
                  <AreaSelect id="resource-area" value={resourceDraft.area} onChange={(area) => setResourceDraft({ ...resourceDraft, area })} />
                </Field>
                <Field label="Current condition" htmlFor="resource-condition">
                  <select id="resource-condition" value={resourceDraft.condition} onChange={(event) => setResourceDraft({ ...resourceDraft, condition: event.target.value as ResourceCondition })}>
                    {resourceConditions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Context (optional)" htmlFor="resource-details">
                <textarea id="resource-details" rows={2} value={resourceDraft.details} onChange={(event) => setResourceDraft({ ...resourceDraft, details: event.target.value })} placeholder="What makes this resource useful or vulnerable?" />
              </Field>
              <button className="workspace-submit" type="submit">Add to the map <Plus size={15} /></button>
            </form>
            <div className="workspace-records">
              {workspace.resources.length === 0 ? (
                <EmptyState title="No resources mapped yet" description="Start with practical strengths, skills, relationships and natural assets." />
              ) : workspace.resources.map((resource) => {
                const domain = reflectionDomains.find((item) => item.id === resource.area)!;
                const Icon = areaIcons[resource.area];
                return (
                  <article className="workspace-record" key={resource.id}>
                    <span className="workspace-record__icon"><Icon size={17} /></span>
                    <div className="workspace-record__content">
                      <strong>{resource.title}</strong>
                      <span>{domain.title} · {resourceConditions.find((item) => item.value === resource.condition)?.label}</span>
                      {resource.details && <p>{resource.details}</p>}
                    </div>
                    <button type="button" aria-label={`Remove ${resource.title}`} onClick={() => removeEntry("resources", resource.id)}><Trash2 size={14} /></button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "needs" && (
        <div className="workspace-panel">
          <div className="workspace-panel__intro">
            <div><span className="workspace-kicker">02 / PRESSURES & GAPS</span><h4>Needs and constraints</h4></div>
            <p>Describe the issue in terms chosen by participants. Keep urgency distinct from the worth of a person or household.</p>
          </div>
          <div className="workspace-panel__grid">
            <form className="workspace-form" onSubmit={addNeed}>
              <h5><Plus size={16} /> Describe a need</h5>
              <Field label="Need or constraint" htmlFor="need-title">
                <input id="need-title" value={needDraft.title} onChange={(event) => setNeedDraft({ ...needDraft, title: event.target.value })} placeholder="e.g. Reliable access to safe water" required />
              </Field>
              <div className="workspace-form__row">
                <Field label="Framework dimension" htmlFor="need-area">
                  <AreaSelect id="need-area" value={needDraft.area} onChange={(area) => setNeedDraft({ ...needDraft, area })} />
                </Field>
                <Field label="Time sensitivity" htmlFor="need-urgency">
                  <select id="need-urgency" value={needDraft.urgency} onChange={(event) => setNeedDraft({ ...needDraft, urgency: event.target.value as NeedUrgency })}>
                    {needUrgencies.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Context (optional)" htmlFor="need-details">
                <textarea id="need-details" rows={2} value={needDraft.details} onChange={(event) => setNeedDraft({ ...needDraft, details: event.target.value })} placeholder="What is the impact, and what has already been tried?" />
              </Field>
              <button className="workspace-submit" type="submit">Add need <Plus size={15} /></button>
            </form>
            <div className="workspace-records">
              {workspace.needs.length === 0 ? (
                <EmptyState title="No needs recorded yet" description="Describe a constraint without reducing the household to its problems." />
              ) : workspace.needs.map((need) => {
                const domain = reflectionDomains.find((item) => item.id === need.area)!;
                const promoted = isAlreadyPrioritized(workspace.priorities, need.id);
                return (
                  <article className="workspace-record" key={need.id}>
                    <span className={`workspace-record__urgency is-${need.urgency}`}>{needUrgencies.find((item) => item.value === need.urgency)?.label}</span>
                    <div className="workspace-record__content">
                      <strong>{need.title}</strong>
                      <span>{domain.title}</span>
                      {need.details && <p>{need.details}</p>}
                      <button className="workspace-inline-action" type="button" disabled={promoted} onClick={() => addPriority(need, "need")}>
                        {promoted ? <><Check size={13} /> In priority plan</> : <><Target size={13} /> Consider as priority</>}
                      </button>
                    </div>
                    <button type="button" aria-label={`Remove ${need.title}`} onClick={() => removeEntry("needs", need.id)}><Trash2 size={14} /></button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "aspirations" && (
        <div className="workspace-panel">
          <div className="workspace-panel__intro">
            <div><span className="workspace-kicker">03 / DESIRED FUTURES</span><h4>Aspirations and direction</h4></div>
            <p>Make space for household-defined hopes, long-term capability and intergenerational goals—not only immediate deficits.</p>
          </div>
          <div className="workspace-panel__grid">
            <form className="workspace-form" onSubmit={addAspiration}>
              <h5><Plus size={16} /> Name an aspiration</h5>
              <Field label="What would a better future look like?" htmlFor="aspiration-title">
                <input id="aspiration-title" value={aspirationDraft.title} onChange={(event) => setAspirationDraft({ ...aspirationDraft, title: event.target.value })} placeholder="e.g. Build a resilient small enterprise" required />
              </Field>
              <div className="workspace-form__row">
                <Field label="Framework dimension" htmlFor="aspiration-area">
                  <AreaSelect id="aspiration-area" value={aspirationDraft.area} onChange={(area) => setAspirationDraft({ ...aspirationDraft, area })} />
                </Field>
                <Field label="Time horizon" htmlFor="aspiration-horizon">
                  <select id="aspiration-horizon" value={aspirationDraft.horizon} onChange={(event) => setAspirationDraft({ ...aspirationDraft, horizon: event.target.value as AspirationHorizon })}>
                    {aspirationHorizons.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Meaning or motivation (optional)" htmlFor="aspiration-details">
                <textarea id="aspiration-details" rows={2} value={aspirationDraft.details} onChange={(event) => setAspirationDraft({ ...aspirationDraft, details: event.target.value })} placeholder="Why is this important to the people involved?" />
              </Field>
              <button className="workspace-submit" type="submit">Add aspiration <Plus size={15} /></button>
            </form>
            <div className="workspace-records">
              {workspace.aspirations.length === 0 ? (
                <EmptyState title="No aspirations described yet" description="Begin with the future people want, not the future institutions assume." />
              ) : workspace.aspirations.map((aspiration) => {
                const domain = reflectionDomains.find((item) => item.id === aspiration.area)!;
                const promoted = isAlreadyPrioritized(workspace.priorities, aspiration.id);
                return (
                  <article className="workspace-record" key={aspiration.id}>
                    <span className="workspace-record__icon"><Sprout size={16} /></span>
                    <div className="workspace-record__content">
                      <strong>{aspiration.title}</strong>
                      <span>{domain.title} · {aspirationHorizons.find((item) => item.value === aspiration.horizon)?.label}</span>
                      {aspiration.details && <p>{aspiration.details}</p>}
                      <button className="workspace-inline-action" type="button" disabled={promoted} onClick={() => addPriority(aspiration, "aspiration")}>
                        {promoted ? <><Check size={13} /> In priority plan</> : <><Target size={13} /> Consider as priority</>}
                      </button>
                    </div>
                    <button type="button" aria-label={`Remove ${aspiration.title}`} onClick={() => removeEntry("aspirations", aspiration.id)}><Trash2 size={14} /></button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "evidence" && (
        <div className="workspace-panel">
          <div className="workspace-panel__intro">
            <div><span className="workspace-kicker">04 / WHAT SUPPORTS THE PICTURE?</span><h4>Evidence register</h4></div>
            <p>Record where a claim comes from, what it suggests and what it cannot tell us. Separate observation from interpretation.</p>
          </div>
          <div className="workspace-panel__grid">
            <form className="workspace-form" onSubmit={addEvidence}>
              <h5><Plus size={16} /> Add an evidence note</h5>
              <Field label="Source or reference" htmlFor="evidence-source">
                <input id="evidence-source" value={evidenceDraft.source} onChange={(event) => setEvidenceDraft({ ...evidenceDraft, source: event.target.value })} placeholder="e.g. County water service report, interview note" required />
              </Field>
              <div className="workspace-form__row">
                <Field label="Source type" htmlFor="evidence-kind">
                  <select id="evidence-kind" value={evidenceDraft.kind} onChange={(event) => setEvidenceDraft({ ...evidenceDraft, kind: event.target.value as EvidenceKind })}>
                    {evidenceKinds.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                </Field>
                <Field label="Framework dimension" htmlFor="evidence-area">
                  <AreaSelect id="evidence-area" value={evidenceDraft.area} onChange={(area) => setEvidenceDraft({ ...evidenceDraft, area })} />
                </Field>
              </div>
              <Field label="What does it support?" htmlFor="evidence-finding">
                <textarea id="evidence-finding" rows={2} value={evidenceDraft.finding} onChange={(event) => setEvidenceDraft({ ...evidenceDraft, finding: event.target.value })} placeholder="Summarise the relevant finding without overstating it." />
              </Field>
              <Field label="Limitations or uncertainty" htmlFor="evidence-limitation">
                <textarea id="evidence-limitation" rows={2} value={evidenceDraft.limitation} onChange={(event) => setEvidenceDraft({ ...evidenceDraft, limitation: event.target.value })} placeholder="What is missing, uncertain or not represented?" />
              </Field>
              <button className="workspace-submit" type="submit">Add evidence note <Plus size={15} /></button>
            </form>
            <div className="workspace-records">
              {workspace.evidence.length === 0 ? (
                <EmptyState title="No evidence linked yet" description="A source can be lived experience, a service record, public data or published research." />
              ) : workspace.evidence.map((entry) => {
                const domain = reflectionDomains.find((item) => item.id === entry.area)!;
                return (
                  <article className="workspace-evidence" key={entry.id}>
                    <div className="workspace-evidence__top">
                      <span><FileText size={15} /> {evidenceKinds.find((item) => item.value === entry.kind)?.label}</span>
                      <button type="button" aria-label={`Remove evidence note ${entry.source}`} onClick={() => removeEntry("evidence", entry.id)}><Trash2 size={14} /></button>
                    </div>
                    <strong>{entry.source}</strong>
                    <small>{domain.title}</small>
                    {entry.finding && <p><b>Supports:</b> {entry.finding}</p>}
                    {entry.limitation && <p><b>Uncertainty:</b> {entry.limitation}</p>}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "priorities" && (
        <div className="workspace-panel">
          <div className="workspace-panel__intro">
            <div><span className="workspace-kicker">05 / HOUSEHOLD-DEFINED ACTION</span><h4>Working priorities</h4></div>
            <p>Promote a need or aspiration into a proposed priority, then clarify why it matters, the first step and who should steward the work.</p>
          </div>
          {workspace.priorities.length === 0 ? (
            <EmptyState title="No priorities proposed yet" description="Visit Needs or Aspirations and choose “Consider as priority” to bring an item into this action plan." />
          ) : (
            <div className="workspace-priority-list">
              {workspace.priorities.map((priority, index) => {
                const domain = reflectionDomains.find((item) => item.id === priority.area)!;
                const fromLabel = priority.sourceType === "need" ? "Origin: identified need" : "Origin: household aspiration";
                return (
                  <article className="workspace-priority" key={priority.id}>
                    <div className="workspace-priority__top">
                      <span className="workspace-priority__number">{String(index + 1).padStart(2, "0")}</span>
                      <div><span>{fromLabel} · {domain.title}</span><h5>{priority.title}</h5></div>
                      <button type="button" aria-label={`Remove priority ${priority.title}`} onClick={() => setWorkspace((current) => ({ ...current, priorities: current.priorities.filter((item) => item.id !== priority.id) }))}><Trash2 size={14} /></button>
                    </div>
                    <div className="workspace-priority__fields">
                      <Field label="Why does this matter now?" htmlFor={`priority-rationale-${priority.id}`}>
                        <textarea id={`priority-rationale-${priority.id}`} rows={2} value={priority.rationale} onChange={(event) => updatePriority(priority.id, { rationale: event.target.value })} placeholder="What makes this meaningful to the people affected?" />
                      </Field>
                      <Field label="A realistic first step" htmlFor={`priority-step-${priority.id}`}>
                        <textarea id={`priority-step-${priority.id}`} rows={2} value={priority.firstStep} onChange={(event) => updatePriority(priority.id, { firstStep: event.target.value })} placeholder="What can be done next, by whom, with what resources?" />
                      </Field>
                      <Field label="Stewardship" htmlFor={`priority-steward-${priority.id}`}>
                        <select id={`priority-steward-${priority.id}`} value={priority.steward} onChange={(event) => updatePriority(priority.id, { steward: event.target.value as PrioritySteward })}>
                          {stewardOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                        </select>
                      </Field>
                      <Field label="Progress" htmlFor={`priority-stage-${priority.id}`}>
                        <select id={`priority-stage-${priority.id}`} value={priority.stage} onChange={(event) => updatePriority(priority.id, { stage: event.target.value as PriorityStage })}>
                          {stageOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                        </select>
                      </Field>
                    </div>
                    <div className="workspace-priority__evidence">
                      <span className="workspace-priority__evidence-heading">
                        <FileText size={14} /> Evidence linked to this priority
                      </span>
                      {workspace.evidence.filter((entry) => entry.area === priority.area).length === 0 ? (
                        <p>No evidence notes are mapped to this dimension yet. Add one in the Evidence section.</p>
                      ) : (
                        <div className="workspace-evidence-options">
                          {workspace.evidence
                            .filter((entry) => entry.area === priority.area)
                            .map((entry) => (
                              <label key={entry.id}>
                                <input
                                  type="checkbox"
                                  checked={priority.evidenceIds.includes(entry.id)}
                                  onChange={(event) =>
                                    togglePriorityEvidence(priority.id, entry.id, event.target.checked)
                                  }
                                />
                                <span>
                                  <strong>{entry.source}</strong>
                                  <small>{entry.finding || "No finding summary entered"}{entry.limitation ? ` · Limitation: ${entry.limitation}` : ""}</small>
                                </span>
                              </label>
                            ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="workspace-footer">
        <div><ShieldCheck size={15} /><span><strong>Privacy boundary:</strong> this working session exists only in this open page. Refreshing or leaving the page clears it.</span></div>
        <p>Do not enter names, precise addresses, identification numbers, financial account details or other sensitive personal information. There is no database, sync, export or sharing function in this prototype.</p>
      </div>
    </section>
  );
}
