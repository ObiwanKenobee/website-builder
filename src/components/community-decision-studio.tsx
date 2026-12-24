import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Compass,
  FileText,
  Handshake,
  Leaf,
  Plus,
  ShieldCheck,
  Sprout,
  Target,
  Trash2,
  UsersRound,
  Waves,
  type LucideIcon,
} from "lucide-react";

import {
  reflectionDomains,
  type ReflectionDomainId,
} from "@/lib/household-reflection";
import { FieldworkDeliveryStudio } from "@/components/fieldwork-delivery-studio";
import {
  createDecisionBrief,
  createEmptyCommunityIntelligence,
  summarizeCommunityIntelligence,
  type CommunityAsset,
  type CommunityAssetType,
  type CommunityDecisionBrief,
  type CommunityScope,
  type CommunitySignalType,
  type CommunitySteward,
  type CommunityTheme,
  type DecisionOption,
  type DecisionStatus,
  type PartnerCommitment,
  type PartnerEngagement,
  type TradeoffDimension,
  type TradeoffRating,
} from "@/lib/community-intelligence";

type StudioTab = "overview" | "themes" | "commons" | "options" | "briefs";

const scopeOptions: { value: CommunityScope; label: string }[] = [
  { value: "settlement", label: "Community / settlement" },
  { value: "ward", label: "Ward" },
  { value: "sub-county", label: "Sub-county" },
  { value: "county", label: "County" },
  { value: "other", label: "Other agreed scope" },
];

const assetTypeOptions: { value: CommunityAssetType; label: string }[] = [
  { value: "ecological", label: "Ecological / natural" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "skills", label: "Skills & knowledge" },
  { value: "social", label: "Social networks" },
  { value: "civic", label: "Civic / institutional" },
];

const stewardOptions: { value: CommunitySteward; label: string }[] = [
  { value: "community", label: "Community" },
  { value: "public", label: "Public institution" },
  { value: "civil-society", label: "Civil society" },
  { value: "private", label: "Private actor" },
  { value: "shared", label: "Shared stewardship" },
];

const engagementOptions: { value: PartnerEngagement; label: string }[] = [
  { value: "identified", label: "Identified" },
  { value: "invited", label: "Invited" },
  { value: "exploring", label: "Exploring" },
  { value: "committed", label: "Committed" },
  { value: "delivered", label: "Delivered" },
];

const statusOptions: { value: DecisionStatus; label: string }[] = [
  { value: "deliberating", label: "Deliberation open" },
  { value: "endorsed", label: "Community-endorsed" },
  { value: "paused", label: "Paused" },
  { value: "reviewing", label: "Under review" },
];

const ratingOptions: { value: TradeoffRating; label: string }[] = [
  { value: "promising", label: "Promising" },
  { value: "mixed", label: "Mixed / trade-off" },
  { value: "unknown", label: "Not yet known" },
];

const tradeoffLabels: { key: TradeoffDimension; label: string; question: string }[] = [
  { key: "equity", label: "Equity & dignity", question: "Who benefits, and who could be excluded?" },
  { key: "feasibility", label: "Feasibility", question: "Can the people involved realistically deliver it?" },
  { key: "durability", label: "Long-term resilience", question: "Will it remain useful and maintainable?" },
  { key: "ecology", label: "Ecological effects", question: "What happens to land, water and living systems?" },
];

const makeId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="community-field" htmlFor={id}>
      <span>{label}</span>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option value={option.value} key={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
  required?: boolean;
}) {
  return (
    <label className="community-field" htmlFor={id}>
      <span>{label}</span>
      {multiline ? (
        <textarea
          id={id}
          rows={3}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
        />
      ) : (
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
        />
      )}
    </label>
  );
}

function DomainSelect({
  id,
  value,
  onChange,
}: {
  id: string;
  value: ReflectionDomainId;
  onChange: (value: ReflectionDomainId) => void;
}) {
  return (
    <SelectField
      id={id}
      label="Framework dimension"
      value={value}
      onChange={(next) => onChange(next as ReflectionDomainId)}
      options={reflectionDomains.map((domain) => ({ value: domain.id, label: domain.title }))}
    />
  );
}

function EmptyPanel({ title, description }: { title: string; description: string }) {
  return (
    <div className="community-empty">
      <span><Compass size={20} /></span>
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}

function SignalTypeLabel({ signal }: { signal: CommunitySignalType }) {
  return (
    <span className={`community-signal-label is-${signal}`}>
      {signal === "pressure" ? "Shared pressure" : "Shared opportunity"}
    </span>
  );
}

function RatingLabel({ rating }: { rating: TradeoffRating }) {
  const label = ratingOptions.find((option) => option.value === rating)?.label ?? rating;
  return <span className={`community-rating is-${rating}`}>{label}</span>;
}

function BriefCard({ brief }: { brief: CommunityDecisionBrief }) {
  const selected = brief.optionsConsidered.find((option) => option.id === brief.selectedOptionId);
  return (
    <article className="community-brief">
      <div className="community-brief__top">
        <span className={`community-brief__status is-${brief.status}`}>
          {statusOptions.find((option) => option.value === brief.status)?.label}
        </span>
        <time>{new Date(brief.createdAt).toLocaleDateString()}</time>
      </div>
      <span className="community-kicker">DECISION RECORD / {brief.themeTitle}</span>
      <h5>{brief.decisionQuestion}</h5>
      <div className="community-brief__choice">
        <span>Selected path</span>
        <strong>{selected?.title ?? brief.selectedOptionTitle}</strong>
        {selected && <p>{selected.approach}</p>}
      </div>
      {brief.rationale && <p><b>Reasoning:</b> {brief.rationale}</p>}
      <div className="community-brief__section">
        <strong>Options considered</strong>
        {brief.optionsConsidered.length === 0 ? (
          <p>No options were recorded at the time this brief was created.</p>
        ) : brief.optionsConsidered.map((option) => (
          <div className="community-brief__option" key={option.id}>
            <span>{option.title}</span>
            <div>
              {tradeoffLabels.map((dimension) => (
                <small key={dimension.key}>
                  {dimension.label}: {ratingOptions.find((rating) => rating.value === option.tradeoffs[dimension.key])?.label}
                </small>
              ))}
            </div>
          </div>
        ))}
      </div>
      {brief.voicesToHear && <p><b>Voices still to hear:</b> {brief.voicesToHear}</p>}
      {brief.unresolvedIssues && <p><b>Unresolved issues:</b> {brief.unresolvedIssues}</p>}
      {brief.safeguards && <p><b>Safeguards:</b> {brief.safeguards}</p>}
      {brief.firstStep && <p><b>First step:</b> {brief.firstStep}</p>}
      <div className="community-brief__footer">
        <span>Stewardship: {brief.steward || "Not assigned"}</span>
        <span>Review: {brief.reviewWindow || "Not scheduled"}</span>
      </div>
    </article>
  );
}

export function CommunityDecisionStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>("overview");
  const [data, setData] = useState(createEmptyCommunityIntelligence);
  const summary = useMemo(() => summarizeCommunityIntelligence(data), [data]);

  const [themeDraft, setThemeDraft] = useState({
    title: "",
    area: "material" as ReflectionDomainId,
    signal: "pressure" as CommunitySignalType,
    scope: "ward" as CommunityScope,
    affectedGroups: "",
    description: "",
    existingResponses: "",
  });
  const [assetDraft, setAssetDraft] = useState({
    title: "",
    type: "ecological" as CommunityAssetType,
    steward: "shared" as CommunitySteward,
    contribution: "",
    themeId: "",
  });
  const [partnerDraft, setPartnerDraft] = useState({
    organisation: "",
    role: "",
    contribution: "",
    engagement: "identified" as PartnerEngagement,
    themeId: "",
  });
  const [selectedThemeId, setSelectedThemeId] = useState("");
  const [optionDraft, setOptionDraft] = useState({
    title: "",
    approach: "",
    equity: "unknown" as TradeoffRating,
    feasibility: "unknown" as TradeoffRating,
    durability: "unknown" as TradeoffRating,
    ecology: "unknown" as TradeoffRating,
    risks: "",
    safeguards: "",
    evidenceBasis: "",
    evidenceGaps: "",
  });
  const [briefDraft, setBriefDraft] = useState({
    themeId: "",
    decisionQuestion: "",
    selectedOptionId: "",
    rationale: "",
    voicesToHear: "",
    unresolvedIssues: "",
    safeguards: "",
    firstStep: "",
    steward: "",
    reviewWindow: "",
    status: "deliberating" as DecisionStatus,
  });
  const [validationMessage, setValidationMessage] = useState("");

  const selectedTheme = data.themes.find((theme) => theme.id === selectedThemeId) ?? null;
  const studioOptions = data.options.filter((option) => option.themeId === selectedThemeId);
  const briefTheme = data.themes.find((theme) => theme.id === briefDraft.themeId) ?? null;
  const briefOptions = data.options.filter((option) => option.themeId === briefDraft.themeId);

  const addTheme = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = themeDraft.title.trim();
    if (!title) return;
    const theme: CommunityTheme = { id: makeId("theme"), ...themeDraft, title };
    setData((current) => ({ ...current, themes: [theme, ...current.themes] }));
    setSelectedThemeId(theme.id);
    setAssetDraft((current) => ({ ...current, themeId: theme.id }));
    setPartnerDraft((current) => ({ ...current, themeId: theme.id }));
    setBriefDraft((current) => ({
      ...current,
      themeId: theme.id,
      decisionQuestion: current.decisionQuestion || `What should be done about: ${title}?`,
    }));
    setThemeDraft((current) => ({ ...current, title: "", affectedGroups: "", description: "", existingResponses: "" }));
    setActiveTab("themes");
  };

  const addAsset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = assetDraft.title.trim();
    if (!title) return;
    const asset: CommunityAsset = { id: makeId("asset"), ...assetDraft, title };
    setData((current) => ({ ...current, assets: [asset, ...current.assets] }));
    setAssetDraft((current) => ({ ...current, title: "", contribution: "" }));
  };

  const addPartner = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const organisation = partnerDraft.organisation.trim();
    if (!organisation) return;
    const partner: PartnerCommitment = {
      id: makeId("partner"),
      ...partnerDraft,
      organisation,
    };
    setData((current) => ({ ...current, partners: [partner, ...current.partners] }));
    setPartnerDraft((current) => ({ ...current, organisation: "", role: "", contribution: "" }));
  };

  const addOption = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedTheme) return;
    const title = optionDraft.title.trim();
    if (!title) return;
    const option: DecisionOption = {
      id: makeId("option"),
      themeId: selectedTheme.id,
      title,
      approach: optionDraft.approach.trim(),
      tradeoffs: {
        equity: optionDraft.equity,
        feasibility: optionDraft.feasibility,
        durability: optionDraft.durability,
        ecology: optionDraft.ecology,
      },
      risks: optionDraft.risks.trim(),
      safeguards: optionDraft.safeguards.trim(),
      evidenceBasis: optionDraft.evidenceBasis.trim(),
      evidenceGaps: optionDraft.evidenceGaps.trim(),
    };
    setData((current) => ({ ...current, options: [option, ...current.options] }));
    setOptionDraft((current) => ({
      ...current,
      title: "",
      approach: "",
      risks: "",
      safeguards: "",
      evidenceBasis: "",
      evidenceGaps: "",
    }));
  };

  const createBrief = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationMessage("");
    if (!briefTheme) {
      setValidationMessage("Choose a community theme before preparing a decision brief.");
      return;
    }
    const chosenOption = briefOptions.find((option) => option.id === briefDraft.selectedOptionId) ?? null;
    if (briefDraft.status === "endorsed" && !chosenOption) {
      setValidationMessage("A community-endorsed record needs a selected option. Keep it in deliberation if no option has been agreed.");
      return;
    }
    if (briefDraft.status === "endorsed" && !briefDraft.rationale.trim()) {
      setValidationMessage("Record the community's reasoning before marking an option as endorsed.");
      return;
    }
    const brief = createDecisionBrief({
      id: makeId("brief"),
      createdAt: new Date().toISOString(),
      theme: briefTheme,
      decisionQuestion: briefDraft.decisionQuestion.trim() || `What should be done about: ${briefTheme.title}?`,
      selectedOption: chosenOption,
      options: briefOptions,
      rationale: briefDraft.rationale.trim(),
      voicesToHear: briefDraft.voicesToHear.trim(),
      unresolvedIssues: briefDraft.unresolvedIssues.trim(),
      safeguards: briefDraft.safeguards.trim(),
      firstStep: briefDraft.firstStep.trim(),
      steward: briefDraft.steward.trim(),
      reviewWindow: briefDraft.reviewWindow.trim(),
      status: briefDraft.status,
    });
    setData((current) => ({ ...current, briefs: [brief, ...current.briefs] }));
    setBriefDraft((current) => ({
      ...current,
      decisionQuestion: "",
      selectedOptionId: "",
      rationale: "",
      voicesToHear: "",
      unresolvedIssues: "",
      safeguards: "",
      firstStep: "",
      steward: "",
      reviewWindow: "",
      status: "deliberating",
    }));
    setActiveTab("briefs");
  };

  const removeOption = (optionId: string) => {
    setData((current) => ({
      ...current,
      options: current.options.filter((option) => option.id !== optionId),
    }));
  };

  const removeAsset = (assetId: string) => {
    setData((current) => ({ ...current, assets: current.assets.filter((asset) => asset.id !== assetId) }));
  };

  const removePartner = (partnerId: string) => {
    setData((current) => ({ ...current, partners: current.partners.filter((partner) => partner.id !== partnerId) }));
  };

  const setBriefTheme = (themeId: string) => {
    const theme = data.themes.find((item) => item.id === themeId);
    setBriefDraft((current) => ({
      ...current,
      themeId,
      selectedOptionId: "",
      decisionQuestion: theme ? `What should be done about: ${theme.title}?` : "",
    }));
  };

  const tabs: { id: StudioTab; label: string; count?: number; icon: LucideIcon }[] = [
    { id: "overview", label: "Overview", icon: Compass },
    { id: "themes", label: "Shared themes", count: summary.themes, icon: Waves },
    { id: "commons", label: "Assets & partners", count: summary.assets + summary.partners, icon: Handshake },
    { id: "options", label: "Decision studio", count: summary.options, icon: Target },
    { id: "briefs", label: "Decision briefs", count: summary.briefs, icon: FileText },
  ];

  return (
    <section className="community-shell" aria-label="Community intelligence and decision studio">
      <div className="community-topbar">
        <div className="community-topbar__identity">
          <span><Compass size={18} /></span>
          <div>
            <span className="community-kicker">REGENERATIVE HOME PLATFORM / COMMUNITY LAYER</span>
            <strong>Community intelligence & decision studio</strong>
          </div>
        </div>
        <span className="community-local-status"><i /> LOCAL FACILITATION SESSION</span>
      </div>

      <div className="community-intro">
        <div>
          <span className="eyebrow eyebrow--dark">FROM SHARED UNDERSTANDING TO ACCOUNTABLE ACTION</span>
          <h3>Make the collective picture <em>legible.</em></h3>
          <p>
            Bring community-defined themes, shared assets and partner contributions into view.
            Compare possible responses, retain uncertainty and record how a decision was reached.
          </p>
        </div>
        <div className="community-boundary">
          <ShieldCheck size={17} />
          <span>Facilitator-entered aggregate notes. No automatic household aggregation, account or server connection.</span>
        </div>
      </div>

      <div className="community-metrics">
        <div><span>Shared themes</span><strong>{summary.themes}</strong></div>
        <div><span>Shared pressures</span><strong>{summary.pressures}</strong></div>
        <div><span>Opportunities</span><strong>{summary.opportunities}</strong></div>
        <div><span>Collective assets</span><strong>{summary.assets}</strong></div>
        <div><span>Partner commitments</span><strong>{summary.committedPartners} / {summary.partners}</strong></div>
        <div><span>Decision records</span><strong>{summary.briefs}</strong></div>
      </div>

      <div className="community-tabs" role="group" aria-label="Community studio sections">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              className={activeTab === tab.id ? "is-active" : ""}
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={15} />
              {tab.label}
              {tab.count !== undefined && <span>{tab.count}</span>}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && (
        <div className="community-overview">
          <div className="community-overview__main">
            <span className="community-kicker">THE COMMUNITY LEARNING CYCLE</span>
            <h4>Do not jump from a signal straight to a solution.</h4>
            <div className="community-cycle">
              {[
                { step: "01", title: "Listen", text: "Describe shared pressures and opportunities in community language." },
                { step: "02", title: "Recognise", text: "Map existing assets, skills, relationships and active partners." },
                { step: "03", title: "Compare", text: "Make trade-offs, evidence gaps and potential harms visible." },
                { step: "04", title: "Record", text: "Document the decision, dissent, safeguards and next review." },
              ].map((item) => (
                <div key={item.step}>
                  <span>{item.step}</span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <div className="community-overview__actions">
              <button type="button" onClick={() => setActiveTab("themes")}>Define a shared theme <ArrowRight size={14} /></button>
              <button type="button" onClick={() => setActiveTab("options")}>Open decision studio <ArrowRight size={14} /></button>
            </div>
          </div>
          <aside className="community-overview__aside">
            <span><Leaf size={19} /></span>
            <span className="community-kicker">THE GOVERNING PRINCIPLE</span>
            <h4>Intelligence should increase community agency—not replace it.</h4>
            <p>
              This prototype organises information entered by a facilitator. It does not infer
              community consent, select a preferred intervention or claim that a partner has
              committed unless a user records that status.
            </p>
          </aside>
        </div>
      )}

      {activeTab === "themes" && (
        <div className="community-panel">
          <div className="community-panel__heading">
            <div><span className="community-kicker">01 / SHARED REALITIES</span><h4>Community-defined themes</h4></div>
            <p>Capture an issue or opportunity at an agreed geographic scale. Avoid recording exact household addresses or identifying personal stories.</p>
          </div>
          <div className="community-panel__grid">
            <form className="community-form" onSubmit={addTheme}>
              <h5><Plus size={16} /> Add a shared theme</h5>
              <TextField id="community-theme-title" label="Theme" value={themeDraft.title} onChange={(title) => setThemeDraft({ ...themeDraft, title })} placeholder="e.g. Reliable water access across shared points" required />
              <div className="community-form__row">
                <DomainSelect id="community-theme-area" value={themeDraft.area} onChange={(area) => setThemeDraft({ ...themeDraft, area })} />
                <SelectField id="community-theme-signal" label="Signal type" value={themeDraft.signal} onChange={(signal) => setThemeDraft({ ...themeDraft, signal: signal as CommunitySignalType })} options={[{ value: "pressure", label: "Shared pressure" }, { value: "opportunity", label: "Shared opportunity" }]} />
              </div>
              <SelectField id="community-theme-scope" label="Agreed scope" value={themeDraft.scope} onChange={(scope) => setThemeDraft({ ...themeDraft, scope: scope as CommunityScope })} options={scopeOptions} />
              <TextField id="community-theme-groups" label="Groups affected (community-defined)" value={themeDraft.affectedGroups} onChange={(affectedGroups) => setThemeDraft({ ...themeDraft, affectedGroups })} placeholder="Describe groups collectively, not by personal names." />
              <TextField id="community-theme-description" label="What is being experienced?" value={themeDraft.description} onChange={(description) => setThemeDraft({ ...themeDraft, description })} placeholder="What is happening, where broadly, and how is it understood?" multiline />
              <TextField id="community-theme-response" label="What is already being done?" value={themeDraft.existingResponses} onChange={(existingResponses) => setThemeDraft({ ...themeDraft, existingResponses })} placeholder="Existing local responses, informal systems or public programmes." multiline />
              <button className="community-submit" type="submit">Add shared theme <Plus size={15} /></button>
            </form>
            <div className="community-record-list">
              {data.themes.length === 0 ? (
                <EmptyPanel title="No community themes yet" description="Begin with an issue or opportunity named by the people affected. This prototype ships with no assumed community priorities." />
              ) : data.themes.map((theme) => (
                <article className="community-theme-card" key={theme.id}>
                  <div className="community-theme-card__top">
                    <SignalTypeLabel signal={theme.signal} />
                    <span>{scopeOptions.find((item) => item.value === theme.scope)?.label}</span>
                  </div>
                  <h5>{theme.title}</h5>
                  <small>{reflectionDomains.find((domain) => domain.id === theme.area)?.title}</small>
                  {theme.affectedGroups && <p><b>Groups affected:</b> {theme.affectedGroups}</p>}
                  {theme.description && <p>{theme.description}</p>}
                  {theme.existingResponses && <p><b>Existing responses:</b> {theme.existingResponses}</p>}
                  <button type="button" onClick={() => { setSelectedThemeId(theme.id); setActiveTab("options"); }}>
                    Develop response options <ArrowRight size={13} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "commons" && (
        <div className="community-panel">
          <div className="community-panel__heading">
            <div><span className="community-kicker">02 / WHAT ALREADY EXISTS?</span><h4>Assets & institutional partners</h4></div>
            <p>Recognise existing community capability before proposing external intervention. Record partner status precisely.</p>
          </div>
          <div className="community-dual-forms">
            <form className="community-form" onSubmit={addAsset}>
              <h5><Sprout size={16} /> Map a collective asset</h5>
              <TextField id="community-asset-title" label="Asset or capability" value={assetDraft.title} onChange={(title) => setAssetDraft({ ...assetDraft, title })} placeholder="e.g. Shared repair skills, wetland stewardship" required />
              <div className="community-form__row">
                <SelectField id="community-asset-type" label="Asset type" value={assetDraft.type} onChange={(type) => setAssetDraft({ ...assetDraft, type: type as CommunityAssetType })} options={assetTypeOptions} />
                <SelectField id="community-asset-steward" label="Current steward" value={assetDraft.steward} onChange={(steward) => setAssetDraft({ ...assetDraft, steward: steward as CommunitySteward })} options={stewardOptions} />
              </div>
              <SelectField id="community-asset-theme" label="Related theme" value={assetDraft.themeId} onChange={(themeId) => setAssetDraft({ ...assetDraft, themeId })} options={[{ value: "", label: "Not linked to a theme" }, ...data.themes.map((theme) => ({ value: theme.id, label: theme.title }))]} />
              <TextField id="community-asset-contribution" label="What does it make possible?" value={assetDraft.contribution} onChange={(contribution) => setAssetDraft({ ...assetDraft, contribution })} placeholder="Describe its contribution and what supports it." multiline />
              <button className="community-submit" type="submit">Add collective asset <Plus size={15} /></button>
              <div className="community-record-list community-record-list--compact">
                {data.assets.map((asset) => (
                  <article className="community-list-row" key={asset.id}>
                    <span><Sprout size={16} /></span>
                    <div><strong>{asset.title}</strong><small>{assetTypeOptions.find((item) => item.value === asset.type)?.label} · {stewardOptions.find((item) => item.value === asset.steward)?.label}</small>{asset.themeId && <small>Theme: {data.themes.find((theme) => theme.id === asset.themeId)?.title}</small>}{asset.contribution && <p>{asset.contribution}</p>}</div>
                    <button type="button" aria-label={`Remove asset ${asset.title}`} onClick={() => removeAsset(asset.id)}><Trash2 size={13} /></button>
                  </article>
                ))}
                {data.assets.length === 0 && <p className="community-inline-empty">No collective assets recorded yet.</p>}
              </div>
            </form>

            <form className="community-form" onSubmit={addPartner}>
              <h5><Handshake size={16} /> Record a partner relationship</h5>
              <TextField id="community-partner-org" label="Organisation / institution" value={partnerDraft.organisation} onChange={(organisation) => setPartnerDraft({ ...partnerDraft, organisation })} placeholder="Use organisation names, not personal contact details." required />
              <div className="community-form__row">
                <TextField id="community-partner-role" label="Potential role" value={partnerDraft.role} onChange={(role) => setPartnerDraft({ ...partnerDraft, role })} placeholder="e.g. Technical support" />
                <SelectField id="community-partner-status" label="Engagement status" value={partnerDraft.engagement} onChange={(engagement) => setPartnerDraft({ ...partnerDraft, engagement: engagement as PartnerEngagement })} options={engagementOptions} />
              </div>
              <SelectField id="community-partner-theme" label="Related theme" value={partnerDraft.themeId} onChange={(themeId) => setPartnerDraft({ ...partnerDraft, themeId })} options={[{ value: "", label: "Not linked to a theme" }, ...data.themes.map((theme) => ({ value: theme.id, label: theme.title }))]} />
              <TextField id="community-partner-contribution" label="Contribution or commitment" value={partnerDraft.contribution} onChange={(contribution) => setPartnerDraft({ ...partnerDraft, contribution })} placeholder="What has been offered, agreed or delivered?" multiline />
              <button className="community-submit" type="submit">Record partner <Plus size={15} /></button>
              <div className="community-record-list community-record-list--compact">
                {data.partners.map((partner) => (
                  <article className="community-list-row" key={partner.id}>
                    <span><Handshake size={16} /></span>
                    <div><strong>{partner.organisation}</strong><small>{partner.role || "Role not specified"} · {engagementOptions.find((item) => item.value === partner.engagement)?.label}</small>{partner.themeId && <small>Theme: {data.themes.find((theme) => theme.id === partner.themeId)?.title}</small>}{partner.contribution && <p>{partner.contribution}</p>}</div>
                    <button type="button" aria-label={`Remove partner ${partner.organisation}`} onClick={() => removePartner(partner.id)}><Trash2 size={13} /></button>
                  </article>
                ))}
                {data.partners.length === 0 && <p className="community-inline-empty">No partner relationships recorded yet.</p>}
              </div>
            </form>
          </div>
        </div>
      )}

      {activeTab === "options" && (
        <div className="community-panel">
          <div className="community-panel__heading">
            <div><span className="community-kicker">03 / MAKE TRADE-OFFS VISIBLE</span><h4>Decision studio</h4></div>
            <p>Compare possible approaches without collapsing complex value judgments into a single score or automated ranking.</p>
          </div>
          {data.themes.length === 0 ? (
            <EmptyPanel title="Add a community theme first" description="A decision should respond to a defined community concern or opportunity. Create one in Shared themes." />
          ) : (
            <>
              <div className="community-theme-picker">
                <SelectField id="community-selected-theme" label="Working theme" value={selectedThemeId} onChange={setSelectedThemeId} options={data.themes.map((theme) => ({ value: theme.id, label: theme.title }))} />
                {selectedTheme && <span>{reflectionDomains.find((domain) => domain.id === selectedTheme.area)?.title} · {scopeOptions.find((item) => item.value === selectedTheme.scope)?.label}</span>}
              </div>
              {selectedTheme && (
                <div className="community-panel__grid">
                  <form className="community-form" onSubmit={addOption}>
                    <h5><Plus size={16} /> Add a response option</h5>
                    <TextField id="community-option-title" label="Option name" value={optionDraft.title} onChange={(title) => setOptionDraft({ ...optionDraft, title })} placeholder="e.g. Strengthen shared maintenance" required />
                    <TextField id="community-option-approach" label="How would it work?" value={optionDraft.approach} onChange={(approach) => setOptionDraft({ ...optionDraft, approach })} placeholder="Describe the proposed approach, not just its label." multiline />
                    <div className="community-tradeoffs">
                      <span className="community-field__heading">Qualitative trade-off review</span>
                      {tradeoffLabels.map((item) => (
                        <div key={item.key}>
                          <label htmlFor={`community-rating-${item.key}`}>
                            <strong>{item.label}</strong>
                            <small>{item.question}</small>
                          </label>
                          <select
                            id={`community-rating-${item.key}`}
                            value={optionDraft[item.key]}
                            onChange={(event) => setOptionDraft({ ...optionDraft, [item.key]: event.target.value as TradeoffRating })}
                          >
                            {ratingOptions.map((rating) => <option key={rating.value} value={rating.value}>{rating.label}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                    <TextField id="community-option-risks" label="Risks or possible harms" value={optionDraft.risks} onChange={(risks) => setOptionDraft({ ...optionDraft, risks })} placeholder="Who could bear a cost or be left out?" multiline />
                    <TextField id="community-option-safeguards" label="Safeguards / conditions" value={optionDraft.safeguards} onChange={(safeguards) => setOptionDraft({ ...optionDraft, safeguards })} placeholder="What would need to be true before proceeding?" multiline />
                    <TextField id="community-option-evidence" label="Evidence basis" value={optionDraft.evidenceBasis} onChange={(evidenceBasis) => setOptionDraft({ ...optionDraft, evidenceBasis })} placeholder="Record the sources or lived experience considered." multiline />
                    <TextField id="community-option-gaps" label="Evidence gaps / uncertainty" value={optionDraft.evidenceGaps} onChange={(evidenceGaps) => setOptionDraft({ ...optionDraft, evidenceGaps })} placeholder="What is not yet known or verified?" multiline />
                    <button className="community-submit" type="submit">Add response option <Plus size={15} /></button>
                  </form>

                  <div className="community-options-list">
                    <span className="community-kicker">OPTIONS ON THE TABLE</span>
                    {studioOptions.length === 0 ? (
                      <EmptyPanel title="No options yet" description="Record at least two plausible approaches where possible. Include a do-minimum or no-change option when it is relevant." />
                    ) : studioOptions.map((option) => (
                      <article className="community-option-card" key={option.id}>
                        <div className="community-option-card__top">
                          <span>RESPONSE OPTION</span>
                          <button type="button" aria-label={`Remove option ${option.title}`} onClick={() => removeOption(option.id)}><Trash2 size={13} /></button>
                        </div>
                        <h5>{option.title}</h5>
                        {option.approach && <p>{option.approach}</p>}
                        <div className="community-rating-grid">
                          {tradeoffLabels.map((dimension) => (
                            <div key={dimension.key}>
                              <span>{dimension.label}</span>
                              <RatingLabel rating={option.tradeoffs[dimension.key]} />
                            </div>
                          ))}
                        </div>
                        {option.risks && <p><b>Risks:</b> {option.risks}</p>}
                        {option.safeguards && <p><b>Safeguards:</b> {option.safeguards}</p>}
                        {option.evidenceBasis && <p><b>Evidence considered:</b> {option.evidenceBasis}</p>}
                        {option.evidenceGaps && <p><b>Evidence gaps:</b> {option.evidenceGaps}</p>}
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === "briefs" && (
        <div className="community-panel">
          <div className="community-panel__heading">
            <div><span className="community-kicker">04 / ACCOUNTABLE DECISIONS</span><h4>Decision briefs</h4></div>
            <p>Record what was chosen—or explicitly that deliberation remains open. An endorsement requires a selected option and its reasoning.</p>
          </div>
          <div className="community-panel__grid">
            <form className="community-form" onSubmit={createBrief}>
              <h5><FileText size={16} /> Prepare a decision record</h5>
              <SelectField id="community-brief-theme" label="Community theme" value={briefDraft.themeId} onChange={setBriefTheme} options={[{ value: "", label: "Choose a theme" }, ...data.themes.map((theme) => ({ value: theme.id, label: theme.title }))]} />
              {briefTheme && (
                <>
                  <TextField id="community-brief-question" label="Decision question" value={briefDraft.decisionQuestion} onChange={(decisionQuestion) => setBriefDraft({ ...briefDraft, decisionQuestion })} placeholder="What is the group deciding?" required />
                  <SelectField id="community-brief-choice" label="Selected option" value={briefDraft.selectedOptionId} onChange={(selectedOptionId) => setBriefDraft({ ...briefDraft, selectedOptionId })} options={[{ value: "", label: "No option selected / still deliberating" }, ...briefOptions.map((option) => ({ value: option.id, label: option.title }))]} />
                  <TextField id="community-brief-rationale" label="Community reasoning" value={briefDraft.rationale} onChange={(rationale) => setBriefDraft({ ...briefDraft, rationale })} placeholder="Why does this option fit the agreed priorities and evidence?" multiline required={briefDraft.status === "endorsed"} />
                  <TextField id="community-brief-voices" label="Whose voices still need to be heard?" value={briefDraft.voicesToHear} onChange={(voicesToHear) => setBriefDraft({ ...briefDraft, voicesToHear })} placeholder="Record groups or perspectives—not personal names." multiline />
                  <TextField id="community-brief-unresolved" label="Unresolved issues" value={briefDraft.unresolvedIssues} onChange={(unresolvedIssues) => setBriefDraft({ ...briefDraft, unresolvedIssues })} placeholder="What remains uncertain or contested?" multiline />
                  <TextField id="community-brief-safeguards" label="Safeguards and conditions" value={briefDraft.safeguards} onChange={(safeguards) => setBriefDraft({ ...briefDraft, safeguards })} placeholder="What must be protected or checked?" multiline />
                  <TextField id="community-brief-first-step" label="First step" value={briefDraft.firstStep} onChange={(firstStep) => setBriefDraft({ ...briefDraft, firstStep })} placeholder="Name a practical, verifiable next action." multiline />
                  <TextField id="community-brief-steward" label="Accountable steward" value={briefDraft.steward} onChange={(steward) => setBriefDraft({ ...briefDraft, steward })} placeholder="Role or institution, not a person's private details." />
                  <TextField id="community-brief-review" label="Review point" value={briefDraft.reviewWindow} onChange={(reviewWindow) => setBriefDraft({ ...briefDraft, reviewWindow })} placeholder="e.g. At the next quarterly community meeting" />
                  <SelectField id="community-brief-status" label="Decision status" value={briefDraft.status} onChange={(status) => setBriefDraft({ ...briefDraft, status: status as DecisionStatus })} options={statusOptions} />
                  {validationMessage && <p className="community-validation" role="alert">{validationMessage}</p>}
                  <button className="community-submit" type="submit">Create decision brief <FileText size={15} /></button>
                </>
              )}
              {!briefTheme && <p className="community-form-hint">Create a community theme before preparing a decision record.</p>}
            </form>
            <div className="community-record-list">
              {data.briefs.length === 0 ? (
                <EmptyPanel title="No decision records yet" description="A useful record includes the question, options considered, reasoning, unresolved issues, safeguards and a review point." />
              ) : data.briefs.map((brief) => <BriefCard key={brief.id} brief={brief} />)}
            </div>
          </div>
        </div>
      )}

      <div className="community-footer">
        <div><ShieldCheck size={15} /><span><strong>Governance boundary:</strong> this tool records facilitator-entered notes; it does not establish consent, representation, consensus or institutional commitment.</span></div>
        <p>All information remains in this page's React state and is lost on refresh or navigation. Do not enter personal names, exact household locations or sensitive personal data. No community records are uploaded, persisted, exported or shared.</p>
      </div>

      <FieldworkDeliveryStudio briefs={data.briefs} themes={data.themes} />
    </section>
  );
}
