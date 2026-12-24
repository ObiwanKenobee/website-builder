import { useMemo, useState, type FormEvent } from "react";
import { FileCheck2, FolderKanban, GitBranch, Plus, ShieldCheck, Waypoints } from "lucide-react";

import type { CommunityDecisionBrief, CommunityTheme } from "@/lib/community-intelligence";
import {
  attachReviewedDeliveryEvidence,
  createProjectFromBrief,
  evaluateActionCompletion,
  evaluateProjectCompletion,
  recordHumanOutcomeReview,
  recordProjectPlanningAuthorization,
  reviewEvidenceMetadata,
  type DeliveryAction,
  type DeliveryProject,
  type OutcomeRecord,
  type TraceableEvidence,
} from "@/lib/fieldwork-delivery";
import type { EvidenceAccessBasis } from "@/lib/fieldwork-governance";

type EvidenceTargetKind = "theme" | "brief" | "project";

const makeId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const toTimestamp = (date: string) => `${date}T00:00:00.000Z`;

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  step,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  step?: string;
}) {
  return (
    <label className="community-field" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        step={step}
      />
    </label>
  );
}

function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="community-field" htmlFor={id}>
      <span>{label}</span>
      <textarea
        id={id}
        rows={3}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
      />
    </label>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  required = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <label className="community-field" htmlFor={id}>
      <span>{label}</span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

function StatusLabel({ value }: { value: string }) {
  return <span className={`delivery-status is-${value}`}>{value.replace(/-/g, " ")}</span>;
}

export function FieldworkDeliveryStudio({
  briefs,
  themes,
}: {
  briefs: CommunityDecisionBrief[];
  themes: CommunityTheme[];
}) {
  const [evidence, setEvidence] = useState<TraceableEvidence[]>([]);
  const [projects, setProjects] = useState<DeliveryProject[]>([]);
  const [outcomes, setOutcomes] = useState<OutcomeRecord[]>([]);
  const [feedback, setFeedback] = useState("");
  const [planningAuthorizationReferences, setPlanningAuthorizationReferences] = useState<Record<string, string>>({});

  const [evidenceTargetKind, setEvidenceTargetKind] = useState<EvidenceTargetKind>("theme");
  const [evidenceTargetId, setEvidenceTargetId] = useState("");
  const [evidenceDraft, setEvidenceDraft] = useState({
    title: "",
    sourceLabel: "",
    sourceType: "Community record",
    collectionMethod: "Document review",
    collectedAt: "",
    limitations: "",
    accessBasis: "public-source" as EvidenceAccessBasis,
    permissionReference: "",
    finding: "",
    reviewerRole: "",
  });

  const [projectBriefId, setProjectBriefId] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [actionEvidenceSelections, setActionEvidenceSelections] = useState<Record<string, string>>({});
  const [actionDraft, setActionDraft] = useState({
    title: "",
    description: "",
    accountableRole: "",
    dueAt: "",
    deliveryEvidenceId: "",
  });
  const [outcomeDraft, setOutcomeDraft] = useState({
    projectId: "",
    indicator: "",
    definition: "",
    unit: "",
    direction: "descriptive" as OutcomeRecord["direction"],
    baselineValue: "",
    baselineAt: "",
    observedValue: "",
    observedAt: "",
    sourceEvidenceId: "",
    verificationEvidenceId: "",
    interpretation: "",
    contextualFactors: "",
  });
  const [reviewDraft, setReviewDraft] = useState({
    outcomeId: "",
    reviewerRole: "",
    method: "",
    notes: "",
  });

  const selectedProject = projects.find((project) => project.id === selectedProjectId) ?? null;
  const projectEvidence = useMemo(
    () => evidence.filter((item) => item.projectId === selectedProjectId),
    [evidence, selectedProjectId],
  );
  const reviewedProjectEvidence = projectEvidence.filter((item) => item.reviewStatus === "reviewed");
  const outcomeProjectEvidence = evidence.filter((item) => item.projectId === outcomeDraft.projectId);
  const outcomeReviewedEvidence = outcomeProjectEvidence.filter((item) => item.reviewStatus === "reviewed");
  const evidenceTargets = evidenceTargetKind === "theme"
    ? themes.map((theme) => ({ value: theme.id, label: theme.title }))
    : evidenceTargetKind === "brief"
      ? briefs.map((brief) => ({ value: brief.id, label: brief.decisionQuestion }))
      : projects.map((project) => ({ value: project.id, label: project.title }));

  const selectProjectForActions = (projectId: string) => {
    setSelectedProjectId(projectId);
    setActionDraft((current) => ({ ...current, deliveryEvidenceId: "" }));
    setActionEvidenceSelections({});
  };

  const addEvidence = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");
    const title = evidenceDraft.title.trim();
    const sourceLabel = evidenceDraft.sourceLabel.trim();
    if (!title || !sourceLabel || !evidenceTargetId) {
      setFeedback("Choose a decision brief or project and complete the evidence title and source.");
      return;
    }

    const item: TraceableEvidence = {
      id: makeId("evidence"),
      title,
      sourceLabel,
      sourceType: evidenceDraft.sourceType.trim(),
      collectionMethod: evidenceDraft.collectionMethod.trim(),
      collectedAt: toTimestamp(evidenceDraft.collectedAt),
      limitations: evidenceDraft.limitations.trim(),
      accessBasis: evidenceDraft.accessBasis,
      permissionReference: evidenceDraft.permissionReference.trim(),
      finding: evidenceDraft.finding.trim(),
      ...(evidenceTargetKind === "theme" ? { themeId: evidenceTargetId } : {}),
      ...(evidenceTargetKind === "brief" ? { decisionBriefId: evidenceTargetId } : {}),
      ...(evidenceTargetKind === "project" ? { projectId: evidenceTargetId } : {}),
      reviewStatus: "draft",
    };

    setEvidence((current) => [item, ...current]);
    setEvidenceDraft((current) => ({
      ...current,
      title: "",
      sourceLabel: "",
      limitations: "",
      permissionReference: "",
      finding: "",
    }));
    setFeedback("Evidence registered as a draft. Review its provenance before using it in a project or outcome record.");
  };

  const reviewEvidence = (item: TraceableEvidence) => {
    const result = reviewEvidenceMetadata({
      evidence: item,
      reviewerRole: evidenceDraft.reviewerRole,
      reviewedAt: new Date().toISOString(),
    });
    if (!result.allowed || !result.evidence) {
      setFeedback(result.reasons.join(" "));
      return;
    }
    setEvidence((current) => current.map((entry) => entry.id === item.id ? result.evidence! : entry));
    setFeedback("A human reviewer recorded that the provenance fields were checked. This does not verify the truth of the finding.");
  };

  const createProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");
    const brief = briefs.find((item) => item.id === projectBriefId);
    if (!brief) {
      setFeedback("Choose a decision brief first.");
      return;
    }
    const result = createProjectFromBrief({
      id: makeId("project"),
      createdAt: new Date().toISOString(),
      brief,
      evidence,
    });
    if (!result.allowed) {
      setFeedback(result.reasons.join(" "));
      return;
    }
    setProjects((current) => [result.project, ...current]);
    selectProjectForActions(result.project.id);
    setOutcomeDraft((current) => ({ ...current, projectId: result.project.id, sourceEvidenceId: "", verificationEvidenceId: "" }));
    setFeedback("Project created as a proposal. A facilitator-entered endorsement is not proof of a valid mandate or approval to spend resources.");
  };

  const planProject = (project: DeliveryProject) => {
    const result = recordProjectPlanningAuthorization({
      project,
      authorizationReference: planningAuthorizationReferences[project.id] ?? "",
    });
    if (!result.allowed || !result.project) {
      setFeedback(result.reasons.join(" "));
      return;
    }
    setProjects((current) => current.map((item) => item.id === project.id ? result.project! : item));
    setPlanningAuthorizationReferences((current) => ({ ...current, [project.id]: "" }));
    setFeedback("An external authorization reference was recorded and the project moved to planned status. The reference is facilitator-entered and is not authenticated or verified by this prototype.");
  };

  const addAction = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedProject) {
      setFeedback("Choose a project before adding an action.");
      return;
    }
    if (selectedProject.status === "completed") {
      setFeedback("Completed projects are closed to new actions. Record a governed amendment as a separate proposal.");
      return;
    }
    if (selectedProject.status !== "planned" && selectedProject.status !== "active") {
      setFeedback("A project must have a recorded external authorization reference and be in planned or active status before actions can be recorded.");
      return;
    }
    if (!selectedProject.planningAuthorizationReference?.trim()) {
      setFeedback("The project is missing its external authorization reference. Resolve the governance record before adding delivery actions.");
      return;
    }
    let action: DeliveryAction = {
      id: makeId("action"),
      title: actionDraft.title.trim(),
      description: actionDraft.description.trim(),
      accountableRole: actionDraft.accountableRole.trim(),
      dueAt: actionDraft.dueAt ? toTimestamp(actionDraft.dueAt) : "",
      status: "planned",
      deliveryEvidenceIds: [],
    };
    if (!action.title || !action.accountableRole) {
      setFeedback("An action title and accountable role are required.");
      return;
    }
    if (actionDraft.deliveryEvidenceId) {
      const attachment = attachReviewedDeliveryEvidence({
        action,
        project: { ...selectedProject, actions: [...selectedProject.actions, action] },
        evidence,
        evidenceId: actionDraft.deliveryEvidenceId,
      });
      if (!attachment.allowed) {
        setFeedback(attachment.reasons.join(" "));
        return;
      }
      action = attachment.action;
    }
    setProjects((current) => current.map((project) =>
      project.id === selectedProject.id
        ? { ...project, actions: [action, ...project.actions] }
        : project,
    ));
    setActionDraft({ title: "", description: "", accountableRole: "", dueAt: "", deliveryEvidenceId: "" });
    setFeedback("Action added in planned status. Completion requires reviewed evidence attached to this project.");
  };

  const updateAction = (project: DeliveryProject, action: DeliveryAction, nextStatus: DeliveryAction["status"]) => {
    if (nextStatus === "in-progress" && project.status === "completed") {
      setFeedback("A completed project is closed. Create a separately governed proposal for additional work.");
      return;
    }
    if (nextStatus === "in-progress" && !project.planningAuthorizationReference?.trim()) {
      setFeedback("The project cannot become active without a recorded external authorization reference.");
      return;
    }
    if (nextStatus === "completed") {
      if (project.status !== "active") {
        setFeedback("An action can be marked complete only after its externally authorized project has entered active status.");
        return;
      }
      const check = evaluateActionCompletion(action, project, evidence);
      if (!check.allowed) {
        setFeedback(check.reasons.join(" "));
        return;
      }
    }
    setProjects((current) => current.map((item) => item.id === project.id
      ? {
          ...item,
          status: nextStatus === "in-progress" ? "active" : nextStatus === "blocked" ? "blocked" : item.status,
          actions: item.actions.map((entry) => entry.id === action.id ? { ...entry, status: nextStatus } : entry),
        }
      : item));
    setFeedback(nextStatus === "completed"
      ? "Action marked complete with reviewed delivery evidence. This is a record of the entered evidence, not an independent audit."
      : `Action status updated to ${nextStatus.replace(/-/g, " ")}.`);
  };


  const attachEvidenceToAction = (project: DeliveryProject, action: DeliveryAction) => {
    const evidenceId = actionEvidenceSelections[action.id] ?? "";
    const result = attachReviewedDeliveryEvidence({ action, project, evidence, evidenceId });
    if (!result.allowed) {
      setFeedback(result.reasons.join(" "));
      return;
    }
    setProjects((current) => current.map((item) => item.id === project.id
      ? {
          ...item,
          actions: item.actions.map((entry) =>
            entry.id === action.id ? result.action : entry,
          ),
        }
      : item));
    setActionEvidenceSelections((current) => ({ ...current, [action.id]: "" }));
    setFeedback("Reviewed delivery evidence attached to the action. Completion remains subject to the separate evidence gate.");
  };

  const markProjectCompleted = (project: DeliveryProject) => {
    const check = evaluateProjectCompletion(project, evidence);
    if (!check.allowed) {
      setFeedback(check.reasons.join(" "));
      return;
    }
    setProjects((current) => current.map((item) => item.id === project.id
      ? { ...item, status: "completed" }
      : item));
    setFeedback("Project marked complete after all recorded actions passed the evidence gate. This is a facilitator-entered lifecycle status, not an independent audit.");
  };

  const addOutcome = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const project = projects.find((item) => item.id === outcomeDraft.projectId);
    if (!project) {
      setFeedback("Choose a project before adding an outcome measure.");
      return;
    }
    const outcome: OutcomeRecord = {
      id: makeId("outcome"),
      projectId: project.id,
      indicator: outcomeDraft.indicator.trim(),
      definition: outcomeDraft.definition.trim(),
      unit: outcomeDraft.unit.trim(),
      direction: outcomeDraft.direction,
      baselineValue: Number(outcomeDraft.baselineValue),
      baselineAt: toTimestamp(outcomeDraft.baselineAt),
      observedValue: Number(outcomeDraft.observedValue),
      observedAt: toTimestamp(outcomeDraft.observedAt),
      sourceEvidenceIds: outcomeDraft.sourceEvidenceId ? [outcomeDraft.sourceEvidenceId] : [],
      verificationEvidenceIds: outcomeDraft.verificationEvidenceId ? [outcomeDraft.verificationEvidenceId] : [],
      interpretation: outcomeDraft.interpretation.trim(),
      contextualFactors: outcomeDraft.contextualFactors.trim(),
      reviewStatus: "unreviewed",
    };
    if (!outcome.indicator || !outcome.definition || !outcome.unit ||
        !outcomeDraft.baselineValue || !outcomeDraft.observedValue ||
        !outcomeDraft.baselineAt || !outcomeDraft.observedAt ||
        !outcome.interpretation || !outcome.contextualFactors) {
      setFeedback("Complete the measure definition, baseline, observation, interpretation and contextual factors.");
      return;
    }
    setOutcomes((current) => [outcome, ...current]);
    setReviewDraft((current) => ({ ...current, outcomeId: outcome.id }));
    setFeedback("Outcome record created as unreviewed. It is not an impact or causal claim.");
  };

  const recordOutcomeReview = (outcome: OutcomeRecord) => {
    const project = projects.find((item) => item.id === outcome.projectId);
    if (!project) {
      setFeedback("The outcome's project record could not be found.");
      return;
    }
    const result = recordHumanOutcomeReview({
      outcome,
      project,
      evidence,
      review: {
        reviewerRole: reviewDraft.reviewerRole,
        reviewedAt: new Date().toISOString(),
        method: reviewDraft.method,
        notes: reviewDraft.notes,
      },
    });
    if (!result.allowed || !result.outcome) {
      setFeedback(result.reasons.join(" "));
      return;
    }
    setOutcomes((current) => current.map((item) => item.id === outcome.id ? result.outcome! : item));
    setFeedback("Human outcome review recorded. This does not prove that the project caused the observed change.");
  };

  const statusBriefs = briefs.map((brief) => ({
    value: brief.id,
    label: `${brief.decisionQuestion} (${brief.status})`,
  }));
  const evidenceOptions = reviewedProjectEvidence.map((item) => ({ value: item.id, label: item.title }));
  const outcomeEvidenceOptions = outcomeReviewedEvidence.map((item) => ({ value: item.id, label: item.title }));

  return (
    <section className="delivery-section" aria-label="Fieldwork delivery and outcome traceability">
      <div className="delivery-heading">
        <span className="community-kicker">THE THIRD FIELDWORK PRODUCT / TRACEABILITY LAYER</span>
        <h3>From evidence to <em>accountable learning.</em></h3>
        <p>
          Keep the chain visible: sources inform a decision record; the record can seed a proposed project;
          actions require delivery evidence; outcomes retain baseline, observation, context and a separate human review.
        </p>
      </div>

      <div className="delivery-principles">
        <div><FileCheck2 size={17} /><span>Evidence is not a conclusion.</span></div>
        <div><FolderKanban size={17} /><span>A decision is not project authorization.</span></div>
        <div><ShieldCheck size={17} /><span>A review record is not proof of causation.</span></div>
      </div>

      <div className="delivery-grid">
        <form className="community-form delivery-form" onSubmit={addEvidence}>
          <h5><FileCheck2 size={16} /> Register an evidence item</h5>
          <div className="community-form__row">
            <SelectField
              id="delivery-evidence-target-kind"
              label="Attach evidence to"
              value={evidenceTargetKind}
              onChange={(value) => {
                const next = value as EvidenceTargetKind;
                setEvidenceTargetKind(next);
                setEvidenceTargetId("");
              }}
              options={[{ value: "theme", label: "Community theme" }, { value: "brief", label: "Decision brief" }, { value: "project", label: "Project" }]}
            />
            <SelectField
              id="delivery-evidence-target"
              label={evidenceTargetKind === "theme" ? "Community theme" : evidenceTargetKind === "brief" ? "Decision brief" : "Project"}
              value={evidenceTargetId}
              onChange={setEvidenceTargetId}
              options={[{ value: "", label: "Choose a record" }, ...evidenceTargets]}
              required
            />
          </div>
          <Field id="delivery-evidence-title" label="Evidence title" value={evidenceDraft.title} onChange={(title) => setEvidenceDraft({ ...evidenceDraft, title })} placeholder="e.g. Water-point maintenance log" required />
          <Field id="delivery-evidence-source" label="Source label" value={evidenceDraft.sourceLabel} onChange={(sourceLabel) => setEvidenceDraft({ ...evidenceDraft, sourceLabel })} placeholder="Organisation, record or source description" required />
          <div className="community-form__row">
            <Field id="delivery-evidence-type" label="Source type" value={evidenceDraft.sourceType} onChange={(sourceType) => setEvidenceDraft({ ...evidenceDraft, sourceType })} required />
            <Field id="delivery-evidence-date" label="Collection date" type="date" value={evidenceDraft.collectedAt} onChange={(collectedAt) => setEvidenceDraft({ ...evidenceDraft, collectedAt })} required />
          </div>
          <Field id="delivery-evidence-method" label="Collection method" value={evidenceDraft.collectionMethod} onChange={(collectionMethod) => setEvidenceDraft({ ...evidenceDraft, collectionMethod })} required />
          <TextAreaField id="delivery-evidence-finding" label="Finding or observation" value={evidenceDraft.finding} onChange={(finding) => setEvidenceDraft({ ...evidenceDraft, finding })} placeholder="What does the source say? Separate observation from interpretation." />
          <TextAreaField id="delivery-evidence-limitation" label="Limitations and missing perspectives" value={evidenceDraft.limitations} onChange={(limitations) => setEvidenceDraft({ ...evidenceDraft, limitations })} placeholder="What does this source not establish?" required />
          <div className="community-form__row">
            <SelectField
              id="delivery-evidence-access"
              label="Access basis"
              value={evidenceDraft.accessBasis}
              onChange={(accessBasis) => setEvidenceDraft({ ...evidenceDraft, accessBasis: accessBasis as EvidenceAccessBasis })}
              options={[
                { value: "public-source", label: "Public source" },
                { value: "community-authorized", label: "Community-authorized" },
                { value: "internal-record", label: "Internal record" },
                { value: "unknown", label: "Unknown / not cleared" },
              ]}
            />
            <Field id="delivery-evidence-permission" label="Permission reference (where required)" value={evidenceDraft.permissionReference} onChange={(permissionReference) => setEvidenceDraft({ ...evidenceDraft, permissionReference })} placeholder="Non-identifying reference" />
          </div>
          <Field id="delivery-evidence-reviewer" label="Reviewing role" value={evidenceDraft.reviewerRole} onChange={(reviewerRole) => setEvidenceDraft({ ...evidenceDraft, reviewerRole })} placeholder="Role, not personal name" />
          <button className="community-submit" type="submit">Add evidence draft <Plus size={15} /></button>
        </form>

        <div className="community-record-list delivery-evidence-list">
          <div className="delivery-subheading">
            <span className="community-kicker">EVIDENCE REGISTER</span>
            <strong>{evidence.length} records</strong>
          </div>
          {evidence.length === 0 ? (
            <div className="community-empty"><span><FileCheck2 size={20} /></span><strong>No evidence registered</strong><p>Start with a source and its limitations. The prototype does not supply or invent evidence.</p></div>
          ) : evidence.map((item) => (
            <article className="delivery-record" key={item.id}>
              <div className="delivery-record__top"><strong>{item.title}</strong><StatusLabel value={item.reviewStatus} /></div>
              <small>{item.sourceLabel} · {item.sourceType}</small>
              <p>{item.finding || "No finding entered."}</p>
              <p><b>Limitation:</b> {item.limitations}</p>
              <div className="delivery-record__meta"><span>Access: {item.accessBasis.replace(/-/g, " ")}</span><span>Reviewed by: {item.reviewedByRole ?? "Not reviewed"}</span></div>
              {item.reviewStatus === "draft" && (
                <button type="button" className="delivery-text-button" onClick={() => reviewEvidence(item)}>Review provenance fields</button>
              )}
            </article>
          ))}
          <p className="delivery-footnote">A provenance review checks metadata and the recorded access basis. It does not validate a source's accuracy, representativeness or conclusion.</p>
        </div>
      </div>

      <div className="delivery-section-divider" />

      <div className="delivery-grid">
        <form className="community-form delivery-form" onSubmit={createProject}>
          <h5><FolderKanban size={16} /> Draft a project from a decision</h5>
          <SelectField id="delivery-project-brief" label="Decision brief" value={projectBriefId} onChange={setProjectBriefId} options={[{ value: "", label: "Choose a decision brief" }, ...statusBriefs]} required />
          <p className="community-form-hint">Requires a brief recorded as endorsed, a selected option, a first step, an accountable steward and at least one reviewed evidence item attached to that brief.</p>
          <button className="community-submit" type="submit">Create proposed project <Plus size={15} /></button>
          <div className="delivery-warning">A facilitator-entered “endorsed” label is not proof of community mandate, legal approval or authority to commit resources. Every project starts as a proposal.</div>
        </form>

        <div className="community-record-list">
          <div className="delivery-subheading"><span className="community-kicker">PROJECT REGISTER</span><strong>{projects.length} proposals</strong></div>
          {projects.length === 0 ? (
            <div className="community-empty"><span><FolderKanban size={20} /></span><strong>No project proposals</strong><p>Only create a proposal after the relevant decision record and evidence are ready.</p></div>
          ) : projects.map((project) => (
            <article className={`delivery-project ${selectedProjectId === project.id ? "is-selected" : ""}`} key={project.id}>
              <button type="button" className="delivery-project__select" onClick={() => selectProjectForActions(project.id)}>
                <span><strong>{project.title}</strong><StatusLabel value={project.status} /></span>
                <small>{project.objective}</small>
                <small>{project.actions.length} actions · {project.sourceEvidenceIds.length} originating evidence items</small>
                {project.planningAuthorizationReference && <small>Recorded external authorization reference: {project.planningAuthorizationReference}</small>}
              </button>
              {project.status === "proposed" && (
                <form
                  className="delivery-review-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    planProject(project);
                  }}
                >
                  <Field
                    id={`delivery-project-authorization-${project.id}`}
                    label="External authorization reference (non-identifying; not independently verified)"
                    value={planningAuthorizationReferences[project.id] ?? ""}
                    onChange={(authorizationReference) =>
                      setPlanningAuthorizationReferences((current) => ({
                        ...current,
                        [project.id]: authorizationReference,
                      }))
                    }
                    required
                  />
                  <button type="submit" className="delivery-text-button">Record reference & mark planned</button>
                </form>
              )}
              {project.status === "active" && (
                <div className="delivery-project__actions">
                  <button type="button" className="delivery-text-button" onClick={() => markProjectCompleted(project)}>Mark project complete</button>
                </div>
              )}
              {project.actions.map((action) => (
                <div className="delivery-action" key={action.id}>
                  <div><strong>{action.title}</strong><StatusLabel value={action.status} /></div>
                  <small>{action.accountableRole} · {action.dueAt ? new Date(action.dueAt).toLocaleDateString() : "No due date"}</small>
                  <p>{action.description}</p>
                  <small>Delivery evidence: {action.deliveryEvidenceIds
                    .map((evidenceId) => evidence.find((item) => item.id === evidenceId)?.title)
                    .filter(Boolean)
                    .join(", ") || "None attached"}</small>
                  {project.status !== "completed" && action.status !== "completed" && (
                    <div className="delivery-action__evidence">
                      <SelectField
                        id={`delivery-action-attach-evidence-${action.id}`}
                        label={`Evidence to attach to ${action.title}`}
                        value={actionEvidenceSelections[action.id] ?? ""}
                        onChange={(evidenceId) => setActionEvidenceSelections((current) => ({
                          ...current,
                          [action.id]: evidenceId,
                        }))}
                        options={[
                          { value: "", label: "Choose reviewed project evidence" },
                          ...evidence
                            .filter((item) => item.projectId === project.id &&
                              item.reviewStatus === "reviewed" &&
                              !action.deliveryEvidenceIds.includes(item.id))
                            .map((item) => ({ value: item.id, label: item.title })),
                        ]}
                      />
                      <button type="button" className="delivery-text-button" onClick={() => attachEvidenceToAction(project, action)}>
                        Attach evidence
                      </button>
                    </div>
                  )}
                  {action.status !== "completed" && (
                    <div className="delivery-action__controls">
                      {action.status !== "in-progress" && (
                        <button type="button" className="delivery-text-button" onClick={() => updateAction(project, action, "in-progress")}>Start</button>
                      )}
                      {action.status !== "blocked" && (
                        <button type="button" className="delivery-text-button" onClick={() => updateAction(project, action, "blocked")}>Mark blocked</button>
                      )}
                      {project.status === "active" && action.status === "in-progress" && (
                        <button type="button" className="delivery-text-button" onClick={() => updateAction(project, action, "completed")}>Mark complete with evidence</button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>

      <div className="delivery-section-divider" />

      <div className="delivery-grid">
        <form className="community-form delivery-form" onSubmit={addAction}>
          <h5><GitBranch size={16} /> Record a project action</h5>
          <SelectField id="delivery-selected-project" label="Project" value={selectedProjectId} onChange={selectProjectForActions} options={[{ value: "", label: "Choose a project" }, ...projects.map((project) => ({ value: project.id, label: project.title }))]} required />
          <Field id="delivery-action-title" label="Action" value={actionDraft.title} onChange={(title) => setActionDraft({ ...actionDraft, title })} required />
          <TextAreaField id="delivery-action-description" label="What will be done?" value={actionDraft.description} onChange={(description) => setActionDraft({ ...actionDraft, description })} />
          <div className="community-form__row">
            <Field id="delivery-action-owner" label="Accountable role" value={actionDraft.accountableRole} onChange={(accountableRole) => setActionDraft({ ...actionDraft, accountableRole })} required />
            <Field id="delivery-action-due" label="Due date" type="date" value={actionDraft.dueAt} onChange={(dueAt) => setActionDraft({ ...actionDraft, dueAt })} />
          </div>
          <SelectField id="delivery-action-evidence" label="Delivery evidence (reviewed)" value={actionDraft.deliveryEvidenceId} onChange={(deliveryEvidenceId) => setActionDraft({ ...actionDraft, deliveryEvidenceId })} options={[{ value: "", label: "Attach later / not yet available" }, ...evidenceOptions]} />
          <button className="community-submit" type="submit">Add planned action <Plus size={15} /></button>
        </form>

        <form className="community-form delivery-form" onSubmit={addOutcome}>
          <h5><Waypoints size={16} /> Record an outcome observation</h5>
          <SelectField id="delivery-outcome-project" label="Project" value={outcomeDraft.projectId} onChange={(projectId) => {
            setOutcomeDraft({ ...outcomeDraft, projectId, sourceEvidenceId: "", verificationEvidenceId: "" });
          }} options={[{ value: "", label: "Choose a project" }, ...projects.map((project) => ({ value: project.id, label: project.title }))]} required />
          <Field id="delivery-outcome-indicator" label="Indicator" value={outcomeDraft.indicator} onChange={(indicator) => setOutcomeDraft({ ...outcomeDraft, indicator })} required />
          <TextAreaField id="delivery-outcome-definition" label="Operational definition" value={outcomeDraft.definition} onChange={(definition) => setOutcomeDraft({ ...outcomeDraft, definition })} required />
          <div className="community-form__row">
            <Field id="delivery-outcome-unit" label="Unit" value={outcomeDraft.unit} onChange={(unit) => setOutcomeDraft({ ...outcomeDraft, unit })} required />
            <SelectField id="delivery-outcome-direction" label="Desired direction" value={outcomeDraft.direction} onChange={(direction) => setOutcomeDraft({ ...outcomeDraft, direction: direction as OutcomeRecord["direction"] })} options={[
              { value: "increase-is-desired", label: "Increase is desired" },
              { value: "decrease-is-desired", label: "Decrease is desired" },
              { value: "maintain", label: "Maintain" },
              { value: "descriptive", label: "Descriptive only" },
            ]} />
          </div>
          <div className="community-form__row">
            <Field id="delivery-outcome-baseline" label="Baseline value" type="number" step="any" value={outcomeDraft.baselineValue} onChange={(baselineValue) => setOutcomeDraft({ ...outcomeDraft, baselineValue })} required />
            <Field id="delivery-outcome-baseline-date" label="Baseline date" type="date" value={outcomeDraft.baselineAt} onChange={(baselineAt) => setOutcomeDraft({ ...outcomeDraft, baselineAt })} required />
          </div>
          <div className="community-form__row">
            <Field id="delivery-outcome-observed" label="Observed value" type="number" step="any" value={outcomeDraft.observedValue} onChange={(observedValue) => setOutcomeDraft({ ...outcomeDraft, observedValue })} required />
            <Field id="delivery-outcome-observed-date" label="Observation date" type="date" value={outcomeDraft.observedAt} onChange={(observedAt) => setOutcomeDraft({ ...outcomeDraft, observedAt })} required />
          </div>
          <SelectField id="delivery-outcome-source-evidence" label="Evidence supporting observation" value={outcomeDraft.sourceEvidenceId} onChange={(sourceEvidenceId) => setOutcomeDraft({ ...outcomeDraft, sourceEvidenceId })} options={[{ value: "", label: "Choose evidence" }, ...outcomeEvidenceOptions]} required />
          <SelectField id="delivery-outcome-verification-evidence" label="Separate verification evidence" value={outcomeDraft.verificationEvidenceId} onChange={(verificationEvidenceId) => setOutcomeDraft({ ...outcomeDraft, verificationEvidenceId })} options={[{ value: "", label: "Choose separate evidence" }, ...outcomeEvidenceOptions.filter((item) => item.value !== outcomeDraft.sourceEvidenceId)]} required />
          <TextAreaField id="delivery-outcome-interpretation" label="Interpretation and limits" value={outcomeDraft.interpretation} onChange={(interpretation) => setOutcomeDraft({ ...outcomeDraft, interpretation })} placeholder="Describe what the recorded change may mean, without claiming causation." required />
          <TextAreaField id="delivery-outcome-context" label="Other contextual factors" value={outcomeDraft.contextualFactors} onChange={(contextualFactors) => setOutcomeDraft({ ...outcomeDraft, contextualFactors })} placeholder="What else could explain or influence the observed change?" required />
          <button className="community-submit" type="submit">Add unreviewed outcome <Plus size={15} /></button>
        </form>
      </div>

      <div className="delivery-outcome-list">
        <div className="delivery-subheading"><span className="community-kicker">OUTCOME REGISTER</span><strong>{outcomes.length} observations</strong></div>
        {outcomes.length === 0 ? (
          <div className="community-empty"><span><Waypoints size={20} /></span><strong>No outcome observations</strong><p>Outcome records require a defined baseline, observed value, evidence and interpretation.</p></div>
        ) : outcomes.map((outcome) => (
          <article className="delivery-outcome" key={outcome.id}>
            <div className="delivery-record__top"><strong>{outcome.indicator}</strong><StatusLabel value={outcome.reviewStatus} /></div>
            <p>{outcome.definition}</p>
            <div className="delivery-outcome__values">
              <div><small>BASELINE · {new Date(outcome.baselineAt).toLocaleDateString()}</small><strong>{outcome.baselineValue} {outcome.unit}</strong></div>
              <div><small>OBSERVED · {new Date(outcome.observedAt).toLocaleDateString()}</small><strong>{outcome.observedValue} {outcome.unit}</strong></div>
            </div>
            <p><b>Interpretation:</b> {outcome.interpretation}</p>
            <p><b>Context:</b> {outcome.contextualFactors}</p>
            {outcome.humanReview && (
              <div className="delivery-human-review">
                <strong>Human review recorded</strong>
                <small>{outcome.humanReview.reviewerRole} · {new Date(outcome.humanReview.reviewedAt).toLocaleDateString()}</small>
                <p>{outcome.humanReview.method}</p>
                <p>{outcome.humanReview.notes}</p>
              </div>
            )}
            {outcome.reviewStatus !== "human-reviewed" && (
              <form className="delivery-review-form" onSubmit={(event) => { event.preventDefault(); recordOutcomeReview(outcome); }}>
                <Field id={`delivery-review-role-${outcome.id}`} label="Reviewer's accountable role" value={reviewDraft.outcomeId === outcome.id ? reviewDraft.reviewerRole : ""} onChange={(reviewerRole) => setReviewDraft({ ...reviewDraft, outcomeId: outcome.id, reviewerRole })} required />
                <Field id={`delivery-review-method-${outcome.id}`} label="Verification method" value={reviewDraft.outcomeId === outcome.id ? reviewDraft.method : ""} onChange={(method) => setReviewDraft({ ...reviewDraft, outcomeId: outcome.id, method })} required />
                <TextAreaField id={`delivery-review-notes-${outcome.id}`} label="Review scope and limitations" value={reviewDraft.outcomeId === outcome.id ? reviewDraft.notes : ""} onChange={(notes) => setReviewDraft({ ...reviewDraft, outcomeId: outcome.id, notes })} required />
                <button type="submit" className="delivery-text-button">Record human review</button>
              </form>
            )}
          </article>
        ))}
      </div>

      {feedback && <p className="community-validation delivery-feedback" role="status">{feedback}</p>}

      <div className="delivery-boundary">
        <ShieldCheck size={16} />
        <p>
          Evidence and outcomes are facilitator-entered. “Reviewed” means a role recorded a metadata or human review;
          it does not prove source truth, representativeness, causal attribution or independent audit. The prototype
          stores all records in React memory only and clears them on refresh or navigation.
        </p>
      </div>
    </section>
  );
}
